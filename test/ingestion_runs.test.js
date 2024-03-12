'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/ingestion_runs');

const store = new Store();
const row = repo.create(store, { connector_id: 1, started_at: 'sample', status: 'sample', rows_in: 'sample', rows_ok: 'sample', rows_dup: 'sample' });
check(repo.get(store, row.id).id === row.id, 'ingestion_runs create/get');
check(repo.list(store).length === 1, 'ingestion_runs list');
