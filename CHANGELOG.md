# Changes

## 1.0.0

First version.

- Passes the messages of an assistant that runs on your computer to `https://versionbell.com/mcp`, and back.
- Connects by email: the assistant shows you a code, and you type it on VersionBell. The key stays in a file that only your user can read, and never appears in the conversation.
- `--status` says which organization the computer is connected to, and `--sign-out` forgets the key.
- Comes as an npm package, and as an `.mcpb` file for the assistants that install those.
