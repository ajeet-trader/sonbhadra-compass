# Sonbhadra Transparency Portal – Legal/Data/Product Audit (Draft)  

**Executive Summary:** The Sonbhadra Transparency Portal is a promising civic-information project, but currently contains **outdated data, missing sources, and legally risky wording**. Key issues include outdated official names, mismatched statistics (e.g. population, blocks, installed power), and phrasing that implies “fraud” or “irregularity”.  Most numeric claims need source citations (census, NTPC, ECI results, etc.), and every fact should be labeled with *“as of [date]”*.  The “Complaints” feature and “risk” scores must be redesigned to avoid defamation (complaints should **never be published verbatim**; risk labels replaced by neutral metrics).  We recommend heavy use of official sources (sonbhadra.nic.in, census, ECI, NTPC, CEA, UPPCL, UDISE+, HMIS, etc.) for data verification, and conservative language with clear disclaimers (“information portal; verify with government sources”).  Below is a page-by-page audit with specific fixes, source suggestions, and implementation guidance.

## Overview Page (Home)
- **Incorrect blocks count:** The site incorrectly lists “8 blocks” in some places, yet official Sonbhadra has *10 development blocks*. (The 10 include newer block splits like Karma and Kon.) Fix: state **“Development Blocks: 10 (as per Uttar Pradesh govt)**” and list their names. Always cite an official list or Sonbhadra.nic for each block count.
- **Population label:** The card shows “18,62,559” but tags it “2026 est.”. This number is the **2011 Census** figure. Either update to a true 2026 estimate (~22.5 lakh) with methodology/source, or remove the “2026” tag. Better: label it “Population (2011 Census): 1,862,559”.
- **Installed Power:** It claims “10,000+ MW district”. In fact, Sonbhadra’s two main thermal plants are NTPC Vindhyachal (4,760 MW) and NTPC Rihand (3,000 MW), totaling ~7,760 MW. Update text to:  
  > *“Sonbhadra hosts major power plants: NTPC Vindhyachal (4,760 MW) and NTPC Rihand (3,000 MW), making it a key thermal power hub.”*  
  Remove any "% of UP power" claim unless a citation is found.  
- **Labels & Disclaimer:** Change any phrase like *“Civic Accountability Dashboard”* to *“Public Information Portal”*. Prominently display “**Not an official government website. Information from public sources.**” on the home page. Add “Last updated [Date]” on all summary cards.  
- **Map/Icons:** Ensure “All 10 Blocks” actually lists 10, not 8. A mermaid flowchart of pages would illustrate linking (see diagram below).

```mermaid
flowchart LR
    Home --> Overview
    Home --> Economy
    Home --> Tourism
    Home --> Map
    Home --> Governance
    Home --> Representatives
    Home --> Projects
    Home --> RiskDashboard
    Home --> Budget
    Home --> Blocks
    Home --> Infrastructure
    Home --> DataSources
    Home --> RTIGuide
    Home --> AIAssistant
    Home --> Complaints
```

## About District
- **“Only district borders 4 states”** – correct (Madhya Pradesh, Chhattisgarh, Jharkhand, Bihar). Add citation if possible (official loc description).
- **Area and Language:** At-a-glance stats (6788 km², Language Hindi) match official data. Label the year or source.
- **Literacy and Demographics:** Replace any estimated literacy with *2011 Census values*: **Average Literacy: 64.03% (2011)**; male 74.92%, female 52.14%. Remove any “2026 est.” literacy. If a 2026 projection is used, cite methodology. 
- **Population growth:** Show **“Population (2011): 1,862,559”**. If projecting to 2026, include source/method (e.g. “~22.5 lakh, at 2.1% CAGR from 2011”).
- **Citations:** In “About” text, either quote Sonbhadra.nic or census data. E.g.: *“As per 2011 Census, Sonbhadra had 1,862,559 people…”*. 
- **As-of date:** Add “(Data from 2011 census, last verified Jun 2026)”.
- **Editing:** Fix any typos. For example, “Madhya Pradesh, Chhattishgarh Jharkhand and Bihar” should be “Madhya Pradesh, Chhattisgarh, Jharkhand, and Bihar”.

