// The program, started as an AI client starts it, in front of a VersionBell that answers what each test says: node --test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { hostname, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, afterEach, before, beforeEach, describe, it } from "node:test";
import { setTimeout as pause } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { configuration } from "../versionbell-mcp.mjs";

const PROGRAM = fileURLToPath(new URL("../versionbell-mcp.mjs", import.meta.url));
const SECRET = "vb_the-key-nobody-may-see";
const TOKEN = "vb_request_the-token-nobody-may-see";
const EMAIL = "you@example.com";
const MODERN = "2026-07-28";
const ASKS = ["request_access", "wait_for_access"];
const HERE = hostname().split(".")[0];

/** That `actual` has what `wanted` says, and maybe more: values, texts (as patterns) and lists of the same length. */
function like(actual, wanted, at = "it") {
  if (wanted instanceof RegExp) return assert.match(String(actual), wanted, at);
  if (typeof wanted !== "object" || wanted === null) return assert.equal(actual, wanted, at);
  assert.ok(actual !== null && typeof actual === "object", `${at} is ${JSON.stringify(actual)}`);
  if (Array.isArray(wanted)) assert.equal(actual.length, wanted.length, `the length of ${at}`);
  for (const [key, value] of Object.entries(wanted)) like(actual[key], value, `${at}.${key}`);
}
async function until(happened, what) {
  for (const end = Date.now() + 10_000; Date.now() < end; await pause(20)) if (happened()) return;
  assert.fail(`it never happened: ${what}`);
}

// ---------------------------------------------------------------------------
// A VersionBell of the test's own
// ---------------------------------------------------------------------------

let web;
let base;
/** Every request that came in. */
let got;
/** What each address answers: a test changes it. A promise keeps the caller waiting, as the real one does. */
let answers;
let keys;

const TOOLS = ["get_security_overview", "set_inventory"].map((name) => ({ name, inputSchema: { type: "object" } }));
const TOOL_NAMES = TOOLS.map((t) => t.name);
const inAnHour = () => new Date(Date.now() + 3_600_000).toISOString();
const said = (status, code, message) => ({ status, body: { error: { code, message } } });
const confirmed = (more) => ({
  status: 200,
  body: {
    status: "confirmed",
    secret: SECRET,
    organization: { id: "o", name: "Example Ltd" },
    install: null,
    next: "Now:\n1. Keep the key in VERSIONBELL_API_KEY.\n2. Ask what they run.\n3. Tell them what you find.",
    ...more,
  },
});
const realMcp = ({ body }) => {
  const results = {
    initialize: {
      protocolVersion: body.params?.protocolVersion,
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: "versionbell", version: "9" },
      instructions: "Start with get_security_overview.",
    },
    "server/discover": { resultType: "complete", supportedVersions: [MODERN], capabilities: { tools: {} }, instructions: "Start with get_security_overview." },
    "tools/list": { tools: TOOLS },
    "tools/call": { content: [{ type: "text", text: `ran ${body.params?.name}` }] },
  };
  return {
    status: 200,
    body: {
      jsonrpc: "2.0",
      id: body.id,
      ...(body.method in results ? { result: results[body.method] } : { error: { code: -32601, message: "No such method" } }),
    },
  };
};

