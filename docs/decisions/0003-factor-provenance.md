# 0003 - Emission-factor provenance is mandatory

## Status
Accepted

## Decision
Every `emission_factor` carries a `source_ref` (e.g. 'DEFRA 2024'); calculations
record the factor used.

## Consequences
Reports are audit-defensible; factor updates are traceable year over year.
