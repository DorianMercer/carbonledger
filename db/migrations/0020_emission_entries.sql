CREATE TABLE emission_entries (
  id BIGSERIAL PRIMARY KEY,
  period_id BIGINT NOT NULL REFERENCES reporting_periods(id),
  category_id BIGINT NOT NULL REFERENCES source_categories(id),
  facility_id BIGINT NOT NULL REFERENCES facilities(id),
  co2e_kg NUMERIC NOT NULL
);
