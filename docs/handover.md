# Handover & knowledge transfer

This guide lets your team own CarbonLedger after delivery (the KT session walks
through it live).

## Monthly / quarterly close (the routine)
1. **Ingest** activity data: run each connector (`npm run scrape -- <id> <file>`)
   or POST to `/v1/ingest/:connectorId`. Duplicates are skipped automatically.
2. **Review** the ingestion run: check `rows_dup` and any `invalid` records on the
   Data & scraping view; fix source mappings if needed and re-run (idempotent).
3. **Calculate** the period (`calc.calculatePeriod`). This writes the per-record
   `calculations` and the category roll-up.
4. **Report**: `reporting.buildReport` produces the periodic report; export to CSV
   for auditors with `lib/export`.
5. **Compare** against the target pathway on the Targets view.

## Maintaining reference data
- **Emission factors** live in `emission_factors`; update yearly from DEFRA/EPA and
  set `source_ref`. The built-in `lib/factor_library` is the seed.
- **GWP set** defaults to AR5; add AR6 as a new `gwp_sets` row and pass its name.

## Adding a data source
Create a `data_connector` (kind `csv`/`html`/`api`) with a `config.map` mapping the
source's columns to `source_id, period_id, fuel_id, quantity, unit, date`. No code
change is needed for a new CSV/portal feed.

## Recalculation
After a factor or data correction, `lib/recalc.needsRecalc` decides whether a period
must be recalculated; locked periods are never silently changed.

## Support checklist
- Tests: `npm test` (must be green before any change ships).
- Schema: `db/migrations/`. Data dictionary: `docs/data-dictionary.md`.
- Method & factors: `docs/methodology.md`.
