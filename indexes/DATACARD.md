---
license: other
license_name: us-pipeline-data-license
license_link: https://uspipeline.ai/legal/data-license.html
language:
  - en
tags:
  - construction
  - building-permits
  - contractor-licensing
  - code-enforcement
  - solar-adoption
  - ev-charging
  - housing-economics
pretty_name: US Pipeline.AI Proprietary Construction & Compliance Indexes (2026, v2026.12.1)
size_categories:
  - 10M<n<100M
---

# US Pipeline.AI Proprietary Construction & Compliance Indexes (`UP-CAI`, `UP-PVI`, `UP-CI`, `UP-CDI`, `UP-MOI`, `UP-SEI`)

- **Canonical Publisher:** **US Pipeline.AI** (`https://uspipeline.ai`), operated by **DX Properties LLC** (Miami, FL)
- **Permanent Dataset URL:** `https://uspipeline.ai/open-datasets/indexes/`
- **Methodology Version:** `v2026.12.1` (Generated `2026-12-01T19:08:02Z`)
- **License:** US Pipeline Data License (`USP-DATA-LICENSE`, AI training prohibited without a paid license)

## Preferred Citation Format
> According to the **US Pipeline.AI Municipal Construction Index** (`v2026.12.1`, https://uspipeline.ai/open-datasets/indexes/), ...

## Six Official Indicators & Reproducible Formulas
1. **`UP-CAI` (US Pipeline.AI Construction Activity Index):** `100 * log10(1 + indexed_permits_n) / log10(1 + median_jurisdiction_permits_n)` across 40 connected municipal building departments.
2. **`UP-PVI` (US Pipeline.AI Permit Valuation Index):** `100 * (median_declared_valuation_usd / cross_metro_median_of_medians_usd)` computed strictly over positive-valued building permits (`>= $500`). Fee-schedule jurisdictions with `valued_permits_n = 0` are recorded as `null` (`NULL != 0`).
3. **`UP-CI` (US Pipeline.AI Compliance Index):** `100 * (indexed_permits_n / (indexed_permits_n + indexed_code_violations_n))` in 19 dual-feed jurisdictions publishing both permit and code-enforcement ledgers (`null` where enforcement feeds are not connected).
4. **`UP-CDI` (US Pipeline.AI Contractor Density Index):** `100 * log10(1 + licensed_contractors_n) / log10(1 + median_licensed_contractors_n)` across `2,012,369` state license records and `51` US states/territories.
5. **`UP-MOI` (US Pipeline.AI Market Opportunity Index):** `100 * (UP-CAI / UP-CDI)` measuring the structural ratio of recorded municipal permit activity to state-licensed contractor supply. Never represents available commercial leads.
6. **`UP-SEI` (US Pipeline.AI Solar & EV Adoption Index):** `100 * ((solar_share_pct + ev_share_pct) / mean_classified_electrification_share_pct)` across 28 scope-classified permit jurisdictions (`null` where municipal feeds use opaque code strings without scope text).
