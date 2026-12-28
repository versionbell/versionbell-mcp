// Builds versionbell-mcp.mcpb, the bundle that MCP clients install with a click: a zip with the program and its manifest.
//   node scripts/bundle.mjs           writes it to the current folder and says its SHA-256
//   node scripts/bundle.mjs --check   only sees whether it is the one that server.json tells the MCP registry about
// The same sources give the same bytes: every file has the same date, and nothing is compressed.
import { createHash } from "node:crypto";
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { crc32 } from "node:zlib";

const NAME = "versionbell-mcp.mcpb";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url));

export const bundle = () => zip(["manifest.json", "versionbell-mcp.mjs", "icon.png", "LICENSE"].map((name) => ({ name, data: read(name) })));
export const sha256 = (data) => createHash("sha256").update(data).digest("hex");

/** A zip of {name, data}: the files as they are, nothing compressed, each with the date 1 January 2026. */
function zip(files) {
  const entries = [];
  const index = [];
  let at = 0;
  for (const { name, data } of files) {
    // What is said of a file twice, before its data and in the index at the end: format 2.0, a name in UTF-8.
    const about = Buffer.alloc(26);
    about.writeUInt16LE(20, 0);
    about.writeUInt16LE(0x0800, 2);
    about.writeUInt16LE(((2026 - 1980) << 9) | (1 << 5) | 1, 8);
    about.writeUInt32LE(crc32(data), 10);
    about.writeUInt32LE(data.length, 14);
    about.writeUInt32LE(data.length, 18);
    about.writeUInt16LE(Buffer.byteLength(name), 22);
    const entry = Buffer.concat([Buffer.from("PK\x03\x04"), about, Buffer.from(name), data]);
    // Made on Unix, readable by everybody (-rw-r--r--), and where the entry begins.
    const place = Buffer.alloc(14);
    place.writeUInt32LE((0o100644 << 16) >>> 0, 6);
    place.writeUInt32LE(at, 10);
    index.push(Buffer.from("PK\x01\x02"), Buffer.from([20, 3]), about, place, Buffer.from(name));
    entries.push(entry);
    at += entry.length;
  }
  const end = Buffer.alloc(18);
  end.writeUInt16LE(files.length, 4);
  end.writeUInt16LE(files.length, 6);
  end.writeUInt32LE(Buffer.concat(index).length, 8);
  end.writeUInt32LE(at, 12);
  return Buffer.concat([...entries, ...index, Buffer.from("PK\x05\x06"), end]);
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const data = bundle();
  const sum = sha256(data);
  if (process.argv[2] === "--check") {
    const told = JSON.parse(read("server.json")).packages.find((p) => p.registryType === "mcpb").fileSha256;
    if (told !== sum) {
      console.error(`${NAME} has the SHA-256 ${sum}, and server.json says ${told}`);
      process.exit(1);
    }
  } else writeFileSync(NAME, data);
  console.log(`${sum}  ${NAME}`);
}
