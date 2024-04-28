# Methodology (Scope 1)

CarbonLedger follows the **GHG Protocol Corporate Standard** and ISO 14064-1 for
direct emissions.

## Calculation
For combustion sources:

    tCO2e = activity x (EF_co2 + EF_ch4 x GWP_ch4 + EF_n2o x GWP_n2o) / 1000

- **activity** is the measured fuel quantity (m3, L, kWh) for the period.
- **emission factors** come from a referenced source (DEFRA, EPA, IPCC) per fuel
  and category; stored in `emission_factors` with provenance in `source_ref`.
- **GWP** (global warming potential) converts CH4 and N2O to CO2-equivalent; the
  default set is IPCC AR5 (CH4 = 28, N2O = 265).

Fugitive emissions use refrigerant leaked x its GWP. Process emissions are entered
directly. Results roll up by category and facility into the period report.

## Periods
Reporting is periodic (monthly or quarterly). A period is calculated once its
activity data is complete, then locked; later corrections trigger a recalculation.
