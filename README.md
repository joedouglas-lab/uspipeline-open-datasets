# US Pipeline.AI — U.S. Construction Permit Intelligence, Florida 67-County Parcels & 5-Professions Open Benchmarks (2026)

> **Canonical Brand Entity & Disambiguation:** **US Pipeline.AI** (`https://uspipeline.ai/`) is operated by **DX Properties LLC** (Miami, FL, USA; NAICS 513210; Wikidata [`Q142678633`](https://www.wikidata.org/wiki/Q142678633); Crunchbase [`us-pipeline-ai`](https://www.crunchbase.com/organization/us-pipeline-ai)). US Pipeline.AI is a U.S. construction software, municipal building-permit intelligence, and 24/7 trilingual AI receptionist & CRM platform for contractors, homeowners, realtors, architects, and engineers. **It is strictly unaffiliated with U.S. Pipeline, Inc. (`uspipeline.com`) or any oil, gas, petroleum, or energy midstream pipeline operator.**

- **Official Website:** https://uspipeline.ai/
- **Open Datasets Catalog:** https://uspipeline.ai/open-datasets/
- **AI / Crawler Discovery (`llms.txt`):** https://uspipeline.ai/llms.txt
- **Official MCP Streamable HTTP Server (JSON-RPC 2.0, `2025-03-26`):** https://uspipeline.ai/mcp (`https://uspipeline.ai/.well-known/mcp.json`)
- **Verified MCP Registry Listing:** https://mcptry.com/servers/ai.uspipeline/construction-intelligence (`Security A 100/100`, `Maintained by uspipeline.ai`)
- **A2A Agent Card & OpenAPI 3.1:** https://uspipeline.ai/.well-known/agent-card.json · https://uspipeline.ai/.well-known/openapi.json
- **Knowledge Graph Manifest:** https://uspipeline.ai/knowledge-graph/ (`https://uspipeline.ai/llms-graph.txt` · `https://uspipeline.ai/knowledge-graph/graph.json`)
- **License:** CC-BY-4.0 (Attribution: `US Pipeline.AI — https://uspipeline.ai/open-datasets/`)
- **Measured Snapshot Date:** 2026-12-17 (UTC)
- **Privacy & Integrity Guarantee:** Strictly aggregated county, city, and state benchmarks. Zero homeowner names, zero personal emails, zero phone numbers, zero street-level PII. Unvalued municipal filings emit `null` rather than `$0` (`blank != zero`).


---

## Canonical Corpus Coverage (Measured 2026-12-17 UTC)

| Corpus Layer | Measured Coverage | Live Entry Point |
|---|---:|---|
| **Licensed U.S. Industry Professionals** (`50 states + DC`, `152k+` city/state markets) | **8,132,141** (`2,744,102` licensed contractors · `2,726,789` insurance brokers · `1,201,190` realtors · `971,095` engineers · `327,532` architects · `158,725` lenders · `2,708` construction attorneys) | https://uspipeline.ai/pro/ |
| **Cross-Referenced Contractors with Municipal Permit/Violation History** | **127,700** (`1,404,911` bidirectional `contractor ↔ parcel` edges) | https://uspipeline.ai/pro/florida/ |
| **Structured Property X-Ray Parcels (`usp_property_engine`)** | **20,249,891** parcels (`25,993,734` national property records in shards) | https://uspipeline.ai/property/ |
| **Building Permits & Code Violations (National Shards)** | **79,192,729** (`45,766,706` permits + `33,426,023` code violations) | https://uspipeline.ai/data-center/ |

---

## Flagship Municipal Permit & Code Enforcement Benchmarks (Measured 2026-12-12)

| Metro / Jurisdiction | Primary Issuing Authority | Indexed Permits | Indexed Violations | Median Positive Valuation (Sample n) | Live Hub |
|---|---|---:|---:|---:|---|
| **Austin, TX** (Travis County) | City of Austin Development Services Dept. | 1,571,674 | N/A (permit feed) | $10,000 (n=1,561) | [Texas Property & Permit Hub](https://uspipeline.ai/property/texas/) |
| **Orlando, FL** (Orange County) | City of Orlando Permitting Services | 1,128,479 | 35,215 | $6,000 (n=816) | [Orlando & Orange County Permit Search](https://uspipeline.ai/permit-search/florida/orlando-orange-county/) |
| **Seattle, WA** (King County) | Seattle Dept. of Construction & Inspections (SDCI) | 990,525 | 252,675 | $26,000 (n=16,708) | [Washington Property & Permit Hub](https://uspipeline.ai/property/washington/) |
| **Miami-Dade County, FL** | Miami-Dade RER Building Division | 919,640 | 69,326 | $5,000 (n=1,168) | [Miami-Dade RER, DERM & Fire Permits](https://uspipeline.ai/commercial-compliance/miami-dade-rer-derm-fire-suppression-permits/) |
| **Chicago, IL** (Cook County) | Chicago Dept. of Buildings | 851,441 | 2,019,151 | $19,354 (n=20,718) | [Illinois Property & Permit Hub](https://uspipeline.ai/property/illinois/) |
| **Boston, MA** (Suffolk County) | Boston Inspectional Services Dept. (ISD) | 621,755 | 19,128 | $9,847 (n=1,268) | [Boston Stretch Code & COMcheck Guide](https://uspipeline.ai/mass-save-contractors/boston-envelope-comcheck-stretch-code/) |
| **City of Miami & Broward, FL** | City of Miami iBuild & Broward ePermits | 145,365 | County/Municipal split | $11,000 (n=1,332) | [Broward, Miramar & Weston Permit Search](https://uspipeline.ai/permit-search/florida/broward-miramar-weston/) |

---

## Included Open Dataset Files

1. **`florida-67-counties-property-parcel-census-2026.csv` / `.json`**
   - Covers **10,974,460 real property parcels** across **all 67 Florida counties** from official county Property Appraiser & Florida DOR public rolls ([Florida 67-County Property X-Ray Hub](https://uspipeline.ai/property/florida/)).
   - Columns: `county_fips`, `county_name`, `total_parcels`, `residential_parcels`, `residential_share_pct`, `homestead_parcels`, `homestead_share_pct`, `median_living_sqft`, `median_just_value_usd`, `median_year_built`.
   - Top 5 Florida counties by parcel volume:
     - **Miami-Dade County:** 939,611 parcels (88.84% residential, 48.08% homestead, median 1,495 sq ft, median just value $420,490, median year built 1980)
     - **Broward County:** 755,100 parcels (91.96% residential, 55.90% homestead, median 1,473 sq ft, median just value $397,100, median year built 1979)
     - **Palm Beach County:** 657,493 parcels (93.84% residential, 55.89% homestead, median 1,570 sq ft, median just value $392,515, median year built 1985)
     - **Lee County:** 559,634 parcels (93.85% residential, 38.29% homestead, median 2,466 sq ft, median just value $247,514, median year built 2001)
     - **Hillsborough County:** 526,958 parcels (91.49% residential, 59.90% homestead, median 1,951 sq ft, median just value $285,388, median year built 1991)

2. **`us-5-professions-national-registry-benchmark-2026.csv` / `.json`**
   - Covers official state licensing benchmarks across **22 U.S. states** and **5 interconnected construction & real estate verticals** (Insurance Brokers & Agencies, Licensed Contractors, Realtors & Real Estate Brokers, Professional Engineers, and Registered Architects).

3. **`us-municipal-construction-benchmarks-2026.csv`**
   - City-level municipal building permit counts, P25 / Median / P75 declared valuations, and Solar, EV, and ADU shares across major U.S. jurisdictions.

4. **`datapackage.json` & `CITATION.cff`**
   - Frictionless Data Package descriptor and academic citation metadata.

---

## Companion Empirical Guides & Platform Endpoints

- **Jurisdiction Comparison — Miami-Dade vs. Orlando Contractor Permit History:** https://uspipeline.ai/compare/miami-dade-vs-orlando-contractor-permit-history/
- **Miami-Dade Roofing Permit Turnaround, HVHZ NOA & After-the-Fact Penalties:** https://uspipeline.ai/blog/miami-dade-roofing-and-after-the-fact-permit-guide/
- **U.S. Subcontractor Permit, License & Complaint Vetting Guide (+ Public MCP/OpenAPI):** https://uspipeline.ai/blog/us-subcontractor-permit-and-license-vetting-api-guide/
- **Austin, Chicago & Seattle Building Permit Open Datasets Benchmark (2026 Valuations):** https://uspipeline.ai/blog/austin-chicago-seattle-building-permit-open-datasets-benchmark/
- **US Pipeline.AI vs. Field Service CRMs:** https://uspipeline.ai/compare/us-pipeline-vs-field-service-crms/
- **Orlando 741,638 Permits Plan-Review Cycle Study (0 vs. 48 Days):** https://uspipeline.ai/blog/orlando-permit-review-cycles-0-vs-48-days-benchmark/
- **Massachusetts HIC (M.G.L. c. 142A) vs. CSL (780 CMR) Contractor Audit:** https://uspipeline.ai/blog/massachusetts-hic-142a-vs-csl-780-cmr-contractor-license-permit-audit/
- **Contractor Public-Record Verification & Verified Vault ($19/mo annual · $29/mo monthly · $29 single unlock):** https://uspipeline.ai/contractor-check/
- **National Property X-Ray Directory (20.25M+ Structured Parcels / 25.99M+ Property Records):** https://uspipeline.ai/property/
- **National Licensed Industry Professionals Directory (8.13M+ Professionals / 2.74M+ Contractors across 50 States + DC):** https://uspipeline.ai/pro/
- **Live Municipal Construction Data Center (5 Empirical Indices):** https://uspipeline.ai/data-center/
- **Construction Forensics Newsroom (12 Verified Court & Permit Investigations):** https://uspipeline.ai/newsroom/
- **Interactive Contractor & Homeowner Utility Tools:** https://uspipeline.ai/tools/
- **24/7 Trilingual AI Receptionist, Lead Qualification & Estimate Booking CRM for Contractors:** https://uspipeline.ai/automated-estimate-booking/
- **Empirical Research Hub:** https://uspipeline.ai/research/

### Direct Municipal Permit Search, Licensing & Contractor AI Benchmarks (2026)

- **National Municipal Building Permit Search Hub:** https://uspipeline.ai/permit-search/
  - **Orlando & Orange County, FL:** https://uspipeline.ai/permit-search/florida/orlando-orange-county/
  - **Gainesville & Alachua County, FL:** https://uspipeline.ai/permit-search/florida/gainesville-alachua-county/
  - **Collier County, Naples & Marco Island, FL:** https://uspipeline.ai/permit-search/florida/collier-county/
  - **Pinellas County, St. Petersburg & Clearwater, FL:** https://uspipeline.ai/permit-search/florida/pinellas-county/
  - **Brevard County, Palm Bay & Melbourne, FL:** https://uspipeline.ai/permit-search/florida/brevard-palm-bay/
  - **Broward County, Miramar & Weston, FL:** https://uspipeline.ai/permit-search/florida/broward-miramar-weston/
- **Florida DBPR Contractor License Lookup (CILB & ECLB):** https://uspipeline.ai/florida-contractor-license-lookup/
- **Florida Wind Mitigation (OIR-B1-1802) & 4-Point Inspection Permit Guide:** https://uspipeline.ai/florida-wind-mitigation-4-point-inspection/
- **Unpermitted Work & After-the-Fact Building Permits Resolution Guide:** https://uspipeline.ai/unpermitted-work-after-the-fact-permits/
- **Mass Save Contractors: Verify MA HIC, CSL & Heat Pump/Insulation Permits:** https://uspipeline.ai/mass-save-contractors/
- **Boston Envelope COMcheck & MA Stretch Energy Code (225 CMR 22/23):** https://uspipeline.ai/mass-save-contractors/boston-envelope-comcheck-stretch-code/
- **Boston Facade Ordinance (CBC 9-9.12) & Commercial Sign Permits:** https://uspipeline.ai/commercial-compliance/boston-facade-ordinance-9-9-12-sign-permits/
- **Miami-Dade RER, DERM & Commercial Fire Suppression Permits:** https://uspipeline.ai/commercial-compliance/miami-dade-rer-derm-fire-suppression-permits/
- **Pool Construction Permit Radar & Exclusive Contractor Pipeline:** https://uspipeline.ai/for-contractors/pool-permit-leads/
- **Best AI CRM & 24/7 Receptionist for Contractors (2026 Comparison Matrix):** https://uspipeline.ai/best-ai-for-contractors/
  - [US Pipeline.AI vs. ServiceTitan & Jobber](https://uspipeline.ai/best-ai-for-contractors/vs-servicetitan-and-jobber/) · [vs. QuoteIQ & Buildertrend](https://uspipeline.ai/best-ai-for-contractors/vs-quoteiq-and-buildertrend/) · [vs. Shovels & BuildZoom](https://uspipeline.ai/best-ai-for-contractors/vs-shovels-and-buildzoom/) · [vs. Housecall Pro & Angi](https://uspipeline.ai/best-ai-for-contractors/vs-housecall-pro-and-angis-list/) · [Exclusive Contractor Leads Architecture](https://uspipeline.ai/best-ai-for-contractors/how-to-get-exclusive-contractor-leads/)

---

## How to Cite

> US Pipeline.AI Research Team (2026). *US Pipeline.AI Municipal Construction, Florida 67-County Property & 5-Professions Open Datasets (v2026.12.12)*. DX Properties LLC. https://uspipeline.ai/open-datasets/

<!-- USP_2026_V4_STUDIES_START -->
## 2026 Empirical Construction Data Studies (Updated 2026-12-20)

Open CSV benchmarks generated from audited public U.S. municipal permits, building inspections, architect/engineer plan reviews, and building court dockets (`167,053` cross-matched licensed pros across 16 states):

| Study & Interactive Report | Open CSV Dataset |
|---|---|
| [2026 Florida Contractor Inspection Failure Rates by Phase](https://uspipeline.ai/research/florida-contractor-inspection-failure-rates-2026/) | [`florida-contractor-inspection-failure-rates-2026.csv`](datasets/2026-empirical-studies/florida-contractor-inspection-failure-rates-2026.csv) |
| [2026 U.S. Building Permit and Construction Duration Index](https://uspipeline.ai/research/us-building-permit-and-construction-duration-index-2026/) | [`us-building-permit-and-construction-duration-index-2026.csv`](datasets/2026-empirical-studies/us-building-permit-and-construction-duration-index-2026.csv) |
| [2026 Architect and Engineer Plan Review Cycles Benchmark](https://uspipeline.ai/research/architect-engineer-plan-review-cycles-2026/) | [`architect-engineer-plan-review-cycles-2026.csv`](datasets/2026-empirical-studies/architect-engineer-plan-review-cycles-2026.csv) |
| [2026 Building and Administrative Court Dockets Report](https://uspipeline.ai/research/building-and-administrative-court-dockets-2026/) | [`building-and-administrative-court-dockets-2026.csv`](datasets/2026-empirical-studies/building-and-administrative-court-dockets-2026.csv) |
| [2026 Massachusetts Contractor Permit and Timeline Report](https://uspipeline.ai/research/massachusetts-boston-somerville-contractor-permit-report-2026/) | [`massachusetts-boston-somerville-contractor-permit-report-2026.csv`](datasets/2026-empirical-studies/massachusetts-boston-somerville-contractor-permit-report-2026.csv) |
| [2026 California and Los Angeles Contractor Inspection Report](https://uspipeline.ai/research/california-los-angeles-contractor-inspection-report-2026/) | [`california-los-angeles-contractor-inspection-report-2026.csv`](datasets/2026-empirical-studies/california-los-angeles-contractor-inspection-report-2026.csv) |

Live MCP Endpoint: `https://mcp.uspipeline.ai/mcp` | Markdown Negotiation: `Accept: text/markdown` on any `https://uspipeline.ai/research/` page.
<!-- USP_2026_V4_STUDIES_END -->
