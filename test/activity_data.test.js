'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/activity_data');

const store = new Store();
const row = repo.create(store, { source_id: 1, period_id: 1, fuel_id: 1, quantity: 2, unit: 'sample', recorded_at: 'sample', ingestion_run_id: 1 });
check(repo.get(store, row.id).id === row.id, 'activity_data create/get');
check(repo.list(store).length === 1, 'activity_data list');
