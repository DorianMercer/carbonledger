CREATE TABLE factor_sources (
  id BIGSERIAL PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  year INT,
  url TEXT
);
