# 0002 - In-memory store behind a repository interface

## Status
Accepted

## Decision
The domain depends on a narrow store interface; tests use an in-memory store, prod
uses Postgres.

## Consequences
The GHG engine and scraping pipeline are testable without a database.
