# Changelog

All notable changes to `theguysaccount/venturefellowships-mcp` are documented in this file.

## [1.2.0] - 2026-12-18

- Free draft checks now use English writing rules and return no share card.
- Added optional paid AI reviews, pricing, a human checkout link and a credit balance tool.
- Restricted paid bridge requests to the official endpoint and disabled HTTP redirects.

## [1.1.0] - 2026-12-12

### Added
- Official MCP Registry `server.json` (`2025-12-11` schema) with `io.github.theguysaccount/venturefellowships`, `<=100`-char description, PNG/SVG icons, and Streamable HTTP remote `https://venturefellowships.com/api/mcp`.
- Multi-client plugin manifests for Claude Code (`.claude-plugin/`), Cursor (`.cursor-plugin/`), OpenAI Codex (`.codex-plugin/`), and Open Agent Plugins 1.0.0 (`plugin.json`, `mcp.json`, `.mcp.json`).
- `glama.json` ownership manifest, `skills/venturefellowships/SKILL.md` documenting all 5 live verified tools, `assets/icon.png` + `assets/icon.svg`, and `SECURITY.md`.
- GitHub Actions CI (`validate.yml`) and Official MCP Registry OIDC publishing workflow (`publish-mcp-registry.yml`).
