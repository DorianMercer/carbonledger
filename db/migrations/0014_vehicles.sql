CREATE TABLE vehicles (
  id BIGSERIAL PRIMARY KEY,
  facility_id BIGINT NOT NULL REFERENCES facilities(id),
  plate TEXT NOT NULL,
  fuel_id BIGINT NOT NULL REFERENCES fuels(id),
  kind TEXT NOT NULL DEFAULT 'car'
);
