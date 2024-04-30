# Runbook

## A connector fails mid-scrape
The ingestion run is marked and partial rows are recorded; re-run the connector -
ingestion is idempotent (fingerprint de-dup), so no double counting.

## Numbers look wrong
Trace a report line -> `emission_entries` -> `calculations` (one row per activity
record) -> the `activity_data` and the `emission_factor` used. Every step is stored.

## New reporting year
Generate periods with `lib/periods`, roll the baseline if the target uses a new base
year, and refresh factors from the latest DEFRA/EPA release.
