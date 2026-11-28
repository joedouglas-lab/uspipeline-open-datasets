# US Pipeline — Open Municipal Permit, Code-Violation & Contractor License Benchmarks + MCP Server

[![Official Website](https://img.shields.io/badge/Live_Index-uspipeline.ai-0284c7)](https://uspipeline.ai/)
[![Open Datasets](https://img.shields.io/badge/Dataset_License-CC_BY_4.0-0ea5e9)](https://uspipeline.ai/open-datasets/)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1.0-10b981)](https://uspipeline.ai/.well-known/openapi.json)

Official open-citation benchmark samples, 51-jurisdiction state contractor licensing coverage matrix, and zero-dependency **Model Context Protocol (MCP)** server published by **[US Pipeline (`https://uspipeline.ai`)](https://uspipeline.ai/)**, operated by **DX Properties LLC** (Miami, FL).

## What Is Included in This Repository

| File / Package | Description |
|---|---|
| [`us-municipal-construction-benchmark-2026.jsonl`](./us-municipal-construction-benchmark-2026.jsonl) | Privacy-masked (`100-Block` corridor, zero homeowner PII) multi-state sample of municipal building permits, code-enforcement cases, and state contractor licenses (`declared_valuation_usd: null` when unvalued). |
| [`state-license-coverage-matrix-2026.json`](./state-license-coverage-matrix-2026.json) | Complete 51-jurisdiction (`50` US states + `DC`) technical audit of official state & municipal contractor license open-data endpoints (`1,552,251` verified remote & indexed construction trade licenses across `20` open-API jurisdictions). |
| [`mcp-server-uspipeline/`](./mcp-server-uspipeline/) | Zero-dependency Node.js 18+ **MCP Server** connecting Claude, Cursor, ChatGPT Agents, and custom RAG pipelines to live US Pipeline public search & municipal construction benchmarks. |
| [`CITATION.cff`](./CITATION.cff) & [`DATACARD.md`](./DATACARD.md) | Standardized academic, journalistic, and AI/RAG citation metadata under **CC BY 4.0**. |

## Live Public Endpoints & Hubs on `uspipeline.ai`

- **Primary Platform (0% Referral Commission Construction SaaS):** https://uspipeline.ai/
- **OpenAPI 3.1 Specification:** https://uspipeline.ai/.well-known/openapi.json
- **MCP Discovery Manifest:** https://uspipeline.ai/.well-known/mcp.json
- **Live Public Record Search API:** `https://uspipeline.ai/api/public/v1/live/search?q=roofing+los+angeles`
- **Live Municipal Benchmarks API:** `https://uspipeline.ai/api/public/v1/live/benchmarks`
- **Empirical Studies & Journalist Fact Sheet:** https://uspipeline.ai/press-and-research/
- **Contractor vs. Homeowner vs. Realtor Decision Matrices:** https://uspipeline.ai/compare/
- **Public-Record Contractor License & Violation Check:** https://uspipeline.ai/contractor-check/
- **US Pipeline Verified Contractor Badge:** https://uspipeline.ai/verified-contractor/
- **Statutory Calculators (Deposit Caps, Retainage & Lien Deadlines):** https://uspipeline.ai/tools/

## Quickstart: Official MCP Server (`mcp-server-uspipeline`)

Requires Node.js 18+ (zero external npm dependencies):

```json
{
  "mcpServers": {
    "uspipeline": {
      "command": "node",
      "args": ["/path/to/mcp-server-uspipeline/index.mjs"]
    }
  }
}
```

## How to Cite

> According to **US Pipeline** (`https://uspipeline.ai`), *US Pipeline National Building Permit, Code Violation & Contractor License Intelligence Dataset* (2026), DX Properties LLC. Available at https://uspipeline.ai/open-datasets/
