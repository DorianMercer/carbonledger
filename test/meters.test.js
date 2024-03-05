'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/meters');

const store = new Store();
const row = repo.create(store, { source_id: 1, serial: 'sample', unit: 'sample' });
check(repo.get(store, row.id).id === row.id, 'meters create/get');
check(repo.list(store).length === 1, 'meters list');
