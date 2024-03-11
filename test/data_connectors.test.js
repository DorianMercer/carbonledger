'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/data_connectors');

const store = new Store();
const row = repo.create(store, { org_id: 1, kind: 'sample', name: 'sample', config: 'sample', active: true });
check(repo.get(store, row.id).id === row.id, 'data_connectors create/get');
check(repo.list(store).length === 1, 'data_connectors list');
