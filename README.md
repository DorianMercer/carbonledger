# CarbonLedger

**Scope 1 (direct) carbon accounting** for organisations that need reliable,
periodic emissions reporting - not real-time dashboards. CarbonLedger models the
direct emission sources you own and control (fuel combustion, on-site generation,
corporate vehicles, fugitive refrigerants), **scrapes** activity data from CSV /
portal / API sources, computes audit-ready CO2e with a transparent GHG engine, and
produces reusable **monthly or quarterly** reports with trends and target tracking.

## Why
Built from a real brief: configure a Microsoft-Sustainability-Manager-style Scope 1
solution with clear data models and connectors, a reusable reporting view (totals,
trends, target comparison), and documentation + a knowledge-transfer handover.

## Architecture
Layered Node.js. The domain runs on a narrow in-memory `Store`, so the whole test
suite runs without a database; production uses a Postgres store (schema in
`db/migrations/`).

```
src/
  store.js           repository interface (in-memory; pg in prod)
  repos/             one repository per table (23 tables)
  services/          factors, ghg (the calc engine), calc, aggregation, targets,
                     scrape_parse, scrape_ingest, reporting
  lib/               units, validation, anomaly, factor_library, export, ...
  http/              Express API
bin/carbonledger.js  CLI (scrape, report)
web/                 marketing landing page (image + video) + app views
docs/                methodology, data dictionary, ADRs, runbook, handover
```

## Methodology
`tCO2e = activity x (EF_co2 + EF_ch4 x GWP_ch4 + EF_n2o x GWP_n2o)`. See
`docs/methodology.md` and `docs/screenshots/ghg-engine.png`.

## Run
```
npm install
node scripts/seed.js
npm test
npm run scrape -- 1 data/fuel-card.csv
```


## Screenshots

| Marketing landing (image + video) | Periodic report |
|-----------------------------------|-----------------|
| ![landing](docs/screenshots/landing.png) | ![report](docs/screenshots/report.png) |

| Sources & activity | Data scraping / connectors |
|--------------------|----------------------------|
| ![sources](docs/screenshots/sources.png) | ![ingest](docs/screenshots/ingest.png) |

| Target pathway | Schema (23 tables) |
|----------------|--------------------|
| ![target](docs/screenshots/target.png) | ![er](docs/screenshots/er-diagram.png) |

| GHG calculation engine | Scraping pipeline |
|------------------------|-------------------|
| ![ghg](docs/screenshots/ghg-engine.png) | ![scrape](docs/screenshots/scrape-pipeline.png) |
