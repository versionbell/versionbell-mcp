# The tools

33 tools. A connection sees only the ones it may use: you choose when you allow it, and each choice includes the ones before it.

## Read only

It can read your list but cannot add to it.

| Tool | What it does |
|---|---|
| `get_security_overview` | Where the organization stands now: open vulnerabilities by priority, what to do first and what to check, how many systems are watched and which stopped reporting, whether alerts reach someone, what is not set up yet, and what this connection may do. |
| `get_fix_plan` | What to fix first and how: software with open vulnerabilities, most urgent first, each with the version to go to, what that closes and what it leaves open, on which systems, and the commands that install the updates. |
| `list_findings` | Vulnerabilities found on the systems, most urgent first: P1 act today, P2 this week, P3 this month, P4 when convenient. |
| `get_finding` | One finding: why it matches, why it has its priority, what it asks about the system, the version that fixes it and the steps to install it, what happens afterwards, and its tickets. |
| `list_systems` | The systems under watch (servers, PCs, network devices, NAS, printers, phones, websites, applications…), those with the most urgent findings first: kind, how much software, open vulnerabilities by priority, when each last reported, the websites found on servers, and which are silent, paused or empty. |
| `list_components` | The software on the systems, what is most urgent first: version installed, latest version, end of support, open vulnerabilities, whether it is watched, and where the entry comes from (a collector, a list, a lockfile, by hand). |
| `check_software` | Known vulnerabilities of software at a given version, without adding it to any system: before an upgrade or an installation, or for a question about a product. |
| `search_vulnerabilities` | Published vulnerabilities by product, package or words, whether or not they touch the organization: the best match first, then the newest. |
| `get_vulnerability` | One published vulnerability by id: what it is, how severe, whether it is exploited, which versions fix it, and whether it touches the organization (on which systems, open or closed). |
| `list_remediations` | Findings that were handed to AI agents, newest first, with how each is going. |
| `get_monthly_report` | One month for an auditor, an insurer or a customer: findings found, fixed and accepted, how long fixes took against the targets (P1 2 days, P2 7, P3 30), and what is open and overdue now. |
| `get_organization_settings` | How the organization is set up: alert channels and whether they deliver, the rules that send to them, AI agents, language, time zone, plan and its limits, the instructions AI agents get. |
| `list_support_tickets` | The organization's tickets with VersionBell's own support, the latest change first, and which have an answer nobody has read. |
| `get_support_ticket` | One support ticket with its conversation, the oldest message first. |

## Read and keep the list

It can read your list and your updates, and add or correct things.

| Tool | What it does |
|---|---|
| `set_inventory` | Write the whole list of software of one or more systems that no program reports: a PC, a router, a NAS, a printer, a website, an application, a server. |
| `update_inventory` | Change part of a system's software, the rest staying as it is: record the version now installed after an upgrade, add what was installed, remove what was uninstalled. |
| `import_dependency_file` | Put an application's packages under watch from its lockfile or SBOM: package-lock.json, yarn.lock, pnpm-lock.yaml, bun.lock, composer.lock, poetry.lock, uv.lock, Pipfile.lock, requirements.txt, Gemfile.lock, go.mod, Cargo.lock, gradle.lockfile, dependency-tree.txt (Maven's or Gradle's), packages.lock.json, mix.lock, pubspec.lock, Package.resolved, CycloneDX or SPDX JSON. |
| `update_system` | Rename a system, change its kind, who uses it, where it is, its notes or tags, pause or resume watching it, set after how many hours without news it counts as silent and VersionBell says so, or choose which of the websites found on a server are watched. |
| `connect_systems` | Get what makes systems report their software by themselves: the commands that install the collector on Linux servers (it finds their websites too), Windows computers and Macs, or the plugin on WordPress sites hosted by others, the CI job that sends a repository's lockfiles. |

## Also record the updates it makes

It can also say which updates are done, and answer questions about flaws.

| Tool | What it does |
|---|---|
| `update_findings` | Change the status of findings, who takes care of them, or add a note. |
| `answer_question` | Answer the question of a finding: whether what the vulnerability needs is in use on that system, or whether strangers can reach the software there from the internet. |
| `start_remediation` | Ask one of the organization's AI agents to fix a finding. |
| `claim_remediation` | Take a fix that is waiting for an AI agent, so that nobody else works on it, and read it whole: what to fix, how, and how to report back. |
| `update_remediation` | Say how a fix is going: running with a message, then succeeded with what was changed, the version now installed and how it was checked, or failed with the reason. |
| `open_support_ticket` | Write to VersionBell's own support, in the person's name: VersionBell does not work, a finding looks wrong, software it should cover, billing, the account. |
| `reply_support_ticket` | Write in a support ticket, in the person's name: it goes to VersionBell support. |

## Also set up alerts and settings

It can also remove systems for good, change alerts and settings, and invite people.

| Tool | What it does |
|---|---|
| `set_alert_channel` | Where alerts go: email addresses, a chat (Slack, Microsoft Teams, Discord, Google Chat, Telegram), ntfy, your own webhook, or tickets in GitHub, GitLab, Jira, Linear and PagerDuty. |
| `set_alert_rule` | Which events are sent to which channels, and when: at once, or in one message a day or a week. |
| `send_test_alert` | Send a test now to an alert channel or to an AI agent, even one that is switched off, and say whether it arrived. |
| `set_ai_agent` | An AI agent that is given findings to fix, with everything it needs to know, and reports back. |
| `update_organization_settings` | Change the organization's name, the language of its emails and alerts, the time zone its digests follow, or the instructions that every AI agent gets with each fix. |
| `invite_member` | Invite somebody to the organization by email, in the name of the person this connection belongs to. |
| `delete_permanently` | Delete one thing for good: a system with its software, findings and history, or an alert channel, an alert rule or an AI agent. |

Any MCP client also lists them with their arguments, as the server describes them.
