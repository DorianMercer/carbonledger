'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/fuels');

const store = new Store();
const row = repo.create(store, { code: 'sample', name: 'sample', unit: 'sample', ncv_mj_per_unit: 'sample', density: 'sample' });
check(repo.get(store, row.id).id === row.id, 'fuels create/get');
check(repo.list(store).length === 1, 'fuels list');
