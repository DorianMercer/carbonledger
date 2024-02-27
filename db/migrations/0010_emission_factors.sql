CREATE TABLE emission_factors (
  id BIGSERIAL PRIMARY KEY,
  fuel_id BIGINT NOT NULL REFERENCES fuels(id),
  category_id BIGINT NOT NULL REFERENCES source_categories(id),
  co2_kg_per_unit NUMERIC NOT NULL,
  ch4_kg_per_unit NUMERIC NOT NULL DEFAULT 0,
  n2o_kg_per_unit NUMERIC NOT NULL DEFAULT 0,
  source_ref TEXT
);