before(async () => {
  web = createServer(async (req, res) => {
    let text = "";
    for await (const chunk of req) text += chunk;
    const request = { url: req.url, headers: req.headers, body: text ? JSON.parse(text) : null };
    got.push(request);
    const path = req.url.split("?")[0];
    const key = String(req.headers.authorization).replace("Bearer ", "");
    let answer = { status: 404 };
    if (path === "/mcp") answer = keys.has(key) ? await answers.mcp(request) : said(401, "unauthorized", "no");
    if (path === "/api/v1/access-requests") answer = answers.ask(request);
    if (path === "/api/v1/access-requests/key") answer = await answers.key(request);
    res
      .writeHead(answer.status, { "content-type": "application/json", ...answer.headers })
      .end(typeof answer.body === "string" ? answer.body : JSON.stringify(answer.body ?? null));
  });
  await new Promise((done) => web.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${web.address().port}`;
});
after(async () => {
  web.closeAllConnections();
  await new Promise((done) => web.close(done));
});

// ---------------------------------------------------------------------------
// A client of the test's own
// ---------------------------------------------------------------------------

let home;
let running;
const file = () => join(home, "versionbell", "mcp.json");
const kept = () => JSON.parse(readFileSync(file(), "utf8"))[base];
const keep = (entry) => {
  mkdirSync(dirname(file()), { recursive: true });
  writeFileSync(file(), JSON.stringify({ [base]: entry }));
};

beforeEach(() => {
  home = mkdtempSync(join(tmpdir(), "versionbell-mcp-"));
  running = [];
  got = [];
  keys = new Set([SECRET]);
  answers = {
    ask: () => ({ status: 201, body: { requestToken: TOKEN, code: "LARK-4821", expiresAt: inAnHour(), message: "Tell them", next: "Wait" } }),
    key: () => new Promise(() => {}),
    mcp: realMcp,
  };
});
afterEach(async () => {
  await Promise.all(running.map((c) => c.end()));
  rmSync(home, { recursive: true, force: true });
});

/** The settings of the test, and none of whoever runs it. */
const environment = (more) => {
  const { VERSIONBELL_URL: _, VERSIONBELL_API_KEY: __, ...env } = process.env;
  return { ...env, APPDATA: home, XDG_CONFIG_HOME: home, VERSIONBELL_URL: base, ...more };
};
const run = (args, env, program = PROGRAM) =>
  new Promise((done) => {
    const p = spawn(process.execPath, [program, ...args], { env: environment(env) });
    let [out, err] = ["", ""];
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("exit", (code) => done({ code, out: out.trim(), err }));
    p.stdin.end();
  });

class Client {
  notifications = [];
  /** Everything the client was sent, and everything written to its log. */
  sent = "";
  log = "";
  #rest = "";
  #waiting = new Map();
  last = 0;

  constructor(env) {
    this.process = spawn(process.execPath, [PROGRAM], { stdio: "pipe", env: environment(env) });
    this.process.stderr.on("data", (d) => (this.log += d));
    this.process.stdout.on("data", (d) => {
      this.sent += d;
      const parts = (this.#rest + d).split("\n");
      this.#rest = parts.pop();
      for (const message of parts.map((line) => JSON.parse(line))) {
        if (message.id === undefined) this.notifications.push(message);
        else this.#waiting.get(message.id)?.(message);
      }
    });
    running.push(this);
  }
  write(message) {
    this.process.stdin.write(`${typeof message === "string" ? message : JSON.stringify(message)}\n`);
  }
  answer(id) {
    return new Promise((done) => this.#waiting.set(id, done));
  }
  /** Sends a request; its id is in `last`. */
  ask(method, params) {
    const id = ++this.last;
    this.write({ jsonrpc: "2.0", id, method, ...(params && { params }) });
    return this.answer(id);
  }
  async call(name, args = {}) {
    const { result } = await this.ask("tools/call", { name, arguments: args });
    return { text: result.content[0].text, isError: result.isError === true };
  }
  async open(clientInfo = { name: "example-client", title: "Example Client", version: "2.1" }) {
    const { result } = await this.ask("initialize", { protocolVersion: "2025-11-25", capabilities: {}, clientInfo });
    this.write({ jsonrpc: "2.0", method: "notifications/initialized" });
    return result;
  }
  async tools() {
    return (await this.ask("tools/list")).result.tools.map((t) => t.name);
  }
  async told(method) {
    const find = () => this.notifications.find((n) => n.method === method);
    await until(find, method);
    return find();
  }
  end() {
    if (this.process.exitCode !== null) return this.process.exitCode;
    const over = new Promise((done) => this.process.on("exit", done));
    this.process.stdin.end();
    return over;
  }
}

// ---------------------------------------------------------------------------

describe("without a key", () => {
  it("offers the two tools that get one, and calls nobody before it is asked to", async () => {
    const c = new Client();
    like(await c.open(), {
      protocolVersion: "2025-11-25",
      capabilities: { tools: { listChanged: true } },
      serverInfo: { name: "versionbell" },
      instructions: /request_access/,
    });
    assert.deepEqual(await c.tools(), ASKS);
    assert.deepEqual((await c.ask("prompts/list")).result.prompts, []);
    assert.deepEqual((await c.ask("ping")).result, {});
    assert.deepEqual(await c.call("get_security_overview"), {
      isError: true,
      text: "This computer has no access to VersionBell yet. To get access, ask the person for their email address and call request_access.",
    });
    assert.equal((await c.call("wait_for_access")).isError, true);
    assert.deepEqual(got, []);
  });

  it("asks in the person's name, and gives the words and the code to tell them", async () => {
    const c = new Client();
    await c.open();
    const asked = await c.call("request_access", { email: ` ${EMAIL} `, organization: "Example Ltd", language: "it" });
    like(got[0], {
      url: "/api/v1/access-requests",
      body: { email: EMAIL, agent: `Example Client on ${HERE}`, scopes: ["read", "write"], organization: "Example Ltd", locale: "it" },
    });
    assert.equal(asked.isError, false);
    assert.ok(asked.text.includes(`VersionBell has written to ${EMAIL}. Open that email, press “See what it asks” and type the code LARK-4821.`));
    assert.match(asked.text, /you cannot do it for them/);
    // Kept for a start later on, and the token stays out of the conversation.
    like(kept().request, { email: EMAIL, requestToken: TOKEN, code: "LARK-4821" });
    assert.ok(!c.sent.includes(TOKEN));
    // The same question again at once: no second email.
    assert.match((await c.call("request_access", { email: EMAIL })).text, /LARK-4821/);
    assert.equal(got.filter((g) => g.url === "/api/v1/access-requests").length, 1);
  });

  it("says who asks by the name people know, or as the program calls itself", async () => {
    for (const [clientInfo, name] of [
      [{ name: "claude-code" }, "Claude Code"],
      [{ name: "codex-mcp-client" }, "Codex"],
      [{ name: "gemini-cli-mcp-client" }, "Gemini CLI"],
      [{ name: "some-agent", title: "Some Agent" }, "Some Agent"],
      [{ name: "some-agent" }, "some-agent"],
    ]) {
      const c = new Client();
      await c.open({ ...clientInfo, version: "1" });
      await c.call("request_access", { email: EMAIL });
      assert.equal(got.findLast((g) => g.url === "/api/v1/access-requests").body.agent, `${name} on ${HERE}`);
      await c.end();
      rmSync(file());
    }
  });

  it("asks only to read when that is what the person wants, and never without an address", async () => {
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL, access: "read" });
    assert.deepEqual(got[0].body.scopes, ["read"]);
    assert.equal((await c.call("request_access", { email: "you" })).isError, true);
  });

  it("gives the agent VersionBell's own words when the request is not taken", async () => {
    answers.ask = () => said(429, "rate_limited", "This address was asked 5 times in a day. Try again tomorrow.");
    const c = new Client();
    await c.open();
    assert.deepEqual(await c.call("request_access", { email: EMAIL }), { isError: true, text: "This address was asked 5 times in a day. Try again tomorrow." });
    assert.equal((await c.call("wait_for_access")).isError, true);
  });
});

describe("the yes", () => {
  it("brings the key to this computer and the tools to the client, and neither the key nor the token to the conversation", async () => {
    let yes;
    answers.key = () => new Promise((done) => (yes = done));
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL });
    const waiting = c.call("wait_for_access");
    await until(() => got.some((g) => g.url === "/api/v1/access-requests/key?wait=50" && g.body.requestToken === TOKEN), "it asks for the key");
    yes(confirmed());
    const { text, isError } = await waiting;
    assert.equal(isError, false);
    for (const part of [
      "Connected to VersionBell for “Example Ltd”",
      "get_security_overview, set_inventory",
      "If your own list does not have them, the person starts this program again: the key stays.",
      // The server's steps, but for the one about a key that is kept already.
      "What to do first:\n1. Ask what they run.\n2. Tell them what you find.",
    ])
      assert.ok(text.includes(part), part);
    await c.told("notifications/tools/list_changed");
    assert.deepEqual(await c.tools(), TOOL_NAMES);
    assert.equal((await c.call("get_security_overview")).text, "ran get_security_overview");
    like(kept(), { key: SECRET, organization: "Example Ltd", request: undefined });
    if (process.platform !== "win32") {
      assert.equal(statSync(file()).mode & 0o777, 0o600);
      assert.equal(statSync(dirname(file())).mode & 0o777, 0o700);
    }
    for (const secret of [SECRET, TOKEN]) for (const where of [c.sent, c.log]) assert.ok(!where.includes(secret));
    // Asked again, it says that it is in.
    assert.match((await c.call("request_access", { email: EMAIL })).text, /Connected to VersionBell/);
    assert.equal(got.filter((g) => g.url === "/api/v1/access-requests").length, 1);
  });

  it("comes also while the model does something else: whoever asks later finds the first steps and the commands that connect the computer", async () => {
    answers.key = () => confirmed({ install: { linux: "curl … | sh", windows: "irm … | iex" } });
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL });
    await c.told("notifications/tools/list_changed");
    const { text } = await c.call("wait_for_access");
    for (const part of ["Connected to VersionBell", "What to do first:\n1. Ask what they run.", "install.linux:\ncurl … | sh\n\ninstall.windows:\nirm … | iex"])
      assert.ok(text.includes(part), part);
  });

  it("is still waited for by the next start", async () => {
    keep({
      request: {
        email: EMAIL,
        access: "write",
        requestToken: TOKEN,
        code: "LARK-4821",
        expiresAt: inAnHour(),
        agent: "Example Client on web-01",
        askedAt: new Date().toISOString(),
      },
    });
    answers.key = () => confirmed();
    const c = new Client();
    await c.open();
    await until(() => kept().key === SECRET, "the key is kept");
    assert.deepEqual(await c.tools(), TOOL_NAMES);
  });

  it("is not waited for after its hour", async () => {
    keep({ request: { email: EMAIL, requestToken: TOKEN, code: "LARK-4821", expiresAt: new Date(Date.now() - 1000).toISOString() } });
    const c = new Client();
    await c.open();
    assert.match((await c.call("wait_for_access")).text, /has no access to VersionBell yet/);
    assert.deepEqual(got, []);
  });

  it("that two programs of one computer wait for is one key, and nobody throws it away", async () => {
    keep({ request: { email: EMAIL, access: "write", requestToken: TOKEN, code: "LARK-4821", expiresAt: inAnHour(), askedAt: new Date().toISOString() } });
    const waiting = [];
    answers.key = () => new Promise((done) => waiting.push(done));
    const both = [new Client(), new Client()];
    await Promise.all(both.map((c) => c.open()));
    await until(() => waiting.length === 2, "both ask for the key");
    waiting[0](confirmed());
    await until(() => kept().key === SECRET, "the key is kept");
    // To whoever comes second the service says that the key is taken.
    waiting[1](said(409, "access_key_taken", "Somebody took the key already."));
    await Promise.all(both.map((c) => c.told("notifications/tools/list_changed")));
    assert.equal(kept().key, SECRET);
    for (const c of both) assert.deepEqual(await c.tools(), TOOL_NAMES);
  });

  it("that never comes is said, and a no closes the request", async () => {
    let no;
    answers.key = () => new Promise((done) => (no = done));
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL });
    const waiting = c.call("wait_for_access");
    await until(() => no, "it asks for the key");
    no(said(403, "access_refused", "The person said no."));
    assert.deepEqual(await waiting, { isError: true, text: "The person said no." });
    assert.equal(kept(), undefined);
    assert.deepEqual(await c.tools(), ASKS);
  });

  it("can be waited for no longer when the client gives up on the call", async () => {
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL });
    void c.ask("tools/call", { name: "wait_for_access", arguments: {} });
    const id = c.last;
    c.write({ jsonrpc: "2.0", method: "notifications/cancelled", params: { requestId: id } });
    // It goes on answering, and never answers that one.
    assert.deepEqual(await c.tools(), ASKS);
    assert.ok(!c.sent.includes(`"id":${id},`));
  });
});

describe("with a key", () => {
  it("passes every message on, says that the list can change, and tells the service which program it is", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: SECRET });
    like(await c.open(), {
      protocolVersion: "2025-11-25",
      capabilities: { tools: { listChanged: true }, prompts: { listChanged: true } },
      instructions: "Start with get_security_overview.",
    });
    assert.equal((await c.call("set_inventory", { system: "nas-01" })).text, "ran set_inventory");
    like(got.at(-1), {
      url: "/mcp",
      body: { method: "tools/call", params: { name: "set_inventory", arguments: { system: "nas-01" } } },
      headers: {
        authorization: `Bearer ${SECRET}`,
        "mcp-protocol-version": "2025-11-25",
        "user-agent": /^versionbell-mcp\/\d+\.\d+\.\d+ \(example-client 2\.1; \w+\)$/,
      },
    });
    assert.equal((await c.ask("nothing/such")).error.code, -32601);
    // A key in the client's configuration is not copied anywhere.
    assert.throws(kept);
  });

  it("takes an empty field of a bundle for no key", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: "${user_config.api_key}" });
    await c.open();
    assert.deepEqual(await c.tools(), ASKS);
  });

  it("that stops working says so once, goes back to asking for one, and leaves the refused one alone", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: SECRET });
    await c.open();
    keys.clear();
    like(await c.call("get_security_overview"), { isError: true, text: /no longer works.*VERSIONBELL_API_KEY/s });
    await c.told("notifications/tools/list_changed");
    const calls = got.length;
    assert.deepEqual(await c.tools(), ASKS);
    assert.equal(got.length, calls);
    // The person says yes to another.
    keys.add("vb_another");
    answers.key = () => confirmed({ secret: "vb_another" });
    await c.call("request_access", { email: EMAIL });
    assert.match((await c.call("wait_for_access")).text, /Connected to VersionBell/);
    assert.equal((await c.call("get_security_overview")).text, "ran get_security_overview");
    assert.equal(got.at(-1).headers.authorization, "Bearer vb_another");
  });

  it("opens without a network, says why it cannot answer, and works again by itself", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: SECRET, VERSIONBELL_URL: "http://127.0.0.1:9" });
    assert.match((await c.open()).instructions, /could not be reached/);
    like(await c.call("get_security_overview"), { isError: true, text: /^http:\/\/127\.0\.0\.1:9 could not be reached \(.+\)\. Try again in a minute\.$/ });

    const other = new Client({ VERSIONBELL_API_KEY: SECRET });
    await other.open();
    const answer = async (mcp) => {
      answers.mcp = mcp;
      return (await other.call("get_security_overview")).text;
    };
    assert.equal(
      await answer(() => ({ status: 502, body: "<html>Bad gateway</html>" })),
      `${base} gave no answer that can be read (HTTP 502). Try again in a minute.`,
    );
    assert.equal(
      await answer(() => said(429, "rate_limited", "Too many requests, try again later")),
      "VersionBell did not take it: Too many requests, try again later. Try again in a minute.",
    );
    assert.match(
      await answer(() => ({ status: 301, headers: { location: "https://versionbell.example/mcp" } })),
      /answers from https:\/\/versionbell\.example: put that address in VERSIONBELL_URL/,
    );
    assert.equal(await answer(realMcp), "ran get_security_overview");
  });
});

describe("the protocol", () => {
  const PREFIX = "io.modelcontextprotocol/";
  const alone = (more) => ({
    _meta: {
      [`${PREFIX}protocolVersion`]: MODERN,
      [`${PREFIX}clientInfo`]: { name: "example-client", title: "Example Client", version: "3" },
      [`${PREFIX}clientCapabilities`]: {},
    },
    ...more,
  });

  it("speaks the revision of 2026-07-28, where every request stands alone", async () => {
    const c = new Client();
    const { result } = await c.ask("server/discover", alone());
    like(result, { resultType: "complete", capabilities: { tools: { listChanged: true } }, ttlMs: 0, cacheScope: "private" });
    for (const version of [MODERN, "2025-11-25"]) assert.ok(result.supportedVersions.includes(version));
    like((await c.ask("tools/list", alone())).result, { resultType: "complete", ttlMs: 0, _meta: { [`${PREFIX}serverInfo`]: { name: "versionbell" } } });
    // The name of the program came with the request, not with an initialize.
    await c.ask("tools/call", alone({ name: "request_access", arguments: { email: EMAIL } }));
    assert.match(got[0].body.agent, /^Example Client on /);
    const newer = await c.ask("tools/list", { _meta: { [`${PREFIX}protocolVersion`]: "2031-01-01" } });
    like(newer.error, { code: -32022, data: { requested: "2031-01-01" } });
    assert.ok(newer.error.data.supported.includes(MODERN));
  });

  it("puts in the headers what that revision wants there", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: SECRET });
    await c.ask("tools/call", alone({ name: "set_inventory", arguments: {} }));
    like(got.at(-1).headers, { "mcp-protocol-version": MODERN, "mcp-method": "tools/call", "mcp-name": "set_inventory" });
    await c.ask("prompts/get", alone({ name: "perché no" }));
    assert.equal(got.at(-1).headers["mcp-name"], `=?base64?${Buffer.from("perché no").toString("base64")}?=`);
  });

  it("tells whoever subscribed that the tools changed, with the name of the subscription", async () => {
    answers.key = () => confirmed();
    const c = new Client();
    c.write({
      jsonrpc: "2.0",
      id: "sub-1",
      method: "subscriptions/listen",
      params: alone({ notifications: { toolsListChanged: true, resourcesListChanged: true } }),
    });
    const subscription = { [`${PREFIX}subscriptionId`]: "sub-1" };
    like(await c.told("notifications/subscriptions/acknowledged"), { params: { notifications: { toolsListChanged: true }, _meta: subscription } });
    await c.ask("tools/call", alone({ name: "request_access", arguments: { email: EMAIL } }));
    assert.deepEqual(await c.told("notifications/tools/list_changed"), {
      jsonrpc: "2.0",
      method: "notifications/tools/list_changed",
      params: { _meta: subscription },
    });
    // Nobody asked about prompts.
    assert.ok(!c.notifications.some((n) => n.method === "notifications/prompts/list_changed"));
  });

  it("reads lines as the protocol makes them", async () => {
    const c = new Client({ VERSIONBELL_API_KEY: SECRET });
    // The two characters that JavaScript takes for the end of a line, and JSON does not.
    await c.ask("tools/call", { name: "set_inventory", arguments: { notes: "one\u2028two\u2029three" } });
    assert.equal(got.at(-1).body.params.arguments.notes, "one\u2028two\u2029three");
    c.write("{not json");
    like(await c.answer(null), { error: { code: -32700 } });
    c.write({ id: 1 });
    like(await c.answer(null), { error: { code: -32600 } });
    assert.deepEqual((await c.ask("ping")).result, {});
  });

  it("ends with its client", async () => {
    const c = new Client();
    await c.open();
    await c.call("request_access", { email: EMAIL });
    assert.equal(await c.end(), 0);
  });
});

describe("in a terminal", () => {
  it("says where it is connected, and forgets the key when asked to", async () => {
    assert.equal((await run(["--status"])).out, `${base}: no key.`);
    keep({ key: SECRET, organization: "Example Ltd", since: "2026-12-24T10:00:00.000Z" });
    assert.equal((await run(["--status"])).out, `${base}: the key in ${file()}, for Example Ltd, since 2026-12-24 works.`);
    keys.clear();
    assert.match((await run(["--status"])).out, /no longer works/);
    like(await run(["--sign-out"]), { code: 0, out: /is no longer on this computer/ });
    assert.equal(kept(), undefined);
    assert.match((await run(["--sign-out"])).out, /There was no key/);
  });

  it("explains itself", async () => {
    // The form of configuration most clients read, and no client by name.
    const help = (await run(["--help"])).out;
    const started = (text) => JSON.parse(text).mcpServers.versionbell;
    // A file that somebody downloaded starts from where it is: it does not fetch another one from npm.
    assert.deepEqual(started(/\{"mcpServers".*\}/.exec(help)[0]), { command: "node", args: [PROGRAM] });
    for (const place of [
      "/home/you/.npm/_npx/1f2e/node_modules/versionbell-mcp/versionbell-mcp.mjs",
      "C:\\Users\\you\\AppData\\Local\\npm-cache\\_npx\\1f2e\\node_modules\\versionbell-mcp\\versionbell-mcp.mjs",
    ])
      assert.deepEqual(started(configuration(place)), { command: "npx", args: ["-y", "versionbell-mcp"] });
    assert.doesNotMatch(help, /claude|codex|gemini|copilot|cursor/i);
    like(await run(["--nothing"]), { code: 1, err: /There is no --nothing/ });
    like(await run([], { VERSIONBELL_URL: "versionbell" }), { code: 1, err: /VERSIONBELL_URL must be/ });
    for (const VERSIONBELL_URL of ["http://versionbell.example", "http://localhost.versionbell.example"])
      like(await run([], { VERSIONBELL_URL }), { code: 1, err: /VERSIONBELL_URL has to begin with https/ });
  });

  it("starts through a link, as npx starts it on Linux and macOS", async (t) => {
    const link = join(home, "versionbell-mcp");
    try {
      symlinkSync(PROGRAM, link, "file");
    } catch (err) {
      // Windows gives links only to who may make them; there npx uses no link.
      return t.skip(err.message);
    }
    assert.match((await run(["--version"], {}, link)).out, /^\d+\.\d+\.\d+$/);
  });
});

describe("what is published", () => {
  const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");

  it("has one version everywhere, and one name for the MCP registry", async () => {
    const [pack, manifest, server] = ["package.json", "manifest.json", "server.json"].map((name) => JSON.parse(read(name)));
    const { version } = pack;
    const [npm, bundle] = server.packages;
    assert.deepEqual([(await run(["--version"])).out, manifest.version, server.version, npm.version], [version, version, version, version]);
    assert.equal(bundle.identifier, `https://github.com/versionbell/versionbell-mcp/releases/download/v${version}/versionbell-mcp.mcpb`);
    assert.equal(pack.mcpName, server.name);
    assert.equal(npm.identifier, pack.name);
    // The registry takes a hundred characters.
    assert.ok(server.description.length <= 100);
  });
});
