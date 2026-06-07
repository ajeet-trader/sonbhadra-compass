---
name: Portal Stack and Data Architecture
description: How the Sonbhadra portal is built and where data lives
---

## Stack
- Frontend: React + Vite at `artifacts/sonbhadra-portal` (port from $PORT env)
- API: Express 5 at `artifacts/api-server` (port 8080, proxied at /api)
- DB: PostgreSQL + Drizzle ORM at `lib/db`
- API client: Orval-generated hooks at `lib/api-client-react` (regenerate: `pnpm --filter @workspace/api-spec run codegen`)
- All data for officials and representatives is in the DB (not hardcoded)

## Key pages
- 20 pages total including new `/scheme-analytics`
- Home, Projects, SchemeAnalytics, RiskDashboard, BudgetAnalysis, BlockStats, About, Economy, Tourism, Governance, Representatives, Infrastructure, Complaints, AIAssistant, RTIGuide, DataSources, DistrictMap

## Data seeded
- 42 projects, 23 infrastructure items, 15 officials, 7 representatives, 63+ data sources
- All project data is synthetic but realistic for Sonbhadra district

**Why:** The project is a civic transparency portal. All data must come from DB (not hardcoded) for maintainability.
