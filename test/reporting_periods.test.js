'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/reporting_periods');

const store = new Store();
const row = repo.create(store, { org_id: 1, label: 'sample', kind: 'sample', starts: 'sample', ends: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'reporting_periods create/get');
check(repo.list(store).length === 1, 'reporting_periods list');
