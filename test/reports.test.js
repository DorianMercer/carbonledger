'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/reports');

const store = new Store();
const row = repo.create(store, { org_id: 1, period_id: 1, title: 'sample', total_co2e_kg: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'reports create/get');
check(repo.list(store).length === 1, 'reports list');
