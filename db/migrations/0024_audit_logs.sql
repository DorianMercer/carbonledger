CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT,
  actor TEXT,
  action TEXT NOT NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);
