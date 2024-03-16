'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/ingestion_records');

const store = new Store();
const row = repo.create(store, { run_id: 1, raw: 'sample', normalized: 'sample', status: 'sample', fingerprint: 'sample' });
check(repo.get(store, row.id).id === row.id, 'ingestion_records create/get');
check(repo.list(store).length === 1, 'ingestion_records list');
