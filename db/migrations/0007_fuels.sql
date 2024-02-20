CREATE TABLE fuels (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  unit TEXT NOT NULL,
  ncv_mj_per_unit NUMERIC,
  density NUMERIC
);
