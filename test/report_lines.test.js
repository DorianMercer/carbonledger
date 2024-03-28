'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/report_lines');

const store = new Store();
const row = repo.create(store, { report_id: 1, label: 'sample', co2e_kg: 'sample', pct: 'sample' });
check(repo.get(store, row.id).id === row.id, 'report_lines create/get');
check(repo.list(store).length === 1, 'report_lines list');
