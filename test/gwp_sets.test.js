'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/gwp_sets');

const store = new Store();
const row = repo.create(store, { name: 'sample', co2: 'sample', ch4: 'sample', n2o: 'sample' });
check(repo.get(store, row.id).id === row.id, 'gwp_sets create/get');
check(repo.list(store).length === 1, 'gwp_sets list');
