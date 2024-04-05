'use strict';

// The ingestion pipeline: a connector scrapes raw rows, each is fingerprinted and
// normalised to an activity record; duplicates (same fingerprint) are skipped so
// re-running a scrape is idempotent.
const crypto = require('crypto');
const runs = require('../repos/ingestion_runs');
const records = require('../repos/ingestion_records');
const activity = require('../repos/activity_data');
const { parseCsv } = require('./scrape_parse');

function fingerprint(row) {
  return crypto.createHash('sha1').update(JSON.stringify(row)).digest('hex').slice(0, 16);
}

// map a raw scraped row to an activity record using the connector's column map.
function normalize(connector, row) {
  const map = (connector.config && connector.config.map) || {};
  return {
    source_id: Number(row[map.source || 'source_id']),
    period_id: Number(row[map.period || 'period_id']),
    fuel_id: row[map.fuel || 'fuel_id'] ? Number(row[map.fuel || 'fuel_id']) : null,
    quantity: Number(row[map.quantity || 'quantity']),
    unit: row[map.unit || 'unit'] || '',
    recorded_at: row[map.date || 'date'] || null,
  };
}

function ingestRows(store, connector, rawRows) {
  const run = runs.create(store, {
    connector_id: connector.id,
    started_at: new Date().toISOString(),
    status: 'running',
    rows_in: rawRows.length,
    rows_ok: 0,
    rows_dup: 0,
  });
  let ok = 0;
  let dup = 0;
  for (const raw of rawRows) {
    const fp = fingerprint(raw);
    if (records.byFingerprint(store, fp)) {
      records.create(store, { run_id: run.id, raw, normalized: null, status: 'duplicate', fingerprint: fp });
      dup++;
      continue;
    }
    const norm = normalize(connector, raw);
    const valid = norm.quantity > 0 && norm.source_id && norm.period_id;
    records.create(store, {
      run_id: run.id,
      raw,
      normalized: norm,
      status: valid ? 'ok' : 'invalid',
      fingerprint: fp,
    });
    if (valid) {
      activity.create(store, Object.assign({ ingestion_run_id: run.id }, norm));
      ok++;
    }
  }
  return runs.update(store, run.id, { status: 'complete', rows_ok: ok, rows_dup: dup });
}

// Convenience: scrape a CSV blob and ingest it in one call.
function ingestCsv(store, connector, csvText) {
  return ingestRows(store, connector, parseCsv(csvText));
}

module.exports = { fingerprint, normalize, ingestRows, ingestCsv };
