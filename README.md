# VersionBell for AI assistants

[![Tests](https://github.com/versionbell/versionbell-mcp/actions/workflows/test.yml/badge.svg)](https://github.com/versionbell/versionbell-mcp/actions/workflows/test.yml)

[VersionBell](https://versionbell.com) watches the software you run, and tells you when a vulnerability affects the version you have: how urgent it is, and which version fixes it. This is its MCP server. With it the AI assistant you already use can read your list, keep it up to date, and guide you through the updates.

Ask "What should I update first?", and this is what your assistant reads:

```text
7 pieces of software to update, and 10 with no fixed version known: new versions close 76 of the
150 open vulnerabilities. Counted in every place they are in, that is 76 of 151 findings. The most
urgent 2:
1. P1 Drupal 11.4.14 → 11.4.15 on web-01: 1 vulnerability (1 P1), 1 known to be exploited.
   The newest of 11.4. It closes the open vulnerability.
2. P2 Roundcube 1.6.10 → 1.6.22 on web-01: 58 vulnerabilities (4 P2, 14 P3, 40 P4), 2 known
   to be exploited. The newest of 1.6; fixed since 1.6.21. It closes all 58 open vulnerabilities.
```

`P1` to `P4` say how soon: today, this week, this month, when convenient.

## Connect it

Give your assistant this address. It opens VersionBell in your browser, where you sign in or open an account, free for one system, and say what it may do.

```text
https://versionbell.com/mcp
```

These add it with one click, and ask you first: [Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=versionbell&connectorUrl=https%3A%2F%2Fversionbell.com%2Fmcp) · [goose](https://goose-docs.ai/extension/?url=https%3A%2F%2Fversionbell.com%2Fmcp&type=streamable_http&id=versionbell&name=VersionBell&description=Vulnerabilities%20in%20the%20software%20you%20run%2C%20how%20urgent%20they%20are%20and%20which%20version%20fixes%20them) · [Grok Build, formerly Cursor](https://cursor.com/install-mcp?name=versionbell&config=eyJ1cmwiOiJodHRwczovL3ZlcnNpb25iZWxsLmNvbS9tY3AifQ%3D%3D) · [Kiro](https://kiro.dev/launch/mcp/add?name=versionbell&config=%7B%22url%22%3A%22https%3A%2F%2Fversionbell.com%2Fmcp%22%7D) · [LM Studio](https://lmstudio.ai/install-mcp?name=versionbell&config=eyJ1cmwiOiJodHRwczovL3ZlcnNpb25iZWxsLmNvbS9tY3AifQ%3D%3D) · [VS Code](https://vscode.dev/redirect/mcp/install?name=versionbell&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fversionbell.com%2Fmcp%22%7D).

In a terminal one command adds it. How you then sign in differs from one to the other, and is in [the steps](docs/assistants.md):

| Assistant | Command |
|---|---|
| Claude Code | `claude mcp add --scope user --transport http versionbell https://versionbell.com/mcp` |
| Codex CLI | `codex mcp add versionbell --url https://versionbell.com/mcp` |
| GitHub Copilot CLI | `copilot mcp add --transport http versionbell https://versionbell.com/mcp` |

[Connect your AI assistant](docs/assistants.md) has the steps for 35, from Amp to Zed, with ChatGPT, Google Antigravity and VS Code among them. They follow the instructions of each maker, read on the day written under them.

## As a program on your computer

Some assistants start their MCP servers as programs. This is a common form of their configuration, and it needs Node.js 18 or newer:

```json
{
  "mcpServers": {
    "versionbell": {
      "command": "npx",
      "args": ["-y", "versionbell-mcp"]
    }
  }
}
```

You need no account beforehand. The assistant asks for your email address, VersionBell writes to you, and you type the code that the assistant shows you. The key then stays in a file on your computer that only your user can read. It never appears in the conversation.

`npx -y versionbell-mcp --status` says which organization this computer is connected to, and `--sign-out` forgets the key. For assistants that install `.mcpb` files there is one with each [release](https://github.com/versionbell/versionbell-mcp/releases).

It is [one file](versionbell-mcp.mjs) without dependencies: it passes the messages of your assistant to the address above, and back. `npx` takes the newest version each time; the one of npm 8 and older keeps the first that it got. To stay on one that you have read, write its number, as in `versionbell-mcp@1.0.0`.

The [official registry of MCP servers](https://registry.modelcontextprotocol.io/?q=com.versionbell/mcp) has both, the address and the program, under the name `com.versionbell/mcp`.

GitHub builds each version from the code on this page and signs it. npm shows the commit beside the version. For a file, from a release here or from versionbell.com, [GitHub's own program](https://cli.github.com) says it:

```sh
gh attestation verify versionbell-mcp.mcpb --repo versionbell/versionbell-mcp
```

## What it may do

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/access-dark.png">
    <img src="docs/access-light.png" width="420" alt="The question that VersionBell asks before it lets an assistant in, with four choices: read and keep the list, read only, also record the updates it makes, also set up alerts and settings.">
  </picture>
</p>

You choose when you allow it. A connection sees only the [tools](docs/tools.md) of its choice, 29 in all, and can never do more than you can yourself. VersionBell has no way into your computers or servers, so none of the choices opens one, unless you have put [its bridge](https://github.com/versionbell/versionbell-bridge) there: a separate program that runs your own coding agent for each fix started in VersionBell.

## What is sent

- Your assistant gets your programs, their versions and their open flaws. What it gets, its maker gets too.
- It gets the names of servers and websites, and of your other systems that are not a computer or a phone.
- If such a name contains a person's name, it is sent too, unless that person is listed in “Inventory”.
- With “Also set up alerts and settings” it also gets the names and email addresses of the members, and the addresses that alerts go to.

And what is not:

- The names of computers and phones are not sent, as long as your organization has not switched on that assistants see them.
- An assistant that works on your computer may see that computer's name by itself.
- Places, notes and names of people are not sent.
- VersionBell does not see the rest of your conversation.
- VersionBell gets only what the assistant asks it or saves, and the list that you paste.

The program on your computer also sends your email address when it asks for access, with the names of the assistant and of the computer, so that you recognize the request.

## Texts to paste

[Four texts](docs/prompts.md) for things people ask most: set up the list, say what to update, install this week's updates, write the monthly report. Copy one as it is.

## Remove it

**End the connection.** Open the page “API & MCP” in VersionBell. Find your assistant under “Connected apps” and press “Revoke”. VersionBell asks once more. Press “Disconnect”. From then on the assistant can read nothing more. What it saved stays on your list.

The program on your computer connects with a key instead. Revoke that on the same page, and run `npx -y versionbell-mcp --sign-out` to delete it from the computer.

**Clear up in your assistant.** Take VersionBell out of the settings of your assistant as well. What the assistant already read stays with its maker. Ask there how to delete it.

## Licence and security

[MIT](LICENSE).

If you find a security problem, please [write to us](https://versionbell.com/security#disclosure) and do not open an issue.

VersionBell is a [Dynevia](https://dynevia.com/en/) product.
