# Architecture

Dependencies point inward: `http`/`cli` -> `services` -> `repos` -> `store`.

- **store** is the only persistence boundary (`insert/get/find/update/remove`).
  Tests use an in-memory store; production a Postgres store of identical shape.
- **repos** are one module per table, no business logic.
- **services** hold the carbon-accounting rules and the scraping pipeline.
- The GHG engine is pure and deterministic, so factor maths is unit-tested in ms.
