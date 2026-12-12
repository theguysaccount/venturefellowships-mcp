---
name: venturefellowships
description: >-
  Zero-auth Streamable HTTP MCP server for VentureFellowships: search and compare 60 verified startup fellowships, 0%-equity non-dilutive grants, and student VC programs, match programs to a founder profile, and score draft memos against committee rubrics.
license: MIT
compatibility: Streamable HTTP MCP client (https://venturefellowships.com/api/mcp)
metadata:
  author: VentureFellowships
  version: "1.1.0"
  homepage: https://venturefellowships.com/mcp
  repository: https://github.com/theguysaccount/venturefellowships-mcp
---

# VentureFellowships MCP Server (`venturefellowships-mcp` v1.1.0)

Use this skill whenever the user needs capabilities provided by **VentureFellowships** via its live Streamable HTTP Model Context Protocol (MCP) server.

## 1. Connect the Remote MCP Server

- **Streamable HTTP Endpoint:** `https://venturefellowships.com/api/mcp`
- **Website / Docs:** https://venturefellowships.com/mcp
- **Official MCP Registry ID:** `io.github.theguysaccount/venturefellowships`

Authentication: **Zero-auth** (no API key or account required).

```bash
claude mcp add --transport http venturefellowships https://venturefellowships.com/api/mcp
```

## 2. Live MCP Tools (5 Verified Tools)

| Tool | Parameters (`*` required) | Description |
| --- | --- | --- |
| `search_fellowships` | `query`, `equityModel`, `track`, `eligibility`, `limit` | Search and filter the 60 verified startup, non-dilutive grant, hard-tech science, and student VC fellowships on venturefellowships.com by keyword, equity model, track… |
| `get_fellowship_rubric` | `slug`* | Retrieve the full verified profile, funding terms, cadence, best-fit signals, disqualifiers, and preparation rubric for any fellowship slug (e.g. 'bessemer-fellows'… |
| `compare_fellowships` | `slugA`*, `slugB`* | Compare two verified fellowships side by side across equity model, funding terms, location/cadence, eligibility focus, and committee prep priorities. |
| `match_fellowships_for_founder` | `stage`, `preferZeroEquity`, `domain`, `limit` | Rank and match all 60 verified startup, research, non-dilutive grant, and VC fellowships to a specific applicant stage, equity preference, geography, and domain. |
| `score_fellowship_memo` | `programSlug`, `memo`*, `applicantStage`, `lang` | Evaluate an applicant's draft fellowship memo or 3-line pitch against a verified fellowship committee rubric (returns 5-axis score, top 2 rejection triggers, 1 free rewrite, and… |

## 3. Recommended Workflows

1. Match non-dilutive 0%-equity startup fellowships for a technical founder building AI infrastructure.
2. Compare Thiel Fellowship and O'Shaughnessy Fellowships side by side on terms and rubric.
3. Score my draft fellowship memo against the Bessemer Fellows committee rubric.

## 4. Guardrails

- Call the live MCP tools directly rather than guessing or fabricating responses.
- Verify required parameters against the live tool schema before invoking state-changing tools.
- For full endpoint details and privacy/security terms, consult https://venturefellowships.com/mcp and https://github.com/theguysaccount/venturefellowships-mcp/blob/main/SECURITY.md.
