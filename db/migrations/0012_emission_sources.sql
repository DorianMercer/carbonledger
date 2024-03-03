CREATE TABLE emission_sources (
  id BIGSERIAL PRIMARY KEY,
  facility_id BIGINT NOT NULL REFERENCES facilities(id),
  category_id BIGINT NOT NULL REFERENCES source_categories(id),
  name TEXT NOT NULL,
  unit TEXT NOT NULL
);
