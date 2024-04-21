'use strict';
const express = require('express');
const reports = require('../../repos/reports');
const lines = require('../../repos/report_lines');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:id', (req, res) => {
    const r = reports.get(store, Number(req.params.id));
    if (!r) return res.status(404).json({ error: 'not found' });
    res.json({ report: r, lines: lines.byReport(store, r.id) });
  });
  return router;
};