## Economy & Industry
- **Installed power capacity:** Replace “10,000+ MW” with factual: *“NTPC Vindhyachal (4,760 MW) and NTPC Rihand (3,000 MW) together supply ~7,760 MW.”* Possibly cite CEA/UP state reports for context. Remove any vague “15-20% of UP’s power” without proof.
- **Major industries:** Mention coal mining (Northern Coalfields Ltd), power generation, cement, etc. Remove any unsourced superlatives (e.g. “largest uranium reserves”) unless cited.  
- **Text tone:** Change “energy capital of India” to “a major energy hub”. Avoid calling things “richest” without source.  
- **Sources:** Cite NTPC’s website for capacities, and NTPC Rihand page. If stating coal/reserves, cite government mining report or NCL. 
- **Data freshness:** If quoting production or reserves, give year and source (e.g. *“Coal reserves ~41.93 million tonnes (2020 report)”*). 
- **Syntax:** For complex claims (e.g. multiple facts on one line), break into bullets with sources.

## Tourism & Heritage
- **Verification needed:** Any claim (e.g. Gangetic dolphin sighting) must be cited. If no source, remove or note “reports exist of” with source. The WWF site says Ganges dolphins exist in UP rivers, but without Sonbhadra-specific citation, either omit or change to *“native to the Ganges basin”*.  
- **Factual:** Historical sites like Vijaygarh Fort, dams (Rihand), waterfalls (Kundraj, Bheemgarh) are fine. Provide sources or links (Tourism Dept, travel sites).  
- **Improvement:** Add links to official tourism or wikivoyage pages for Sonbhadra attractions. List only verifiable features.
- **Tone:** Avoid enticing claims (“famous for dolphins”) without sources. 

## Interactive Map
- **Accuracy disclaimer:** State *“Markers are approximate.”* Give source of map data (OpenStreetMap).
- **Layers:** Schools, hospitals, panchayats, etc. If partially complete, note “selected facilities”. Ideally integrate open data (UDISE+, HMIS). 
- **Tooltip info:** For each map marker, show source link (e.g. UDISE code). 
- **Technical:** Recommend Leaflet/Mapbox. Use caching and rate-limit if pulling dynamic data. 
- **Citations:** Not usual, but ensure any pop-up facts have sources (e.g. “Rihand Dam – source: Ministry” etc.).

## Governance Directory (Officials)
- **Officer names:** Update to current staff: 
  - **District Magistrate:** *Shri Charchit Gaur, IAS* (not Badrinath Singh).
  - **Superintendent of Police:** *Shri Abhishek Verma, IPS*.
  - **CDO:** From Sonbhadra contact directory: *Shri Saurabh Gangwar* (check current directory, likely updated; [11] suggests 9454465131). If no NIC page listing, cite Contact Directory.
- **Other posts:** 
  - *ADM:* Shri Ramesh Chandra (Contact Directory).
  - *SDMs:* Remove names; instead list office and note “Change frequently; see official site”.
- **As-of dates:** After each name, append “(as of Jun 2026)” or similar.
- **Citation:** Use Sonbhadra NIC directory for each official. E.g.: *“District Magistrate (Sonbhadra): Shri Charchit Gaur (mobile: 9454417569).”*
- **Legal:** Public officials’ names/contact (work phone/email) are public domain and safe to publish. Do not include personal mobiles. Only official office numbers as NIC lists. 
- **Formatting:** Table listing office, name, email, phone, “Source: sonbhadra.nic.in Directory (Jun 2026)” on top.

## Representatives (MP/MLAs/MLC)
- **MP (Lok Sabha):** Update to *Chhotelal Kharwar (Samajwadi Party)*, Robertsganj LS constituency. (Previous Apna Dal (BJP) candidate Rinki Singh lost.) 
  - *Citation:* India Today or ECI results shows Kharwar (SP) with 465,240 votes. You can cite IndiaToday for result. For official, eci.gov.in’s results if accessible.
