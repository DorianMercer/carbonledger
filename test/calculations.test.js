'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/calculations');

const store = new Store();
const row = repo.create(store, { period_id: 1, source_id: 1, fuel_id: 1, activity_qty: 'sample', co2e_kg: 'sample', method: 'sample' });
check(repo.get(store, row.id).id === row.id, 'calculations create/get');
check(repo.list(store).length === 1, 'calculations list');
