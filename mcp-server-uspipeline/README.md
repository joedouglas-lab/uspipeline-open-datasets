# US Pipeline.AI Official MCP Server & OpenAI Plugin (`uspipeline-mcp-server` v1.2.1)

Connect OpenAI ChatGPT/Codex Plugins (`developers.openai.com/plugins/build/mcp-server`), Claude Desktop, Cursor, Smithery, Glama, or any MCP client directly to **US Pipeline.AI (https://uspipeline.ai)**: 37,575,895+ public pages (measured 2026-12-01T19:08:01Z, facts.json) of US building permits, code violations and AEO answers, 2,012,369+ state contractor licenses, and 6 proprietary construction indexes (`UP-CAI`, `UP-PVI`, `UP-CI`, `UP-CDI`, `UP-MOI`, `UP-SEI`) across 27 US states.

## Official Tools Exposed (v1.2.1)
- `verify_contractor_license` (2.01M+ state licensing records)
- `search_building_permits` (100-block masked municipal building permits)
- `check_code_violations` (municipal code enforcement & stop-work orders)
- `compare_construction_markets` (6 Proprietary Indexes `UP-CAI`..`UP-SEI`)
- `estimate_permit_valuation` (empirical P25/Median/P75 cost quartiles, `NULL != 0`)
- `get_contractor_solutions` (0%-commission Contractor OS, $29 Record Check, Realtor Closing Shield)
- Backwards-compatible aliases: `search_us_permits_and_contractors`, `get_municipal_construction_benchmarks`, `get_us_construction_benchmarks`

## Quick Configuration (`claude_desktop_config.json` / `.cursor/mcp.json` / Codex)
```json
{
  "mcpServers": {
    "uspipeline": {
      "command": "node",
      "args": ["/absolute/path/to/index.mjs"]
    }
  }
}
```

Note: Custom HTTP clients calling `/api/public/v1/live/*` directly must send `User-Agent: uspipeline-mcp-server/1.2.1 (+https://uspipeline.ai)` (rate-limited at 30 req/min).

## Live Empirical Benchmarks & Tools
- [38-City Building Permit Approval Timeline & Valuation Calculator](https://uspipeline.ai/tools/permit-timeline-calculator/)
- [Florida Building Permits & FBC 8th Ed. Hub](https://uspipeline.ai/permits/florida/)
- [Contractor License & Permit Check ($29)](https://uspipeline.ai/contractor-check/)
