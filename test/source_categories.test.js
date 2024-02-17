'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/source_categories');

const store = new Store();
const row = repo.create(store, { code: 'sample', name: 'sample', scope: 'sample' });
check(repo.get(store, row.id).id === row.id, 'source_categories create/get');
check(repo.list(store).length === 1, 'source_categories list');
