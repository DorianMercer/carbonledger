'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/emission_entries');

const store = new Store();
const row = repo.create(store, { period_id: 1, category_id: 1, facility_id: 1, co2e_kg: 'sample' });
check(repo.get(store, row.id).id === row.id, 'emission_entries create/get');
check(repo.list(store).length === 1, 'emission_entries list');
