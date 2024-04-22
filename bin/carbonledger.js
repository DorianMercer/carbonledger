#!/usr/bin/env node
'use strict';
// carbonledger scrape <connectorId> <file.csv> | report <periodId>
const fs = require('fs');
const { Store } = require('../src/store');
const connectors = require('../src/repos/data_connectors');
const { ingestCsv } = require('../src/services/scrape_ingest');

function main(argv) {
  const store = new Store();
  if (argv[0] === 'scrape' && argv[2]) {
    const connector = connectors.get(store, Number(argv[1])) || { id: 1, config: { map: {} } };
    console.log(JSON.stringify(ingestCsv(store, connector, fs.readFileSync(argv[2], 'utf8'))));
  } else {
    console.log('usage: carbonledger scrape <connectorId> <file.csv>');
  }
}
main(process.argv.slice(2));