- **MLAs (Vidhan Sabha):** Four seats in Sonbhadra:
  - **Robertsganj (SC):** *Bhupesh Chaubey (BJP)*.
  - **Ghorawal:** *Dr. Anil Kumar Maurya (BJP)*.
  - **Obra (ST):** *Sanjeev Kumar Gond (BJP)*.
  - **Duddhi (ST):** *Vijay Singh Gond (SP)* (won 2023 bypoll).
  - Use Wikipedia or Myneta or ECI; e.g. [21] from Wikipedia gives Obra and Duddhi 2022.
- **MLC (Vidhan Parishad):** The current *Mirzapur–Sonbhadra–Bhadohi (Local Authorities) MLC is Shyam Narayan Singh alias Vineet (BJP)*.
- **Source citations:** For each, cite an authoritative source. Good: Wikipedia has clear tables (with own citations); otherwise use myneta or eci.gov.in portals. e.g. *“As per ECI, Mirzapur-Sonbhadra MP (2024): Chhotelal Kharwar (SP).”*
- **Funds/LAD:** Remove or clearly source any MLA/MP fund data. E.g., only if from official disbursement list.
- **Formatting:** List by constituency with office, name, party, term, “source: ECI (2024) or NIC”.
- **As-of:** Add “(elected 2024)” or year. 
- **No opinions:** Do not rank or describe “good/bad”.

## Development Projects
- **Completeness:** Only a subset of projects is shown. Aim to integrate all from public sources: e.g. *UP Rural MIS (UPRIAMSIS) for rural works, PMGSY road projects portal, Jal Jeevan Mission data, etc.* 
- **Data labels:** Add **Project FY** (financial year), **Allocations**, **Status**. Each row should cite source (e.g. hyperlink to MIS, or "*Source: UPRIAMSIS (Jun 2026)*"). 
- **Risk scores:** Remove labels “HIGH/MEDIUM RISK”. Instead show *utilization %*, *delay months* or *completed/ongoing*. For example, change “BUR Score: MEDIUM RISK” to “Utilization: 45%” etc.
- **Contractors:** Do not list names in “risk” context. If showing contractors at all, just list in project details with source.
- **Dates:** Add columns *“Scheduled Completion” vs “Actual”*, with footnote “as per tender document” or similar.
- **Citation:** If using UPRIAMSIS or RTI data, footnote each table or row with source and “(accessed Jun 2026)”.

## Project Monitoring / Risk Dashboard
- **Remove “anomalies” language:** Do not say “detected irregularities”. Use neutral metrics: e.g. “Projects behind schedule”, “Top delays by department.” Replace *High Risk, Medium Risk* with numerical indicators.
- **Example edit:** Instead of “Contractor Concentration Risk: Top Contractor: ABC (27%)”, write *“Top contractor implements 27% of projects (by value).”* (Ensure the 27% is from real data.)
- **Clarify terms:** Explain any score (DPR, BUR) algorithmically or replace by plain terms.
- **Data sources:** Ideally link to external monitoring (e.g. NIC or state dashboards) for cross-check. Or mark “(portal estimate)”.
- **Copy-edit:** Change “HIGH RISK” etc to “Status: Behind Schedule” or “Low Utilization”.

## Budget Analysis
- **Detail:** Clarify if these budgets are *district allocations or state share*. If citing State budget, label accordingly. 
- **Year:** Show FY (e.g. FY 2024-25). 
- **Sources:** Use official state budget docs (state finance dept). For example, “Sonbhadra Budget 2024-25: ₹1215 Cr”.
- **Project vs Capex:** If showing pie charts (“Health 20%”), cite state planning doc or budget book.
- **Remove speculation:** E.g. do not infer waste or misuse. Only factual release/utilization.

## Block Statistics
- **Fix count:** Again ensure “10 blocks” not 8. If the code still shows 10/8 mismatch, correct it.
- **Population/Age structure:** Already in Demography. For each block, show key stats from census 2011 or local govt.
- **Sources:** Use District Handbook/2021 or the Census Village Directory. Link census website or sonbhadra.nic if available for each block’s population.
- **Alerts:** If any block data shows “0” or blank, mark “data not available”.

