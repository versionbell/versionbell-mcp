# Connect your AI assistant

VersionBell is an MCP server at this address:

```text
https://versionbell.com/mcp
```

Any assistant that accepts the address of an MCP server can use it. It opens VersionBell in your browser, where you sign in, choose the organization and decide what the assistant may do. You can take that back at any time in VersionBell, under **API & MCP**.

Below are the steps for 35 of them, in alphabetical order. They follow the instructions of each maker, read on the day written under them. When a step no longer matches what you see, follow the maker’s page: the address above stays the same.

[Amp](#amp) · [Antigravity CLI](#antigravity-cli) · [AnythingLLM](#anythingllm) · [ChatGPT](#chatgpt) · [Claude](#claude) · [Claude Code](#claude-code) · [Cline](#cline) · [Codex CLI](#codex-cli) · [Devin Desktop](#devin-desktop) · [Droid CLI](#droid-cli) · [Gemini CLI](#gemini-cli) · [GitHub Copilot CLI](#github-copilot-cli) · [GitHub Copilot cloud agent](#github-copilot-cloud-agent) · [Google Antigravity](#google-antigravity) · [goose](#goose) · [Grok](#grok) · [Grok Build](#grok-build) · [Jan](#jan) · [JetBrains Air in IDEs](#jetbrains-air-in-ides) · [Kilo Code](#kilo-code) · [Kiro](#kiro) · [LibreChat](#librechat) · [LM Studio](#lm-studio) · [Microsoft Copilot Studio](#microsoft-copilot-studio) · [n8n](#n8n) · [Open WebUI](#open-webui) · [OpenCode](#opencode) · [Perplexity](#perplexity) · [Raycast](#raycast) · [Vibe](#vibe) · [Visual Studio](#visual-studio) · [VS Code](#vs-code) · [Warp](#warp) · [Zapier](#zapier) · [Zed](#zed)

## Any other assistant

Look in its settings for “MCP servers”, “connectors” or “custom tools”, and give it the address above. When it reads a file instead, this is a common form; the names change from one assistant to another:

```json
{
  "mcpServers": {
    "versionbell": {
      "type": "http",
      "url": "https://versionbell.com/mcp"
    }
  }
}
```

When it can only start programs on your computer, use the [local program](../README.md#as-a-program-on-your-computer).

## With a key

For an assistant that runs where nobody can sign in. Make the key in VersionBell, under **API & MCP**, and put it where the steps say `vb_…`. Whoever has the key can read your list, and change it where you allowed that, so keep it out of files that you share.

## Amp

1. Run this in a terminal:

   ```sh
   amp mcp add versionbell https://versionbell.com/mcp
   amp
   ```
2. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.config/amp/settings.json`:

   ```json
   {
     "amp.mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Amp](https://ampcode.com/docs/customize/mcp), read on 26 December 2026.

## Antigravity CLI

1. Run this in a terminal:

   ```sh
   agy mcp add versionbell https://versionbell.com/mcp
   ```
2. In Antigravity CLI, type `/mcp`.
3. Choose **versionbell [Auth Needed] › Authenticate**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
5. Copy the code you get at the end into **Antigravity CLI**.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   agy mcp add --type http -H "Authorization: Bearer vb_…" versionbell https://versionbell.com/mcp
   ```

</details>

From [the instructions of Google](https://antigravity.google/docs/mcp/), read on 27 December 2026.

## AnythingLLM

This one connects with a [key](#with-a-key).

1. Click the version number at the top right, then **Open storage**: the file goes in the folder that opens. In Docker it goes in the folder that `STORAGE_LOCATION` gives.
2. Put this in `plugins/anythingllm_mcp_servers.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "type": "streamable",
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Open **Agent Skills › Refresh**.

From [the instructions of Mintplex Labs](https://docs.anythingllm.com/mcp-compatibility/overview), read on 27 December 2026.

## ChatGPT

It needs one of these plans: ChatGPT Business, Enterprise, Edu. In an organization, an administrator has to add it or allow it first.

1. Open **chatgpt.com/plugins › + › Add custom MCP server**.
2. Fill in:
   - Name: **versionbell**
   - Server URL: `https://versionbell.com/mcp`
   - Authentication: **OAuth**
   - I understand and want to continue: **Yes**
3. Choose **Create as a plugin**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
5. Choose **Install**.
6. Start a new chat: the ones already open do not have it.
7. In ChatGPT, type `@versionbell`.

From [the instructions of OpenAI](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), read on 27 December 2026.

## Claude

On the Team and Enterprise plans, an owner adds it for everybody, under **Organization settings › Connectors**.

[Add it to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=versionbell&connectorUrl=https%3A%2F%2Fversionbell.com%2Fmcp), or by hand:

1. Open **Customize › Connectors › + Add › Add custom connector**.
2. Fill in:
   - URL: `https://versionbell.com/mcp`
3. Choose **Continue**.
4. Fill in:
   - Sign-in method: **OAuth**
5. Choose **Add › Connect**.
6. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Customize › Connectors › + Add › Add custom connector**.
2. Fill in:
   - URL: `https://versionbell.com/mcp`
3. Choose **Continue**.
4. Fill in:
   - Sign-in method: **API key**
   - API key: `vb_…`
   - Send as: **Authorization: Bearer**
5. Choose **Add**.

</details>

From [the instructions of Anthropic](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp), read on 26 December 2026.

## Claude Code

1. Run this in a terminal:

   ```sh
   claude mcp add --scope user --transport http versionbell https://versionbell.com/mcp
   claude mcp login versionbell
   ```
2. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   claude mcp add --scope user --transport http versionbell https://versionbell.com/mcp --header "Authorization: Bearer vb_…"
   ```

</details>

From [the instructions of Anthropic](https://code.claude.com/docs/en/mcp), read on 26 December 2026.

## Cline

1. Run this in a terminal:

   ```sh
   cline mcp add versionbell https://versionbell.com/mcp --transport http
   ```
2. Fill in:
   - Authentication: **OAuth**
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   cline mcp add versionbell https://versionbell.com/mcp --transport http --header "Authorization: Bearer vb_…" --yes
   ```

</details>

From [the instructions of Cline Bot](https://docs.cline.bot/mcp/mcp-overview), read on 27 December 2026.

## Codex CLI

1. Run this in a terminal:

   ```sh
   codex mcp add versionbell --url https://versionbell.com/mcp
   ```
2. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
3. If the browser does not open, run `codex mcp login versionbell`.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   export VERSIONBELL_API_KEY=vb_…
   codex mcp add versionbell --url https://versionbell.com/mcp --bearer-token-env-var VERSIONBELL_API_KEY
   ```

   On Windows, in PowerShell:

   ```powershell
   $env:VERSIONBELL_API_KEY = "vb_…"
   codex mcp add versionbell --url https://versionbell.com/mcp --bearer-token-env-var VERSIONBELL_API_KEY
   ```
2. Codex reads the key from `VERSIONBELL_API_KEY` each time it starts: set it wherever you start it.

</details>

From [the instructions of OpenAI](https://learn.chatgpt.com/docs/extend/mcp?surface=cli), read on 27 December 2026.

## Devin Desktop

Formerly Windsurf.

1. Put this in `~/.config/devin/mcp_config.json`, on Windows `%APPDATA%\devin\mcp_config.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "transport": "http"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
2. Open **Customize › MCPs › This computer › Authenticate**.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.config/devin/mcp_config.json`, on Windows `%APPDATA%\devin\mcp_config.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "transport": "http",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Cognition](https://docs.devin.ai/desktop/devin-local/customizations), read on 27 December 2026.

## Droid CLI

1. Run this in a terminal:

   ```sh
   droid mcp add versionbell https://versionbell.com/mcp --type http
   droid mcp auth
   ```
2. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   droid mcp add versionbell https://versionbell.com/mcp --type http --header "Authorization: Bearer vb_…" --no-oauth
   ```

</details>

From [the instructions of Factory](https://docs.factory.com/harness/mcp), read on 26 December 2026.

## Gemini CLI

It needs one of these plans: Gemini Code Assist Standard, Enterprise. With any other account, use Antigravity CLI.

1. Run this in a terminal:

   ```sh
   gemini mcp add --scope user --transport http versionbell https://versionbell.com/mcp
   ```
2. In Gemini CLI, type `/mcp auth versionbell`.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   gemini mcp add --scope user --transport http --header "Authorization: Bearer vb_…" versionbell https://versionbell.com/mcp
   ```

</details>

From [the instructions of Google](https://geminicli.com/docs/tools/mcp-server/), read on 27 December 2026.

## GitHub Copilot CLI

With Copilot Business or Enterprise, an administrator has to allow MCP servers first.

1. Run this in a terminal:

   ```sh
   copilot mcp add --transport http versionbell https://versionbell.com/mcp
   ```
2. In GitHub Copilot CLI, type `/mcp auth versionbell`.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   copilot mcp add --transport http --header "Authorization: Bearer vb_…" versionbell https://versionbell.com/mcp
   ```

</details>

From [the instructions of GitHub](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers), read on 26 December 2026.

## GitHub Copilot cloud agent

Formerly Copilot coding agent. An administrator of the repository sets it, in the repository’s settings on GitHub.

This one connects with a [key](#with-a-key).

1. Open **Settings › Secrets and variables › Agents › New repository secret**.
2. Fill in:
   - Name: `COPILOT_MCP_VERSIONBELL_AUTH`
   - Secret: `Bearer vb_…`
3. Open **Settings › Copilot › MCP servers**.
4. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "type": "http",
         "url": "https://versionbell.com/mcp",
         "tools": [
           "*"
         ],
         "headers": {
           "Authorization": "$COPILOT_MCP_VERSIONBELL_AUTH"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
5. Choose **Save MCP configuration**.

From [the instructions of GitHub](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/configure-mcp-servers), read on 26 December 2026.

## Google Antigravity

1. Open **Plugins › Installed › MCP Servers › Add MCP Server (+) › + Custom**.
2. If **MCP Servers** is not there, choose **Settings › General › Interface Layout › Software Engineering** first.
3. Fill in:
   - Server URL: `https://versionbell.com/mcp`
4. Choose **Continue**.
5. Fill in:
   - Name: **versionbell**
   - OAuth client: **Automatic**
6. Choose **Add › Authenticate**.
7. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
8. Copy the code you get at the end into **Enter authorization code**.
9. Choose **Submit**.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.gemini/config/mcp_config.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "serverUrl": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Google](https://antigravity.google/docs/mcp/), read on 27 December 2026.

## goose

[Add it to goose](https://goose-docs.ai/extension/?url=https%3A%2F%2Fversionbell.com%2Fmcp&type=streamable_http&id=versionbell&name=VersionBell&description=Vulnerabilities%20in%20the%20software%20you%20run%2C%20how%20urgent%20they%20are%20and%20which%20version%20fixes%20them), or by hand:

1. Run this in a terminal:

   ```sh
   goose configure
   ```
2. Open **Add Extension › Remote Extension (Streamable HTTP)**.
3. Fill in:
   - Name of the extension: **versionbell**
   - Endpoint URI: `https://versionbell.com/mcp`
   - Timeout (in secs): **300**
   - Description: `Vulnerabilities in the software you run, how urgent they are and which version fixes them`
   - Custom headers: **No**
4. Start goose and ask something about your list: the first time, it opens the browser.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   goose configure
   ```
2. Open **Add Extension › Remote Extension (Streamable HTTP)**.
3. Fill in:
   - Name of the extension: **versionbell**
   - Endpoint URI: `https://versionbell.com/mcp`
   - Timeout (in secs): **300**
   - Description: `Vulnerabilities in the software you run, how urgent they are and which version fixes them`
   - Custom headers: **Yes**
   - Header name: **Authorization**
   - Header value: `Bearer vb_…`
   - Another header: **No**

</details>

From [the instructions of Agentic AI Foundation](https://goose-docs.ai/docs/getting-started/using-extensions/), read on 27 December 2026.

## Grok

In an organization, an administrator has to add it or allow it first.

1. Open **grok.com/connectors › New Connector › Custom**.
2. Fill in:
   - MCP server URL: `https://versionbell.com/mcp`
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

From [the instructions of SpaceXSI](https://docs.grok.com/grok/connectors), read on 27 December 2026.

## Grok Build

Formerly Cursor.

[Add it to Grok Build](https://cursor.com/install-mcp?name=versionbell&config=eyJ1cmwiOiJodHRwczovL3ZlcnNpb25iZWxsLmNvbS9tY3AifQ%3D%3D), or by hand:

1. Put this in `~/.cursor/mcp.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
2. Save the file and restart Grok Build.
3. Open **Customize › MCPs**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.cursor/mcp.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
2. Save the file and restart Grok Build.

</details>

From [the instructions of SpaceXSI](https://docs.grok.com/build/agents-window/mcp), read on 27 December 2026.

## Jan

1. Open **Settings › MCP Servers › + Add MCP Server**.
2. Fill in:
   - Transport: **HTTP**
   - URL: `https://versionbell.com/mcp`
3. Turn it on under **Settings › MCP Servers**.
4. Choose **Sign in**.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   jan cli mcp add versionbell --type http --url https://versionbell.com/mcp --header "Authorization=Bearer vb_…" --active
   ```
2. This command comes with Jan Agent, which is installed on its own.

</details>

From [the instructions of Menlo Research](https://docs.jan.ai/desktop/integrations/mcp-servers), read on 27 December 2026.

## JetBrains Air in IDEs

1. Open **Settings › AI › Air › MCP Servers › Edit MCPs**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Save the file and reload the list under **AI › Air › MCP Servers**.
4. Choose **Sign in**.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
6. Choose **OK**.
7. Start a new chat: the ones already open do not have it.

<details>
<summary>With a key instead</summary>

1. Open **Settings › AI › Air › MCP Servers › Edit MCPs**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Save the file and reload the list under **AI › Air › MCP Servers**.
4. Choose **OK**.
5. Start a new chat: the ones already open do not have it.

</details>

From [the instructions of JetBrains](https://www.jetbrains.com/help/air/air-in-ides-extend-agent-capabilities.html), read on 27 December 2026.

## Kilo Code

1. Put this in `~/.config/kilo/kilo.jsonc`:

   ```json
   {
     "mcp": {
       "versionbell": {
         "type": "remote",
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
2. Open **Settings › Agent Behaviour › MCP Servers**.
3. Choose **Sign in**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.config/kilo/kilo.jsonc`:

   ```json
   {
     "mcp": {
       "versionbell": {
         "type": "remote",
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Kilo Code](https://kilo.ai/docs/automate/mcp/using-in-kilo-code), read on 27 December 2026.

## Kiro

[Add it to Kiro](https://kiro.dev/launch/mcp/add?name=versionbell&config=%7B%22url%22%3A%22https%3A%2F%2Fversionbell.com%2Fmcp%22%7D), or by hand:

1. In the settings, turn on **MCP support**.
2. Put this in `~/.kiro/settings/mcp.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. In the settings, turn on **MCP support**.
2. Put this in `~/.kiro/settings/mcp.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Amazon](https://kiro.dev/docs/mcp/configuration/), read on 27 December 2026.

## LibreChat

Your role has to be allowed to add servers.

1. Open **MCP Servers › +**.
2. Fill in:
   - Name: **versionbell**
   - MCP server URL: `https://versionbell.com/mcp`
   - Transport: **Streamable HTTPS**
   - Method: **None (Auto-detect)**
   - I trust this application: **Yes**
3. Choose **Create › Connect › Sign in**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
5. Turn it on under **Chat › + › MCP Servers**.

<details>
<summary>With a key instead</summary>

1. Open **MCP Servers › +**.
2. Fill in:
   - Name: **versionbell**
   - MCP server URL: `https://versionbell.com/mcp`
   - Transport: **Streamable HTTPS**
   - Method: **API key**
   - Header format: **Bearer**
   - API key: `vb_…`
   - I trust this application: **Yes**
3. Choose **Create**.
4. Turn it on under **Chat › + › MCP Servers**.

</details>

From [the instructions of LibreChat](https://www.librechat.ai/docs/features/mcp), read on 27 December 2026.

## LM Studio

[Add it to LM Studio](https://lmstudio.ai/install-mcp?name=versionbell&config=eyJ1cmwiOiJodHRwczovL3ZlcnNpb25iZWxsLmNvbS9tY3AifQ%3D%3D), or by hand:

1. Open **Program › Install › Edit mcp.json**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Program › Install › Edit mcp.json**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Element Labs](https://lmstudio.ai/docs/app/mcp), read on 27 December 2026.

## Microsoft Copilot Studio

1. In the settings, turn on **Generative orchestration**.
2. Open **Tools › Add a tool › New tool › Model Context Protocol**.
3. Fill in:
   - Server name: **versionbell**
   - Server description: `Vulnerabilities in the software you run, how urgent they are and which version fixes them`
   - Server URL: `https://versionbell.com/mcp`
   - Authentication: **OAuth 2.0**
   - Type: **Dynamic discovery**
4. Choose **Create › Next › Create a new connection**.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
6. Choose **Add to agent**.

<details>
<summary>With a key instead</summary>

1. In the settings, turn on **Generative orchestration**.
2. Open **Tools › Add a tool › New tool › Model Context Protocol**.
3. Fill in:
   - Server name: **versionbell**
   - Server description: `Vulnerabilities in the software you run, how urgent they are and which version fixes them`
   - Server URL: `https://versionbell.com/mcp`
   - Authentication: **API key**
   - Type: **Header**
   - Header name: **Authorization**
4. Choose **Create › Create a new connection**.
5. Paste this:

   ```text
   Bearer vb_…
   ```
6. Choose **Add to agent**.

</details>

From [the instructions of Microsoft](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent), read on 27 December 2026.

## n8n

1. Open **AI Agent › Tool › MCP Client Tool**.
2. Fill in:
   - Endpoint: `https://versionbell.com/mcp`
   - Server Transport: **HTTP Streamable**
   - Authentication: **MCP OAuth2**
3. Open **Credential › Create new credential**.
4. Fill in:
   - Server URL: `https://versionbell.com/mcp`
5. Choose **Connect**.
6. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **AI Agent › Tool › MCP Client Tool**.
2. Fill in:
   - Endpoint: `https://versionbell.com/mcp`
   - Server Transport: **HTTP Streamable**
   - Authentication: **Bearer Auth**
3. Open **Credential › Create new credential**.
4. Fill in:
   - Bearer Token: `vb_…`
5. Choose **Save**.

</details>

From [the instructions of n8n](https://docs.n8n.io/integrations/builtin/cluster-nodes/sub-nodes/n8n-nodes-langchain.toolmcp), read on 27 December 2026.

## Open WebUI

An administrator adds it, once for everybody.

1. First give `WEBUI_SECRET_KEY` a value that stays the same, or everybody has to sign in again after a restart.
2. Open **Settings › Integrations › Tools › + › MCP**.
3. Fill in:
   - URL: `https://versionbell.com/mcp`
   - Auth: **OAuth 2.1**
   - Connection ID: **versionbell**
4. Choose **Register Client › Save**.
5. Turn it on under **Chat › + › Tools**.
6. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Settings › Integrations › Tools › + › MCP**.
2. Fill in:
   - URL: `https://versionbell.com/mcp`
   - Auth: **Bearer**
   - Key: `vb_…`
   - Connection ID: **versionbell**
3. Choose **Save**.
4. Turn it on under **Chat › + › Tools**.

</details>

From [the instructions of Open WebUI](https://docs.openwebui.com/features/tools/mcp/), read on 27 December 2026.

## OpenCode

1. Run this in a terminal:

   ```sh
   opencode mcp add versionbell --global --url https://versionbell.com/mcp
   opencode mcp auth versionbell
   ```
2. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Run this in a terminal:

   ```sh
   opencode mcp add versionbell --global --url https://versionbell.com/mcp --header "Authorization=Bearer vb_…"
   ```

</details>

From [the instructions of Anomaly](https://opencode.ai/docs/mcp-servers/), read on 26 December 2026.

## Perplexity

It needs one of these plans: Pro, Max, Enterprise. In an organization, an administrator has to add it or allow it first.

1. Open **Plugins › Add custom › Add MCP connector › Remote**.
2. Fill in:
   - Name: **versionbell**
   - MCP server URL: `https://versionbell.com/mcp`
   - Advanced: Authentication: **OAuth**
   - Advanced: Transport: **Streamable HTTP**
   - Acknowledgement checkbox: **Yes**
3. Choose **Add as plugin › Connect**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Plugins › Add custom › Add MCP connector › Remote**.
2. Fill in:
   - Name: **versionbell**
   - MCP server URL: `https://versionbell.com/mcp`
   - Advanced: Authentication: **API Key**
   - API Key: `vb_…`
   - Advanced: Transport: **Streamable HTTP**
   - Acknowledgement checkbox: **Yes**
3. Choose **Add as plugin**.

</details>

From [the instructions of Perplexity AI](https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors), read on 27 December 2026.

## Raycast

It needs one of these plans: Raycast Pro.

1. Open **Install MCP Server**.
2. Fill in:
   - Name: **versionbell**
   - Transport: **HTTP**
   - URL: `https://versionbell.com/mcp`
   - OAuth Type: **Dynamic**
3. Choose **Install MCP Server › Sign In**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Install MCP Server**.
2. Fill in:
   - Name: **versionbell**
   - Transport: **HTTP**
   - URL: `https://versionbell.com/mcp`
   - HTTP Headers: Authorization: `Bearer vb_…`
3. Choose **Install MCP Server**.

</details>

From [the instructions of Raycast](https://manual.raycast.com/ai/model-context-protocol), read on 26 December 2026.

## Vibe

Formerly Le Chat. In an organization, an administrator has to add it or allow it first.

1. Open **Connectors › + Add Connector › Custom MCP Connector**.
2. Fill in:
   - Connector name: **versionbell**
   - Server URL: `https://versionbell.com/mcp`
3. Choose **Connect**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

From [the instructions of Mistral AI](https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors), read on 27 December 2026.

## Visual Studio

With Copilot Business or Enterprise, an administrator has to allow MCP servers first.

1. Open **GitHub Copilot Chat › Agent › Tools › + › Add custom MCP server**.
2. Fill in:
   - Server ID: **versionbell**
   - Type: **HTTP/SSE**
   - URL: `https://versionbell.com/mcp`
3. Choose **Save**.
4. Open **.mcp.json › Authentication Required › Authenticate**.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.
6. Turn it on under **GitHub Copilot Chat › Tools**.

<details>
<summary>With a key instead</summary>

1. Open **GitHub Copilot Chat › Agent › Tools › + › Add custom MCP server**.
2. Fill in:
   - Server ID: **versionbell**
   - Type: **HTTP/SSE**
   - URL: `https://versionbell.com/mcp`
   - Headers: Authorization: `Bearer vb_…`
3. Choose **Save**.
4. Turn it on under **GitHub Copilot Chat › Tools**.

</details>

From [the instructions of Microsoft](https://learn.microsoft.com/en-us/visualstudio/ide/mcp-servers?view=visualstudio), read on 27 December 2026.

## VS Code

With Copilot Business or Enterprise, an administrator has to allow MCP servers first.

[Add it to VS Code](https://vscode.dev/redirect/mcp/install?name=versionbell&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fversionbell.com%2Fmcp%22%7D), or by hand:

1. Open **Chat › Session Target › Copilot**.
2. Open **Chat: Open Customizations › MCP Servers › Add Server (+) › HTTP**.
3. Fill in:
   - Server endpoint: `https://versionbell.com/mcp`
   - Server ID: **versionbell**
4. Choose **Global › Copilot Global**.
5. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.copilot/mcp-config.json`:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "type": "http",
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         },
         "tools": [
           "*"
         ]
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Visual Studio Code](https://code.visualstudio.com/docs/agent-customization/mcp-servers), read on 27 December 2026.

## Warp

1. Open **Settings › Agents › MCP servers › + Add**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp"
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.
3. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Settings › Agents › MCP servers › + Add**.
2. Paste this:

   ```json
   {
     "mcpServers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Warp](https://docs.warp.dev/agents/capabilities/mcp/), read on 26 December 2026.

## Zapier

1. Open **Apps › + Add connection › MCP Client › Add connection**.
2. Fill in:
   - Server URL: `https://versionbell.com/mcp`
   - Transport: **Streamable HTTP**
   - OAuth: **Yes**
3. Choose **Yes, Continue to MCP Client**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Open **Apps › + Add connection › MCP Client › Add connection**.
2. Fill in:
   - Server URL: `https://versionbell.com/mcp`
   - Transport: **Streamable HTTP**
   - OAuth: **No**
   - Bearer Token: `vb_…`
3. Choose **Yes, Continue to MCP Client**.

</details>

From [the instructions of Zapier](https://help.zapier.com/hc/en-us/articles/38777069364109-Connect-remote-MCP-servers-to-Zapier-using-MCP-Client), read on 26 December 2026.

## Zed

1. Open **Settings › AI › MCP Servers › Add Server › Add Remote Server**.
2. Fill in:
   - Server Name: **versionbell**
   - URL: `https://versionbell.com/mcp`
3. Choose **Save › Authenticate**.
4. Your browser opens VersionBell: sign in, choose the organization and what the assistant may do.

<details>
<summary>With a key instead</summary>

1. Put this in `~/.config/zed/settings.json`, on Windows `%APPDATA%\Zed\settings.json`:

   ```json
   {
     "context_servers": {
       "versionbell": {
         "url": "https://versionbell.com/mcp",
         "headers": {
           "Authorization": "Bearer vb_…"
         }
       }
     }
   }
   ```

   If other servers are there already, add only the `versionbell` part.

</details>

From [the instructions of Zed Industries](https://zed.dev/docs/ai/mcp), read on 27 December 2026.
