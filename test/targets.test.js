'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/targets');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', base_year: 'sample', target_year: 'sample', reduction_pct: 'sample', baseline_co2e_kg: 'sample' });
check(repo.get(store, row.id).id === row.id, 'targets create/get');
check(repo.list(store).length === 1, 'targets list');