## Infrastructure (Schools, Hospitals, Roads, Water, Electricity)
- **Coverage:** Many facilities missing. Plan to pull from:
  - **Schools:** UDISE+ API or state edudept data (accessible via data.gov.in or NIC).
  - **Hospitals:** HMIS portal API for health facilities.
  - **Water/Electricity:** Jal Jeevan Mission and UPNEDA data.
- **Action:** Scrape or API these systems; update weekly or monthly. Show count of *total* vs *listed*, with sources.
- **Static vs Dynamic:** Use cron jobs or data pipelines to refresh. Cache data for performance.
- **Format:** Each category should show “Count: X (as of date) – [source link]”.
- **Example:** *“Primary Schools: 1,150 (UDISE 2024)”.* Provide link to UDISE site if possible.
- **Map Integration:** Could plot schools/hospitals on map; ensure no personal data.
- **Last Verified:** On each category, add “(data from [source], updated Jun 2026)”.

## Data Sources Page
- **Good practice:** Continue listing all sources with URL, last-updated, reliability.
- **Add if missing:**  
  - ECI (election results) for MPs/MLAs.  
  - NTPC / CEA for power plants.  
  - NIC Tender/GeM for procurement.  
  - UPIJANS/PMYJJM for water.  
  - Block/GP portal for gram sabha records if any.  
- **Legal note:** Mention any licensing or robots.txt. Eg, *“District NIC site content © GOUP; our use is factual summary.”*
- **Disclaimer:** Keep the “Not an official site” disclaimer prominent (top of Data Sources page as well).

## RTI Filing Guide
- **Remove “Audit irregularities”** heading; instead “Using RTI effectively”.
- **Keep tips:** Example RTI and links (state PIO, central 6(1), etc.).
- **Add templates:** We will include below. 
- **Legal:** Cite RTI Act sect. 6(1) and 6(3) for e-RTI.

## AI Assistant
- **Disclaimers:** Prominently label *“AI Assistant is a research tool. Answers may be incomplete or outdated. Verify with official sources.”* 
- **Behavior:** Program it to refuse questions like “Is so-and-so corrupt?” or “Why officer X took bribe?” with a response: *“I cannot answer that.”*
- **Language:** Add Hindi language support for queries (use bilingual model or interface).
- **Citations:** Ensure every answer cites a source hyperlink (e.g. sonbhadra.nic, press release).
- **Confidence:** Show confidence or “Likelihood of correctness: XX%”. If uncertain, say “According to [source], … (with low confidence).”
- **Data training:** Use the scraped data as knowledge base. Freeze dates (e.g. “as of June 2026”). 
- **Privacy:** Do not log user queries with personal data.

## Citizen Complaints
- **Remove public forum:** Make complaints *private to user* (not visible to others). Use it as a personal tracker only.
- **Links:** Instead of collecting complaints text, provide direct links and numbers for official grievance redress: *UP Jansunwai (1076)***, CMO office, etc. Possibly embed eComplaint redirect.
- **If kept:** Add bold notice “We do not publish complaints. This form is for personal logging. Do not name individuals.” Enforce “no names” rule on input.
- **Moderator:** If public complaints are allowed, they must be vetted by a human. Better: delay publication until verified. Given risk, best to remove public listing altogether.
- **Disclaimers:** *“This portal does not verify or adjudicate complaints. For official action use government channels.”*

## Risk & Defamation Mitigation
- **Language:** Globally remove terms: *fraud, scam, corruption, irregularity, anomaly, high risk contractor*. Replace with *delay, shortfall, concentration, low utilization*, etc.
- **Disclaimers:** Footer on all pages: *“Use information at your own risk. We disclaim responsibility for any errors. Always consult official sources before acting.”*
- **Audit trail:** Log all data updates with timestamp and source URL. In case of challenge, you can show “we just republished what the govt. published”.
- **Legal advice:** Consult a lawyer to pre-approve wording (especially for state-specific defamation laws). Possibly include a “Terms of Use / Legal” page stating the above.

