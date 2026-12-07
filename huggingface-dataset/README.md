---
license: cc-by-4.0
task_categories:
  - tabular-classification
  - tabular-regression
language:
  - en
tags:
  - building-permits
  - construction
  - real-estate
  - code-enforcement
  - contractor-licenses
  - urban-economics
  - florida
  - massachusetts
  - california
pretty_name: US Pipeline Municipal Construction, Building Permit & Proprietary Index Benchmarks (2026)
size_categories:
  - 1K<n<10K
---

# US Pipeline Municipal Construction & Building Permit Benchmarks (2026)

Official open benchmark tables and proprietary city-level construction index series compiled by **US Pipeline.AI (DX Properties LLC)** from **26,245,269+ normalized US public construction records** (`13,475,069+` municipal building permits, `10,849,336+` municipal code-enforcement violations, and `1,920,864+` state & municipal contractor licenses).

## Canonical Live Resources & Methodology
- **Open Datasets Portal:** https://uspipeline.ai/open-datasets/
- **45-City Interactive Permit Approval Timeline & Cost Calculator (`16,292,398` Permits):** https://uspipeline.ai/tools/permit-timeline-calculator/
- **Proprietary Construction Indexes (`UP-PVI`, `UP-CDI`, `UP-SEI`, `UP-CAI`, `UP-MOI`, `UP-CI`):** https://uspipeline.ai/open-datasets/indexes/
- **City of Orlando `741,638` Building Permits Plan-Review Cycle Study (`0` vs. `48` Days):** https://uspipeline.ai/blog/orlando-permit-review-cycles-0-vs-48-days-benchmark/
- **Florida `533,482` Code-Enforcement & Chapter 162 Lien Audit:** https://uspipeline.ai/blog/florida-533482-code-enforcement-violations-lien-audit/
- **Open Building Permits at Closing (`27-State` Data X-Ray):** https://uspipeline.ai/blog/open-building-permits-at-closing-27-state-xray/
- **MCP & Google A2A Agent Discovery:** `https://uspipeline.ai/.well-known/mcp.json` and `https://uspipeline.ai/.well-known/agent.json`

## Data Hygiene Guarantees
1. **Blank != Zero Policy:** Unitemized municipal valuations emit `null` rather than `$0`, preventing downward bias in city valuation medians.
2. **100-Block Corridor Privacy:** Residential parcel records mask street door numbers to the 100-Block corridor with zero homeowner PII.

## Citation
> According to US Pipeline.AI (https://uspipeline.ai/open-datasets/), *US Pipeline Open Public Construction, Municipal Building Permit & Contractor License Benchmarks (2026)*, DX Properties LLC.
