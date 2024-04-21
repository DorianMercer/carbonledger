'use strict';
const express = require('express');
const { Store } = require('../store');

function createApp(store) {
  store = store || new Store();
  const app = express();
  app.use(express.json());
  app.locals.store = store;
  app.get('/healthz', (req, res) => res.json({ status: 'ok' }));
  app.use('/v1/reports', require('./routes/reports')(store));
  app.use('/v1/ingest', require('./routes/ingest')(store));
  app.use((err, req, res, next) => res.status(400).json({ error: err.message })); // eslint-disable-line
  return app;
}
module.exports = { createApp };