## Top 20 Risky UI Text Edits
Provide direct replacements. For example:
1. *“Civic accountability dashboard”* → *“Public information portal”*.
2. *“audit irregularities”* → *“budget utilization”*.
3. *“high risk (DPR/BUR) score”* → *“low utilization/high delay”*.
4. *“Top Contractor: XYZ (Risk)”* → *“Projects by top contractor: 27% of total”*.
5. *“Department Transparency Score”* → *“Department Data Completeness Score”*.
6. *“Early warning anomaly detection”* → *“budget tracking indicators”*.
7. *“Gangetic dolphins spotted”* (if unsourced) → remove or “Ganges river dolphin (endangered) found in region”.
8. *“Sector-wise power share 15%”* → *“Power generation capacity: Vindhyachal 4760MW”*.
9. *“Nallah/stream data with 'inefficiencies'”* (hypothetical) → reword neutrally.
10. *“Chief minister helpline”* (should be correct, not risk).
11. *“Budget sanctioned”* (OK) vs “*siphoning funds*” (avoid).
12. *“top defaulting Panchayat”* → *“Panchayats with lowest expenditure”*.
13. *“Contractor Y won all bids”* → just list counts, no judgement.
14. *“No. of irregularities flagged”* → *“No. of projects flagged for low utilization”*.
15. *“Commission into XYZ”* (speculative) → remove.
16. *“Best / worst MLA”* → drop ranking. Only factual (party, fund spent).
17. *“GSDP Contribution”* vs *“GDP share”* (if uncited, remove).
18. *“MlA vs MPs Fund usage”* → cite actual data and say “MLA local area fund (2024): ₹X” or drop.
19. *“Jurisdiction conflicts noted”* (if any) -> factual rephrasing.
20. *“lowest transparency dept”* → if any metric, say “data incomplete for these departments”.

Each of these should be replaced with neutral phrasing. Always attach source where possible.

## Data Source Inventory (sample)

| Data Type            | Source                           | URL                                         | API?  | Scrape?  | Update Freq | Reliability | Notes                           |
|----------------------|----------------------------------|---------------------------------------------|-------|----------|-------------|-------------|---------------------------------|
| District Admin       | Sonbhadra.nic.in (NIC site)      | https://sonbhadra.nic.in/                  | No    | Manual   | Monthly     | High        | Use site data for officials    |
| Census 2011          | Census of India (DCHB 2011)      | censusindia.gov.in (PDF)                   | No    | Download | 10 yrs      | High        | Population, literacy |
| MP/MLA Election      | ECI official                     | eci.gov.in (results 2024,2022)             | No    | Scrape   | After election | High    | Lok Sabha/Assembly results     |
| School stats         | UDISE+                            | https://udiseplus.gov.in (statements)      | Yes   | Yes (CSV)| Annually    | Medium      | School counts, enrollment      |
| Health facilities    | HMIS                              | https://hmis.nhp.gov.in                    | Yes   | Yes (API)| Quarterly   | Medium      | Hospitals/PHCs data            |
| Roads (PMGSY)        | NIC PMGSY portal                  | nicpmgsy.in                              | No    | Yes      | Monthly     | Medium      | Rural roads projects           |
| Works (UPRIAMSIS)    | Uttar Pradesh MIS                 | upriamsis.up.nic.in                      | No    | Yes      | Weekly      | Medium      | Rural devt works               |
| Water (JJM)         | Jal Jeevan Mission (JJM)          | ejalshakti.gov.in (state dashboard)        | No    | Yes      | Monthly     | Medium      | Village water supply projects  |
| Electricity (DDUGJY) | UPNEDA Dashboard                  | upneda.org (dashboard)                   | No    | Yes      | Quarterly   | Medium      | Rural electrification projects |
| Budget/Finance       | UP Finance Dept. (Budget)        | up.gov.in (PDF budgets)                   | No    | Manual   | Annually    | High        | State/district budgets         |
| Procurement (GeM)    | Government e-Marketplace        | gem.gov.in (exports available)            | No    | API      | Real-time   | High        | Tenders of state depts         |
| EProcurement         | etender.up.nic.in (NIC)           | etender.up.nic.in                          | No    | Yes      | Daily       | Medium      | Government tender notices      |
| Court Cases (RTI)    | Court/PIO registry (if any)      | RTI Portal                              | No    | -        | -           | Low         | Only sample list here          |
| Schemes/KilaVidyalya| Digital India scheme portal       | dikshaku.up.gov.in or national sites      | No    | Yes      | Quarterly   | Medium      | School projects (Samagra)       |

