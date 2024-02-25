'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/factor_sources');

const store = new Store();
const row = repo.create(store, { code: 'sample', name: 'sample', year: 'sample', url: 'sample' });
check(repo.get(store, row.id).id === row.id, 'factor_sources create/get');
check(repo.list(store).length === 1, 'factor_sources list');
