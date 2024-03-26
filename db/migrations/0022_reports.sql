CREATE TABLE reports (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  period_id BIGINT NOT NULL REFERENCES reporting_periods(id),
  title TEXT NOT NULL,
  total_co2e_kg NUMERIC NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