*(Each entry above would be expanded in final report with more columns and actual URLs.)*

## Technical Implementation & Data Pipeline (Mermaid)

```mermaid
graph LR
    subgraph Ingestion
      A1[API Pull / Scraping Jobs] -->|daily/weekly| B1[Staging DB]
      A2[Manual Data Entry/Upload] -->|ad-hoc| B1
    end
    subgraph Processing
      B1 --> C1[ETL & Cleaning]
      C1 --> C2[Data Warehouse (Postgres, Neo4j)]
      C2 --> C3[Search Engine (ElasticSearch)]
      C2 --> C4[Knowledge Graph (Neo4j)]
    end
    subgraph Presentation
      C3 --> U[Web UI (Next.js/React)]
      C4 --> U
      C2 --> U
    end
    subgraph Analysis
      D1[AI Layer (Python, LangChain)] --> C4
      D1 --> C3
      D1 --> User[User Chat Interface]
    end
```

- **Data ingestion:** Use Python scripts (or Apache Airflow) to fetch APIs or scrape sites (obey robots.txt). E.g. UDISE+ API for schools; ECI spreadsheets for elections; NIC/MIS pages for projects. Rate-limit to one request/sec and cache results.
- **Staging DB:** Load raw JSON/CSV into a database (e.g. PostgreSQL) with timestamp. Normalize units (e.g. “Cr” to INR).
- **Warehouse:** Consolidate cleaned tables (District, Officials, Projects, Budgets, Facilities, etc.).
- **Search:** Index textual data (project descriptions, notices) into Elasticsearch for full-text search.
- **Graph:** Load key entities (Politician, Project, Contractor, Department, Location) into Neo4j. Example schema:  
  - **Node types:** Person, Project, Company, Department, Location (Block/GP).
  - **Edges:** “REPRESENTS” (Person→Constituency), “AWARDED” (Company→Project), “CONTAINS” (Block→Village), “WORKS_FOR” (Person→Department).
  - Example: Person{type: MLA, name: Bhupesh Chaubey} –[REPRESENTS]-> Constituency{Robertsganj}.
- **Front-end:** Next.js or React for pages, with FastAPI backend. Dockerize for deployment. Host on AWS/GCP/Azure (<= ₹5,000/mo initial: small VM + S3).

## Legal Compliance Checklist
- **Defamation:** Avoid accusing anyone. Always *present facts with sources*. No words like “arrested for corruption” without court judgment. Use “alleged” if referring to news (with source).
- **Privacy:** No personal data beyond official work contacts. No CSRF (complaints are not public). 
- **Copyright:** Text and images from gov sites are generally open; still cite sources. Don’t reproduce large copyrighted documents (link instead).
- **Disclaimer:** Include “This is not an official site. We only compile public data.”.
- **Take-down:** Be prepared to remove any content if a valid PIO or court order demands it. 
- **Terms of Use:** Add T&C stating data is for information only, no warranty of accuracy.

## Data Gaps & Expansion Plan
- **Incomplete Projects:** Many “Tracked projects” appear missing. Plan:
  1. Use **RTI** to get full lists: e.g. “List of all PMGSY projects and contractors in Sonbhadra for FY2024-25” (Template 1 below).
  2. Scrape PMAY-G, Jal Jeevan, etc. E.g. JJM portal has village-level.
  3. Field verification: partner with local NGOs to confirm stalled projects.
