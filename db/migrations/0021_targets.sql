CREATE TABLE targets (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  base_year INT NOT NULL,
  target_year INT NOT NULL,
  reduction_pct NUMERIC NOT NULL,
  baseline_co2e_kg NUMERIC NOT NULL
);
