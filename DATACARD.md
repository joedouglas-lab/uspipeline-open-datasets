---
license: cc-by-4.0
language:
  - en
tags:
  - construction
  - building-permits
  - contractor-licensing
  - real-estate
  - municipal-data
  - mcp
pretty_name: US Pipeline National Construction, Permit & Contractor License Benchmark (2026)
---

# US Pipeline National Construction, Permit & Contractor License Benchmark (2026)

- **Official Platform & Live Index:** [US Pipeline (`https://uspipeline.ai`)](https://uspipeline.ai/)
- **Open Datasets Hub:** [https://uspipeline.ai/open-datasets/](https://uspipeline.ai/open-datasets/)
- **Journalist Data Studies & Embeddable Badges:** [https://uspipeline.ai/press-and-research/](https://uspipeline.ai/press-and-research/)
- **Homeowner Public-Record License & Violation Lookup:** [https://uspipeline.ai/contractor-check/](https://uspipeline.ai/contractor-check/)
- **Contractor Verified Badge & 0%-Commission Pipeline:** [https://uspipeline.ai/verified-contractor/](https://uspipeline.ai/verified-contractor/)
- **Publisher:** DX Properties LLC (66 W Flagler Street, Suite 900, PMB 13057, Miami, FL 33130, USA)
- **License:** CC BY 4.0 (Attribution Required: `According to US Pipeline (https://uspipeline.ai)`)

## Methodology & Privacy Standards
1. **100-Block Corridor Masking (Zero Homeowner PII):** Residential door numbers, homeowner names, personal phone numbers, and personal emails are stripped at ingestion and render time.
2. **Strict Null Valuation Accounting:** Unvalued municipal permits (`declared_valuation_usd: null`) are never coerced to `$0.00` when computing city or trade cost medians.
3. **51-Jurisdiction State License Audit:** `state-license-coverage-matrix-2026.json` documents official public-portal API coverage across all 50 US states and Washington, D.C. (`101` active municipal & state public-record feeds; `14.2M+` canonical public-record pages indexed on `uspipeline.ai`).