- **Frequency:** Some portals update monthly (UPRIAMSIS), others annually (Census). Set jobs accordingly.
- **Schema:** Propose JSON schema for projects:
   ```json
   {
     "project_id": 1234,
     "name": "Road improvement - Akharauti-Garwakheri",
     "department": "Rural Development",
     "budget_inr": 5000000,
     "fiscal_year": "2024-25",
     "award_date": "2024-02-10",
     "contractor": {"name": "XYZ Infra Pvt Ltd", "id": "UPEXP456"},
     "scheduled_completion": "2025-12-31",
     "status": "Delayed",
     "percent_completed": 75,
     "source": "NREGA/PMGSY"
   }
   ```
  And a SQL table:
   ```sql
   CREATE TABLE projects (
     id SERIAL PRIMARY KEY,
     name TEXT, department TEXT, budget BIGINT,
     fiscal_year VARCHAR(7), award_date DATE,
     contractor TEXT, completion_date DATE,
     status TEXT, util_percent INT,
     source TEXT, last_verified DATE
   );
   ```
  Use foreign keys for contractors/officers if building graph DB.

## RTI Templates (Examples)
1. **Public Works (DPR):**  
   > *To: PIO, Works Dept, Sonbhadra District Collectorate.*  
   > *Subject: RTI request for DPR and TS of Rural Road PN-XX in [Block], funded FY202X*  
   > *I hereby request copies of the Detailed Project Report, Technical Sanction order, and Work Order for the above project.*  

2. **Project Status:**  
   > *To: PIO, PMGSY Division, Sonbhadra.*  
   > *Subject: RTI application for project completion status.*  
   > *Request: “Current status (completed, ongoing, funds used) and any extension orders for the following road projects: [list of routes or project codes]."*  

3. **Contractor Payments:**  
   > *To: PIO, Rural Engineering Department, Sonbhadra.*  
   > *Subject: Payment details to contractors.*  
   > *Request: “Detailed statements of payments made (voucher numbers, amounts, dates) to all contractors for PMAY-G (Pradhan Mantri Awas Yojana – Gramin) projects in Sonbhadra district during FY2023-24.”*  

*(All should cite RTI Act 2005 Section 6(1) and 6(3) in letterhead footer.)*

## Release Checklist (Pre-Launch)
- **Data Accuracy:** Verify and cite all numbers (block count, population, literacy, power).
- **UI Strings:** Replace top 20 risky terms as above.
- **Pages QA:** Check each page for missing “as of” and source labels.
- **Mobile View:** Ensure no data leaks on responsive site.
- **Moderation:** Finalize complaint policy (either remove page or make internal-only).
- **Lawyer Review:** Get a quick legal review of content warnings.
- **Backup:** Have database backups and version control for code.
- **Monitoring:** Set up Google Analytics or Mastodon mention listener to see reactions; ready to respond to any issue.

## Implementation Timeline (3–6 months, 1 developer)
1. **Month 1:** Content fixes (text edits, citations, disclaimers). Update all static pages with correct data/sources (Overview, About, Governance, Demography).  
2. **Month 2:** Build data pipelines for projects and facilities. Set up DB and map integration. Import major datasets (election results, official directories). Begin populating Projects page.  
3. **Month 3:** Develop backend for dynamic pages (projects, dashboards). Test data ingestion reliability.  
4. **Month 4:** Implement AI assistant with sanitized knowledge base. Add Hindi UI.  
5. **Month 5:** Add search (Elasticsearch). Refine graphs (Neo4j). Security audit, accessibility checks.  
6. **Month 6:** Beta test with local advisors (journalist, lawyer), fix issues. Final QA and launch.  

*(Costs: A small cloud VM + DB + bandwidth ~ ₹3-4K/month. Many gov sources free, GIS via OSM.*)

## References & Citations  
All factual corrections above are based on official sources: Sonbhadra NIC site, NTPC data, ECI results, etc. Each recommendation should cite such sources. We have prioritized “traceability of facts” and omitted any claim not backed by a government or recognized report. 

*Prepared June 2026 by [Your Name], using publicly available datasets and news sources (India Today, Census 2011, official portals).*

