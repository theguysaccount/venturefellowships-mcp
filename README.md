# VentureFellowships MCP

[![Glama MCP Server](https://glama.ai/mcp/servers/theguysaccount/venturefellowships-mcp/badge)](https://glama.ai/mcp/servers/theguysaccount/venturefellowships-mcp)
[![MCPServers.org Listed](https://img.shields.io/badge/MCPServers.org-Listed-0F4C5C)](https://mcpservers.org/servers/theguysaccount/venturefellowships-mcp)
[![MCPMails Directory](https://img.shields.io/badge/MCPMails.com-Listed-047857)](https://mcpmails.com/directory/venturefellowships)

Search 60 programs with `search_fellowships` and compare two with `compare_fellowships`. Remove names, contact details and secrets before sending drafts. `score_fellowship_memo` uses free server-side rules to check five English writing signals. It doesn’t predict admission or publish scorecards.

**Try the zero-login web tools:** [30-Second Fellowship Readiness Scorer](https://venturefellowships.com/readiness?utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [2026 Cohort Benchmark Packet (CSV/JSON/PDF)](https://venturefellowships.com/benchmarks/2026-cohort-packet?utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Raw 60-Program JSON Dataset](https://venturefellowships.com/benchmarks/cohort-dataset-2026.json)

Buy three AI reviews for $5 at [venturefellowships.com/mcp](https://venturefellowships.com/mcp?utm_source=mcp&utm_medium=registry&utm_campaign=readme#pass). MCP credits never expire and are separate from web credits. Recover your key there in the same browser for 30 days after payment. It still works afterward. Set your MCP client’s `Authorization` header to `Bearer <key>`. Keep the key out of chat.

With the applicant’s permission, call `review_fellowship_memo` with the redacted draft, `programSlug`, `useCredit=true` and a fresh `requestId`. Reuse that ID on retries to avoid a second charge. Cloudflare Workers AI processes the draft. Each completed review costs one credit even if you disconnect. Check your balance with `check_credits`.

Save the reply immediately. VentureFellowships MCP stores neither drafts nor replies. Retrying a completed review won’t retrieve or regenerate it.

Connect over Streamable HTTP at `https://venturefellowships.com/api/mcp`. Free tools require no key. Verify all dates and terms with the official program.

[Official registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.theguysaccount%2Fventurefellowships/versions/latest) · [Try a free example](https://venturefellowships.com/mcp) · [Security](SECURITY.md)

## Install as a Plugin or Agent Skill

### Claude Code Plugin Marketplace (MCP Server + Skill)
```text
/plugin install venturefellowships --marketplace theguysaccount/venturefellowships-mcp
```
Or add the marketplace first:
```text
/plugin marketplace add theguysaccount/venturefellowships-mcp
/plugin install venturefellowships@venturefellowships
```

### Universal Agent Skills CLI (`npx skills`)
Works across Claude Code, Codex, Cursor, Windsurf, OpenClaw, OpenCode, Antigravity, and other Agent Skills clients:
```bash
npx skills add theguysaccount/venturefellowships-mcp
```

### Validated Multi-Client Manifests Included
- **Official MCP Registry & Glama:** `server.json` (`io.github.theguysaccount/venturefellowships`) + `glama.json`
- **Claude Code:** `.claude-plugin/marketplace.json` + `.claude-plugin/plugin.json` + `.mcp.json`
- **OpenAI Codex:** `.codex-plugin/plugin.json` + `.mcp.json`
- **Cursor:** `.cursor-plugin/marketplace.json` + `.cursor-plugin/plugin.json` + `mcp.json`
- **Open Agent Plugins 1.0.0:** `plugin.json` + `mcp.json` + `skills/venturefellowships/SKILL.md`

---

## Connect the Remote MCP Server (All Clients)

> Free tools require no account or key.

### Claude Code
```bash
claude mcp add --transport http venturefellowships https://venturefellowships.com/api/mcp
```

### Claude Desktop
1. Open **Settings → Connectors → Add custom connector** and enter `https://venturefellowships.com/api/mcp`.
2. Or add via `mcp-remote` in `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "venturefellowships": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://venturefellowships.com/api/mcp"]
    }
  }
}
```

### OpenAI Codex
```bash
codex mcp add venturefellowships --url https://venturefellowships.com/api/mcp
```
Or add to `~/.codex/config.toml`:
```toml
[mcp_servers.venturefellowships]
url = "https://venturefellowships.com/api/mcp"
```

### Cursor
[![Install in Cursor](https://img.shields.io/badge/Cursor-Install%20VentureFellowships%20MCP-111827)](https://cursor.com/en/install-mcp?name=venturefellowships&config=eyJ1cmwiOiAiaHR0cHM6Ly92ZW50dXJlZmVsbG93c2hpcHMuY29tL2FwaS9tY3AifQ%3D%3D)

Or add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):
```json
{
  "mcpServers": {
    "venturefellowships": {
      "url": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### Windsurf
Add to `~/.codeium/windsurf/mcp_config.json`:
```json
{
  "mcpServers": {
    "venturefellowships": {
      "serverUrl": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### Cline
Add to `cline_mcp_settings.json`:
```json
{
  "mcpServers": {
    "venturefellowships": {
      "type": "streamableHttp",
      "url": "https://venturefellowships.com/api/mcp",
      "disabled": false
    }
  }
}
```

### Roo Code
Add to `.roo/mcp.json` or `mcp_settings.json`:
```json
{
  "mcpServers": {
    "venturefellowships": {
      "type": "streamable-http",
      "url": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### OpenCode
Add to `opencode.json`:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "venturefellowships": {
      "type": "remote",
      "url": "https://venturefellowships.com/api/mcp",
      "enabled": true
    }
  }
}
```

### OpenClaw
Add to `~/.openclaw/openclaw.json`:
```json
{
  "mcp": {
    "servers": {
      "venturefellowships": {
        "url": "https://venturefellowships.com/api/mcp",
        "transport": "streamable-http"
      }
    }
  }
}
```

### VS Code (GitHub Copilot)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install%20VentureFellowships%20MCP-007ACC)](https://vscode.dev/redirect/mcp/install?name=venturefellowships&config=%7B%22name%22%3A%20%22venturefellowships%22%2C%20%22type%22%3A%20%22http%22%2C%20%22url%22%3A%20%22https%3A//venturefellowships.com/api/mcp%22%7D)

Or add to `.vscode/mcp.json`:
```json
{
  "servers": {
    "venturefellowships": {
      "type": "http",
      "url": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### Zed
Add to Zed `settings.json`:
```json
{
  "context_servers": {
    "venturefellowships": {
      "url": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### Antigravity
Add to `~/.gemini/config/mcp_config.json`:
```json
{
  "mcpServers": {
    "venturefellowships": {
      "url": "https://venturefellowships.com/api/mcp"
    }
  }
}
```

### Local Stdio Bridge (`npx`, Node >= 18)
```json
{
  "mcpServers": {
    "venturefellowships": {
      "command": "npx",
      "args": ["-y", "github:theguysaccount/venturefellowships-mcp"]
    }
  }
}
```


---

The optional local bridge accepts `VF_MCP_KEY` from your secret manager. It sends the key only to the official endpoint and only for `check_credits` and `review_fellowship_memo`. Keep keys out of configuration files and command arguments.

## Tools

| Tool | Purpose |
| --- | --- |
| `search_fellowships` | Search and filter 60 startup, non-dilutive grant, hard-tech science, and student VC fellowships by keyword, equity model, track, eligibility, or domain; returns UTM-tagged applicant deep-links. |
| `get_fellowship_rubric` | Get verified profile, funding terms, cadence, best-fit signals, disqualifiers, prep checklist, and program-specific deep-links for any fellowship slug (e.g. 'bessemer-fellows', 'contrary-fellowship', 'a16z-speedrun', 'thiel-fellowship'). |
| `compare_fellowships` | Compare two fellowships side by side across equity model, funding terms, cadence, prep priorities, dilution math URL, and program-specific applicant deep-links. |
| `match_fellowships_for_founder` | Rank and match 60 startup, research, non-dilutive grant, and VC fellowships to applicant stage, equity preference, and domain with program-specific deep-links. |
| `score_fellowship_memo` | Run five free English writing checks. Rule-based, no AI call, no saved draft or scorecard. Redact personal and confidential information first. |
| `get_pricing_and_checkout` | Get the $5 three-review MCP pass terms and human checkout page. Does not create a payment or spend credits. |
| `prepare_checkout` | Get the $5 three-review MCP pass terms and human checkout page. Does not create a payment or spend credits. |
| `check_credits` | Check remaining reviews with the client’s MCP bearer key. No credit spent. |
| `review_fellowship_memo` | Spend one credit on a completed AI review with three edits and interview questions. Requires applicant approval, Cloudflare Workers AI processing, a redacted draft and a bearer key in the Authorization header. Reuse requestId on retries. Save the reply immediately. |

## Machine Discovery Endpoints

| Standard | Live URL |
| --- | --- |
| Streamable HTTP MCP Endpoint | [`https://venturefellowships.com/api/mcp`](https://venturefellowships.com/api/mcp) |
| MCP Discovery Manifest | [`https://venturefellowships.com/.well-known/mcp.json`](https://venturefellowships.com/.well-known/mcp.json) |
| MCP Server Card | [`https://venturefellowships.com/.well-known/mcp/server-card.json`](https://venturefellowships.com/.well-known/mcp/server-card.json) |
| LLM Documentation | [`https://venturefellowships.com/llms.txt`](https://venturefellowships.com/llms.txt) |
| Glama Listing | [`https://glama.ai/mcp/servers/theguysaccount/venturefellowships-mcp`](https://glama.ai/mcp/servers/theguysaccount/venturefellowships-mcp) |
| MCPServers.org Listing | [`https://mcpservers.org/servers/theguysaccount/venturefellowships-mcp`](https://mcpservers.org/servers/theguysaccount/venturefellowships-mcp) |
| MCPMails Directory | [`https://mcpmails.com/directory/venturefellowships`](https://mcpmails.com/directory/venturefellowships) |

---

## Security, Privacy & License

- **Security:** See [SECURITY.md](./SECURITY.md) for responsible disclosure and architecture details.
- **Privacy:** [https://github.com/theguysaccount/venturefellowships-mcp/blob/main/SECURITY.md](https://github.com/theguysaccount/venturefellowships-mcp/blob/main/SECURITY.md)
- **Changelog:** See [CHANGELOG.md](./CHANGELOG.md)
- **License:** [MIT](./LICENSE)

---

## 2026 Student & Early-Career VC Fellowships (15 Verified Programs)

> **Direct Calendar Feed:** [Download all 15 Student-VC prep reminders (.ics)](https://venturefellowships.com/api/ics?track=student-vc-fellowships) · [Full Interactive Track Hub & 60s Scorer](https://venturefellowships.com/tracks/student-vc-fellowships)

| Program | Organization | Model | Published Capital / Terms | Prep & Calendar |
| :--- | :--- | :--- | :--- | :--- |
| [Kleiner Perkins Fellows](https://venturefellowships.com/fellowships/kleiner-perkins-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Kleiner Perkins | Paid Internship / Fellowship | Paid summer internship compensation provided by the host Kleiner Perkins portfolio startup, paired with zero-cost f... | [30s Fit](https://venturefellowships.com/readiness?program=kleiner-perkins-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Score 60s](https://venturefellowships.com/copilot?program=kleiner-perkins-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=kleiner-perkins-fellows) |
| [Bessemer Venture Partners Fellows](https://venturefellowships.com/fellowships/bessemer-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Bessemer Venture Partners | Paid Internship / Fellowship | Paid summer startup internship compensation from host portfolio companies plus curated BVP investor sessions, found... | [30s Fit](https://venturefellowships.com/readiness?program=bessemer-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Score 60s](https://venturefellowships.com/copilot?program=bessemer-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=bessemer-fellows) |
| [Dorm Room Fund](https://venturefellowships.com/fellowships/dorm-room-fund?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Dorm Room Fund (backed by First Round Capital) | Program / Community | Student partner fellowship provides real investment committee experience without upfront cost; student-founder inve... | [30s Fit](https://venturefellowships.com/readiness?program=dorm-room-fund&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Score 60s](https://venturefellowships.com/copilot?program=dorm-room-fund&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=dorm-room-fund) |
| [Rough Draft Ventures](https://venturefellowships.com/fellowships/rough-draft-ventures?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Rough Draft Ventures (backed by General Catalyst) | Program / Community | Student venture fellowship with mentorship from General Catalyst investors; capital deployed to student founders us... | [30s Fit](https://venturefellowships.com/readiness?program=rough-draft-ventures&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Score 60s](https://venturefellowships.com/copilot?program=rough-draft-ventures&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=rough-draft-ventures) |
| [Contrary Fellowship](https://venturefellowships.com/fellowships/contrary-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Contrary | Program / Community | Non-dilutive fellowship community offering mentorship, startup career opportunities, research exposure, and founder... | [30s Fit](https://venturefellowships.com/readiness?program=contrary-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [Score 60s](https://venturefellowships.com/copilot?program=contrary-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=contrary-fellowship) |
| [Pear VC Fellows](https://venturefellowships.com/fellowships/pear-vc-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Pear VC | Program / Community | Campus venture fellowship with direct partner mentorship, scouting experience, and access to Pear VC startup progra... | [Score 60s](https://venturefellowships.com/copilot?program=pear-vc-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=pear-vc-fellows) |
| [Accel Scholars](https://venturefellowships.com/fellowships/accel-scholars?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Accel | Program / Community | Non-dilutive mentorship, networking, and technical community programming hosted by Accel (separate from equity-base... | [Score 60s](https://venturefellowships.com/copilot?program=accel-scholars&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=accel-scholars) |
| [Lightspeed Venture Partners Fellowship](https://venturefellowships.com/fellowships/lightspeed-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Lightspeed Venture Partners | Non-Dilutive Grant | Historically structured as a non-dilutive summer grant/stipend plus workspace and partner mentorship (confirm live ... | [Score 60s](https://venturefellowships.com/copilot?program=lightspeed-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=lightspeed-fellowship) |
| [Greylock Techfair / Fellows](https://venturefellowships.com/fellowships/greylock-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Greylock Partners | Program / Community | Zero-cost selective technical talent community and recruiting showcase connecting engineers directly with paid inte... | [Score 60s](https://venturefellowships.com/copilot?program=greylock-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=greylock-fellows) |
| [Contrary Research Fellowship](https://venturefellowships.com/fellowships/contrary-research-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Contrary | Program / Community | Non-dilutive part-time research and editorial fellowship producing public private-company teardowns inside the Cont... | [Score 60s](https://venturefellowships.com/copilot?program=contrary-research-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=contrary-research-fellowship) |
| [.406 Ventures Student Fellows](https://venturefellowships.com/fellowships/406-ventures-student-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | .406 Ventures | Program / Community | Non-dilutive two-year student founder mentorship and operator community hosted by .406 Ventures (0% equity taken fo... | [Score 60s](https://venturefellowships.com/copilot?program=406-ventures-student-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=406-ventures-student-fellows) |
| [8VC Fellowship](https://venturefellowships.com/fellowships/8vc-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | 8VC | Paid Internship / Fellowship | Paid 3-month summer internship compensation via host 8VC portfolio startups plus housing support and exclusive 8VC ... | [Score 60s](https://venturefellowships.com/copilot?program=8vc-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=8vc-fellowship) |
| [Susa Venture Fellows](https://venturefellowships.com/fellowships/susa-ventures-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Susa Ventures | Program / Community | Non-dilutive 4-to-6 month VC mentorship and deal-sourcing cohort pairing fellows 1:1 with Susa Ventures partners an... | [Score 60s](https://venturefellowships.com/copilot?program=susa-ventures-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=susa-ventures-fellowship) |
| [Notable Capital NextGen AI Fellowship](https://venturefellowships.com/fellowships/notable-capital-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Notable Capital | Paid Internship / Fellowship | Tuition-free 8-week summer AI builder curriculum and Demo Day experience paired with portfolio company internship p... | [Score 60s](https://venturefellowships.com/copilot?program=notable-capital-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=notable-capital-fellowship) |
| [Interact Fellowship](https://venturefellowships.com/fellowships/interact-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Interact | Program / Community | Strictly 0% equity community fellowship funded by sponsors/foundation (retreats, mentorship, writing circles, and F... | [Score 60s](https://venturefellowships.com/copilot?program=interact-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=interact-fellowship) |

---

## Top Non-Dilutive 0%-Equity Grants (Sample of 21 Verified Grants)

| Program | Organization | Model | Published Capital / Terms | Prep & Calendar |
| :--- | :--- | :--- | :--- | :--- |
| [Thiel Fellowship](https://venturefellowships.com/fellowships/thiel-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Thiel Foundation | Non-Dilutive Grant | Two-year non-dilutive grant (expanded from $100,000 to $200,000 over two years in published 2024 program updates; v... | [Score 60s](https://venturefellowships.com/copilot?program=thiel-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=thiel-fellowship) |
| [Emergent Ventures (Mercatus Center)](https://venturefellowships.com/fellowships/emergent-ventures?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Mercatus Center at George Mason University | Non-Dilutive Grant | Non-dilutive grants and fellowships sized to the project (ranging from small microgrants to larger fellowship award... | [Score 60s](https://venturefellowships.com/copilot?program=emergent-ventures&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=emergent-ventures) |
| [Activate Fellowship](https://venturefellowships.com/fellowships/activate-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Activate Global | Non-Dilutive Grant | Two-year non-dilutive fellowship providing an annual living stipend, research support funding, lab ecosystem integr... | [Score 60s](https://venturefellowships.com/copilot?program=activate-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=activate-fellowship) |
| [O'Shaughnessy Fellowships](https://venturefellowships.com/fellowships/oshaughnessy-fellowships?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | O'Shaughnessy Ventures (OSV) | Non-Dilutive Grant | Published annual non-dilutive fellowships of $100,000 for one year plus smaller non-dilutive OSV Grants (historical... | [Score 60s](https://venturefellowships.com/copilot?program=oshaughnessy-fellowships&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=oshaughnessy-fellowships) |
| [1517 Fund Medici Project](https://venturefellowships.com/fellowships/1517-medici-project?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | 1517 Fund | Non-Dilutive Grant | Non-dilutive microgrants (published at $1,000) with zero equity taken, paired with community access to 1517 Fund me... | [Score 60s](https://venturefellowships.com/copilot?program=1517-medici-project&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=1517-medici-project) |
| [Soma Capital Fellowship](https://venturefellowships.com/fellowships/soma-capital-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Soma Capital | Non-Dilutive Grant | Non-dilutive grant program (Soma Scholars / Soma Fellowship cohorts have published non-dilutive grants up to $100,0... | [Score 60s](https://venturefellowships.com/copilot?program=soma-capital-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=soma-capital-fellowship) |
| [Lightspeed Venture Partners Fellowship](https://venturefellowships.com/fellowships/lightspeed-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Lightspeed Venture Partners | Non-Dilutive Grant | Historically structured as a non-dilutive summer grant/stipend plus workspace and partner mentorship (confirm live ... | [Score 60s](https://venturefellowships.com/copilot?program=lightspeed-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=lightspeed-fellowship) |
| [Schmidt Science Fellows](https://venturefellowships.com/fellowships/schmidt-science-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Schmidt Sciences (in partnership with Rhodes Trust) | Non-Dilutive Grant | Non-dilutive postdoctoral stipend (published at $110,000 per year for up to two years) plus global science leadersh... | [Score 60s](https://venturefellowships.com/copilot?program=schmidt-science-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=schmidt-science-fellows) |
| [Anthropic Fellows Program](https://venturefellowships.com/fellowships/anthropic-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Anthropic | Non-Dilutive Grant | 4-month full-time funded research fellowship providing weekly stipend, compute budget, shared research hub access, ... | [Score 60s](https://venturefellowships.com/copilot?program=anthropic-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=anthropic-fellows) |
| [Hertz Fellowship](https://venturefellowships.com/fellowships/hertz-fellowship?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Fannie and John Hertz Foundation | Non-Dilutive Grant | Non-dilutive PhD fellowship valued up to $250,000+: $38,000 nine-month stipend + full tuition equivalent for up to ... | [Score 60s](https://venturefellowships.com/copilot?program=hertz-fellowship&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=hertz-fellowship) |
| [NSF Graduate Research Fellowship (GRFP)](https://venturefellowships.com/fellowships/nsf-grfp?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | National Science Foundation (NSF) | Non-Dilutive Grant | Non-dilutive federal graduate fellowship providing a $37,000 annual stipend directly to the fellow plus a $16,000 C... | [Score 60s](https://venturefellowships.com/copilot?program=nsf-grfp&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=nsf-grfp) |
| [America's Seed Fund (NSF SBIR / STTR)](https://venturefellowships.com/fellowships/nsf-sbir?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | National Science Foundation (NSF) | Non-Dilutive Grant | Non-dilutive federal R&D grants starting up to $305,000 in Phase I (6–18 months) with potential Phase II awards exc... | [Score 60s](https://venturefellowships.com/copilot?program=nsf-sbir&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=nsf-sbir) |

---

## Flagship Pre-Seed & SAFE Accelerators

| Program | Organization | Model | Published Capital / Terms | Prep & Calendar |
| :--- | :--- | :--- | :--- | :--- |
| [Y Combinator](https://venturefellowships.com/fellowships/y-combinator?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Y Combinator | SAFE / Equity Investment | Published standard deal invests $500,000 across two SAFEs ($125,000 for 7% equity plus $375,000 on an uncapped SAFE... | [Score 60s](https://venturefellowships.com/copilot?program=y-combinator&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=y-combinator) |
| [South Park Commons Founder Fellowship](https://venturefellowships.com/fellowships/south-park-commons?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | South Park Commons | SAFE / Equity Investment | Published fellowship terms have featured $400,000 for 7% equity via SAFE plus a follow-on investment commitment in ... | [Score 60s](https://venturefellowships.com/copilot?program=south-park-commons&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=south-park-commons) |
| [Z Fellows](https://venturefellowships.com/fellowships/z-fellows?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Z Fellows | SAFE / Equity Investment | Published structure provides a $10,000 investment (historically structured as an early equity/SAFE check) alongside... | [Score 60s](https://venturefellowships.com/copilot?program=z-fellows&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=z-fellows) |
| [Entrepreneur First](https://venturefellowships.com/fellowships/entrepreneur-first?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Entrepreneur First (EF) | SAFE / Equity Investment | Provides living stipend/support during team formation and invests pre-seed equity/SAFE capital into teams passing I... | [Score 60s](https://venturefellowships.com/copilot?program=entrepreneur-first&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=entrepreneur-first) |
| [Antler Residency](https://venturefellowships.com/fellowships/antler-residency?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Antler | SAFE / Equity Investment | Cohort residency with regional stipend/support structures in select hubs; teams approved at Investment Committee re... | [Score 60s](https://venturefellowships.com/copilot?program=antler-residency&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=antler-residency) |
| [Sequoia Arc](https://venturefellowships.com/fellowships/sequoia-arc?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Sequoia Capital | SAFE / Equity Investment | Early-stage equity/SAFE investment combined with an in-person multi-week catalyst (published cohorts have featured ... | [Score 60s](https://venturefellowships.com/copilot?program=sequoia-arc&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=sequoia-arc) |
| [a16z Speedrun](https://venturefellowships.com/fellowships/a16z-speedrun?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Andreessen Horowitz (a16z) | SAFE / Equity Investment | Upfront early-stage equity/SAFE investment paired with a 12-week in-person accelerator program and partner credits ... | [Score 60s](https://venturefellowships.com/copilot?program=a16z-speedrun&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=a16z-speedrun) |
| [HF0 Residency](https://venturefellowships.com/fellowships/hf0-residency?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | HF0 | SAFE / Equity Investment | Published residency structure combines a 12-week San Francisco live-in environment, operational/compute support, an... | [Score 60s](https://venturefellowships.com/copilot?program=hf0-residency&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=hf0-residency) |
| [Pioneer](https://venturefellowships.com/fellowships/pioneer?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Pioneer | SAFE / Equity Investment | Remote startup tournament and accelerator offering mentorship, peer feedback, and pre-seed equity/SAFE investment f... | [Score 60s](https://venturefellowships.com/copilot?program=pioneer&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=pioneer) |
| [Persist Ventures / RSIO Venture Operator Fellowship](https://venturefellowships.com/fellowships/persist-rsio-venture-operator?utm_source=mcp&utm_medium=registry&utm_campaign=readme) | Persist Ventures & RSIO | SAFE / Equity Investment | Venture-studio operator and EIR partnership structured around equity and/or revenue ownership tied to operating and... | [Score 60s](https://venturefellowships.com/copilot?program=persist-rsio-venture-operator&utm_source=mcp&utm_medium=registry&utm_campaign=readme) · [.ics](https://venturefellowships.com/api/ics?slug=persist-rsio-venture-operator) |

---

## Live Interactive Web Tools & Campus Partner Program

- **Embeddable 2026 Deadlines Widget & Student-VC Club Pack:** [venturefellowships.com/embed](https://venturefellowships.com/embed?utm_source=mcp&utm_medium=registry&utm_campaign=readme) (Free iframe widget, Notion/Markdown roster, `.ics` campus feed, 30% treasury `?ref=` share & zero-login `$49` Club 5-Pack)
- **Student VC Memo Review Rubric & Live Scorer:** [venturefellowships.com/uses/student-vc-memo-review](https://venturefellowships.com/uses/student-vc-memo-review?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **ChatGPT Alternative for Fellowship Prep:** [venturefellowships.com/alternatives/chatgpt-fellowship-prep](https://venturefellowships.com/alternatives/chatgpt-fellowship-prep?utm_source=mcp&utm_medium=registry&utm_campaign=readme)

### Drop-in 2026 Deadlines Widget (Zero Cookies / Light & Dark)
```html
<iframe src="https://venturefellowships.com/widgets/deadlines-embed?track=top&limit=6&theme=light" title="2026 Startup & VC Fellowship Deadlines" width="100%" height="476" loading="lazy" style="border:1px solid #d6d3cb;border-radius:12px;max-width:680px;display:block;"></iframe>
```


- **30-Second Fellowship Readiness Scorer & Shareable Benchmark:** [venturefellowships.com/readiness](https://venturefellowships.com/readiness?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **2026 Cohort Benchmark Packet (60 Verified Cohorts · CSV/JSON/MD/Print):** [venturefellowships.com/benchmarks/2026-cohort-packet](https://venturefellowships.com/benchmarks/2026-cohort-packet?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **AI Committee Memo Scorer:** [venturefellowships.com/copilot](https://venturefellowships.com/copilot?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **AI Partner Mock Interview Simulator:** [venturefellowships.com/mock-interview](https://venturefellowships.com/mock-interview?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **SAFE / MFN vs. 0%-Equity Grant Dilution Calculator:** [venturefellowships.com/#vf-equity-comparator](https://venturefellowships.com/?utm_source=mcp&utm_medium=registry&utm_campaign=readme#vf-equity-comparator)
- **Campus VC Club & Creator Partners (30% Lifetime Share):** [venturefellowships.com/creators](https://venturefellowships.com/creators?utm_source=mcp&utm_medium=registry&utm_campaign=readme)
- **Agent Docs & Full Catalog:** [venturefellowships.com/llms.txt](https://venturefellowships.com/llms.txt)
