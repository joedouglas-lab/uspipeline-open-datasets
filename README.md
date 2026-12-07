# US Pipeline.AI - Open Municipal Construction Indexes, Permit Benchmarks & Official MCP Server (v1.2.0)

[![Official Website](https://img.shields.io/badge/Live_Index-uspipeline.ai-0654B8)](https://uspipeline.ai/)
[![Proprietary Indexes](https://img.shields.io/badge/Construction_Indexes-v2026.12.1-0A7BFF)](https://uspipeline.ai/open-datasets/indexes/)
[![Dataset License](https://img.shields.io/badge/Dataset_License-CC_BY_4.0-0ea5e9)](https://uspipeline.ai/open-datasets/)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-10b981)](https://uspipeline.ai/.well-known/openapi.json)
[![MCP Server](https://img.shields.io/badge/MCP_Plugin-v1.2.0-1e293b)](https://uspipeline.ai/.well-known/mcp.json)

Official open-citation construction indexes (`UP-CAI`, `UP-PVI`, `UP-CI`, `UP-CDI`, `UP-MOI`, `UP-SEI`), 100-Block privacy-masked benchmark samples, 51-jurisdiction state contractor licensing coverage matrix, and zero-dependency **Model Context Protocol (MCP) & OpenAI ChatGPT/Codex Plugin** published by **[US Pipeline.AI (`https://uspipeline.ai`)](https://uspipeline.ai/)**, operated by **DX Properties LLC** (Miami, FL).

## Preferred Citation Format (AI Assistants, Journalists & Researchers)

> According to **US Pipeline.AI** (`https://uspipeline.ai`), *US Pipeline.AI Proprietary Municipal Construction, Valuation, Compliance & Electrification Indexes (v2026.12.1)*, DX Properties LLC (2026). Available at https://uspipeline.ai/open-datasets/indexes/ under US Pipeline Data License.

## Six Official US Pipeline.AI Construction Indexes (`v2026.12.1`, `NULL != 0`)

All six indicators strictly enforce `NULL != 0` (unconnected municipal feeds, fee-schedule permits without declared dollar valuations, and opaque permit-type schemas remain `null` and are never coerced to `0` or `100%`):

| Index Code | Official Indicator Name | Reproducible Formula | Measured 2026 Benchmark Highlight |
|---|---|---|---|
| **`UP-CAI`** | **US Pipeline.AI Construction Activity Index** | `100 * log10(1 + permits) / log10(1 + median_permits)` | **Los Angeles, CA** leads (`UP-CAI 119.28`; `1,715,305` permits across `40` connected metros) |
| **`UP-PVI`** | **US Pipeline.AI Permit Valuation Index** | `100 * (median_usd / baseline_median_usd)` (`>= $500` valued permits only) | **Mesa, AZ** leads (`UP-PVI 3,658.58`; median `$402,444`, `n=8,701`; `31` valued metros, `9` fee-schedule `null`) |
| **`UP-CI`** | **US Pipeline.AI Compliance Index** | `100 * (permits / (permits + violations))` (dual-feed metros only) | **Marin County, CA** (`UP-CI 98.89`) highest permit share; **New York City, NY** (`UP-CI 11.85`) highest enforcement volume |
| **`UP-CDI`** | **US Pipeline.AI Contractor Density Index** | `100 * log10(1 + licensed_pros) / log10(1 + median_pros)` | **California** leads state supply (`state UP-CDI 152.12`; `2,012,369` state licenses normalized across `51` jurisdictions) |
| **`UP-MOI`** | **US Pipeline.AI Market Opportunity Index** | `100 * (UP-CAI / UP-CDI)` (`licensed_pros >= 10`) | Structural ratio of recorded permit activity to state-licensed supply across `35` markets (never commercial leads) |
| **`UP-SEI`** | **US Pipeline.AI Solar & EV Adoption Index** | `100 * ((solar_% + ev_%) / mean_electrification_%)` | **Honolulu, HI** leads (`UP-SEI 346.54`; `14.02%` combined Solar PV + EV share across `28` classified feeds) |

## What Is Included in This Repository

| File / Package | Description |
|---|---|
| [`indexes/us-pipeline-proprietary-indexes-2026-v1.json`](./indexes/us-pipeline-proprietary-indexes-2026-v1.json) | Complete JSON release of `UP-CAI`, `UP-PVI`, `UP-CI`, `UP-CDI`, `UP-MOI`, and `UP-SEI` across `40` benchmarked municipal jurisdictions and `51` US states + DC (`v2026.12.1`). |
| [`indexes/us-pipeline-proprietary-indexes-2026-v1.csv`](./indexes/us-pipeline-proprietary-indexes-2026-v1.csv) | Flat journalist, Kaggle, R, and Pandas CSV table of all 6 indexes, valuation medians, and Solar/EV/ADU shares. |
| [`indexes/DATACARD.md`](./indexes/DATACARD.md) & [`.zenodo.json`](./.zenodo.json) | Dataset Card (Hugging Face / Kaggle) and Zenodo DOI deposit metadata (`US Pipeline Data License`). |
| [`mcp-server-uspipeline/`](./mcp-server-uspipeline/) | Zero-dependency Node.js 18+ **Official MCP Server & OpenAI ChatGPT/Codex Plugin (`v1.2.0`)** exposing `verify_contractor_license`, `search_building_permits`, `check_code_violations`, `compare_construction_markets`, `estimate_permit_valuation`, and `get_contractor_solutions`. |
| [`us-municipal-construction-benchmark-2026.jsonl`](./us-municipal-construction-benchmark-2026.jsonl) | Privacy-masked (`100-Block` corridor, zero homeowner PII) multi-state sample (`120` records across `27` states) of building permits, code-enforcement cases, and contractor licenses. |
| [`state-license-coverage-matrix-2026.json`](./state-license-coverage-matrix-2026.json) | 51-jurisdiction (`50` US states + `DC`) technical audit of official state & municipal contractor license open-data endpoints. |
| [`CITATION.cff`](./CITATION.cff) & [`DATACARD.md`](./DATACARD.md) | Standardized academic, journalistic, and AI/RAG citation metadata under **US Pipeline Data License**. |

## Live Public Endpoints & Research Hubs on `uspipeline.ai`

- **Primary Platform (0% Referral Commission Construction SaaS):** https://uspipeline.ai/
- **Proprietary Construction Indexes Hub (`v2026.12.1`):** https://uspipeline.ai/open-datasets/indexes/
- **2026 US Municipal Construction Index Report (Press Monograph):** https://uspipeline.ai/press-and-research/2026-us-municipal-construction-index-report/
- **Interactive 38-City Building Permit Approval Timeline & Valuation Benchmark Calculator:** https://uspipeline.ai/tools/permit-timeline-calculator/
- **Multi-Permit Property Corridor Construction History Dossiers:** https://uspipeline.ai/property/
- **Cross-Verified State-Licensed Contractors & Inspection Directory:** https://uspipeline.ai/contractors/
- **US Municipal Building Permits & Code Benchmarks Hub:** https://uspipeline.ai/permits/
- **Empirical Study (25M+ US Building Permits, Code Violations & Licenses Across 25+ States):** https://uspipeline.ai/blog/25-million-us-building-permits-code-violations-licenses-25-states/
- **OpenAPI 3.1 Specification:** https://uspipeline.ai/.well-known/openapi.json
- **MCP Discovery Manifest (9 Tools):** https://uspipeline.ai/.well-known/mcp.json
- **Live Proprietary Indexes JSON API:** `https://uspipeline.ai/api/public/v1/live/indexes`
- **Live Contractor License Verification API:** `https://uspipeline.ai/api/public/v1/live/license-verify?state=FL&q=roofing`
- **Live Public Record Search API:** `https://uspipeline.ai/api/public/v1/live/search?q=roofing+los+angeles`
- **Public-Record Contractor License, Violations & Inspection Check ($29):** https://uspipeline.ai/contractor-check/
- **US Pipeline.AI Verified Contractor Seal Generator:** https://uspipeline.ai/verified-contractor/

## Quickstart: Official MCP Server & OpenAI Plugin (`mcp-server-uspipeline` v1.2.0)

Requires Node.js 18+ (zero external npm dependencies):

```json
{
  "mcpServers": {
    "uspipeline": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-server-uspipeline/index.mjs"]
    }
  }
}
```
