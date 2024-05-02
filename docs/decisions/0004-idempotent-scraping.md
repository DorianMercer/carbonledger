# 0004 - Idempotent scraping by fingerprint

## Status
Accepted

## Decision
Each scraped row is fingerprinted (sha1); a seen fingerprint is recorded as a
duplicate and skipped.

## Consequences
Connectors can be re-run safely; no double counting. Fingerprints are content-based.
