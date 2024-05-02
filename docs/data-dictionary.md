# Data dictionary (selected)

- **emission_sources** - a discrete source at a facility (a boiler, a genset, a
  fleet) tied to a GHG `source_category`.
- **activity_data** - a measured quantity for a source in a period, optionally
  linked to the `ingestion_run` that scraped it.
- **emission_factors** - CO2/CH4/N2O kg per unit for a fuel+category, with a
  `source_ref` for audit.
- **calculations** - one computed CO2e row per activity record (the lineage).
- **emission_entries** - the per-category, per-facility roll-up for a period.
- **reports / report_lines** - the finalised periodic report and its breakdown.
- **targets** - a reduction pathway (base year, target year, %, baseline).
