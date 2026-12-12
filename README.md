# US Pipeline.AI Open Construction, Property & 5-Professions Empirical Benchmarks (2026)

**Canonical Source & Live Updates:** https://uspipeline.ai/open-datasets/  
**License:** CC-BY-4.0 (Attribution required: `US Pipeline.AI — https://uspipeline.ai/open-datasets/`)  
**Measured Snapshot Date:** 2026-12-11 (UTC)  
**Privacy Guarantee:** Strictly aggregated county, city, and state roll benchmarks. Zero homeowner names, zero personal emails, zero personal phone numbers, zero street-level PII.

## Included Files

1. **`florida-67-counties-property-parcel-census-2026.csv` / `.json`**
   - Covers **10,974,460 real property parcels** across **all 67 Florida counties** from official county Property Appraiser & Florida DOR public rolls.
   - Columns: `county_fips`, `county_name`, `total_parcels`, `residential_parcels`, `residential_share_pct`, `homestead_parcels`, `homestead_share_pct`, `median_living_sqft`, `median_just_value_usd`, `median_year_built`.
   - Top 5 counties by parcel volume:
     - **Miami-Dade County:** 939,611 parcels (88.84% residential, 48.08% homestead, median 1,495 sq ft, median just value $420,490, median year built 1980)
     - **Broward County:** 755,100 parcels (91.96% residential, 55.90% homestead, median 1,473 sq ft, median just value $397,100, median year built 1979)
     - **Palm Beach County:** 657,493 parcels (93.84% residential, 55.89% homestead, median 1,570 sq ft, median just value $392,515, median year built 1985)
     - **Lee County:** 559,634 parcels (93.85% residential, 38.29% homestead, median 2,466 sq ft, median just value $247,514, median year built 2001)
     - **Hillsborough County:** 526,958 parcels (91.49% residential, 59.90% homestead, median 1,951 sq ft, median just value $285,388, median year built 1991)

2. **`us-5-professions-national-registry-benchmark-2026.csv` / `.json`**
   - Covers **4,652,601 official state licensing records** across **22 US states** and **5 interconnected real estate & construction verticals**:
     - Insurance Brokers & Agencies: **2,041,565**
     - Licensed Contractors: **1,505,857**
     - Realtors & Real Estate Brokers: **585,305**
     - Professional Engineers: **335,967**
     - Registered Architects: **183,907**

3. **`us-municipal-construction-benchmarks-2026.csv`**
   - City-level municipal building permit counts, P25 / Median / P75 declared valuations, and Solar, EV, and ADU shares across major US jurisdictions.

4. **`datapackage.json` & `CITATION.cff`**
   - Frictionless Data Package descriptor and academic/GitHub/Zenodo citation metadata.

## How to Cite

> US Pipeline.AI Research Team (2026). *US Pipeline.AI Municipal Construction, Florida 67-County Property & 5-Professions Open Datasets (v2026.12.11)*. https://uspipeline.ai/open-datasets/

## Quick Publish Commands (When Ready)

- **Kaggle:** `kaggle datasets create -p .`
- **GitHub / Zenodo:** push this folder to a public GitHub repo (e.g. `uspipeline-ai/us-construction-open-datasets`) and enable Zenodo GitHub integration to mint an official DOI.
- **HuggingFace Datasets:** upload CSVs + `README.md` to `datasets/uspipeline-ai/us-construction-property-benchmarks-2026`.
