'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/refrigerants');

const store = new Store();
const row = repo.create(store, { code: 'sample', name: 'sample', gwp: 'sample' });
check(repo.get(store, row.id).id === row.id, 'refrigerants create/get');
check(repo.list(store).length === 1, 'refrigerants list');
