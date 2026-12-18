# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in VentureFellowships (`https://venturefellowships.com/api/mcp`) or this repository's plugin/skill manifests, please report it responsibly instead of opening a public issue:

- **Email:** [hello@venturefellowships.com](mailto:hello@venturefellowships.com) (subject line: `[SECURITY] venturefellowships-mcp`)
- **GitHub Security Advisories:** Use the private vulnerability reporting flow in this repository's Security tab (`https://github.com/theguysaccount/venturefellowships-mcp/security/advisories`).

Please include reproduction steps, affected endpoint or file path, and potential impact. We acknowledge reports within 48 hours and coordinate disclosure once a fix is verified.

## Credentials and draft handling

Search 60 programs with `search_fellowships` and compare two with `compare_fellowships`. Remove names, contact details and secrets before sending drafts. `score_fellowship_memo` uses free server-side rules to check five English writing signals. It doesn’t predict admission or publish scorecards.

Buy three AI reviews for $5 at [venturefellowships.com/mcp](https://venturefellowships.com/mcp#pass). MCP credits never expire and are separate from web credits. Recover your key there in the same browser for 30 days after payment. It still works afterward. Set your MCP client’s `Authorization` header to `Bearer <key>`. Keep the key out of chat.

With the applicant’s permission, call `review_fellowship_memo` with the redacted draft, `programSlug`, `useCredit=true` and a fresh `requestId`. Reuse that ID on retries to avoid a second charge. Cloudflare Workers AI processes the draft. Each completed review costs one credit even if you disconnect. Check your balance with `check_credits`.

Save the reply immediately. VentureFellowships MCP stores neither drafts nor replies. Retrying a completed review won’t retrieve or regenerate it.

The optional local bridge accepts `VF_MCP_KEY` from your secret manager. It sends the key only to the official endpoint and only for `check_credits` and `review_fellowship_memo`. Keep keys out of configuration files and command arguments.
