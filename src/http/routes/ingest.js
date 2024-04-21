'use strict';
const express = require('express');
const connectors = require('../../repos/data_connectors');
const { ingestRows } = require('../../services/scrape_ingest');
module.exports = function (store) {
  const router = express.Router();
  router.post('/:connectorId', (req, res) => {
    const c = connectors.get(store, Number(req.params.connectorId));
    if (!c) return res.status(404).json({ error: 'unknown connector' });
    res.status(202).json(ingestRows(store, c, req.body.rows || []));
  });
  return router;
};
