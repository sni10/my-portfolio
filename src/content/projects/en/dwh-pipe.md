---
title: DWH-Pipe
summary: "CDC from MySQL to ClickHouse: every version of every row from the binlog and a wide mart where related data is as of the event."
---

## How it works

- **CDC** — Debezium reads the MySQL binlog; not a single query hits the production tables.
- **Layer 1** — every version of every row in ClickHouse. The UInt128 version = commit time (µs) + binlog position: it comes from the event itself, so processing order and redelivery don't matter.
- **Layer 2** — a wide mart per order item: product, category, brand, supplier, customer, payments, shipment, stock — as of the event (ASOF JOIN). For ML — no peeking into the future.
- **Watermark** — the mart is built only from events up to which everything has arrived; a heartbeat moves it while the database is idle.
- **Scaling** — shards by `order_id` with their own progress, no broker; memory follows the batch size, not the history size.
- **A new table in one command** — every table lands in a shared JSON layer with no DDL in ClickHouse; existing rows are exported on a signal without stopping the stream.
- **Lean** — the whole stack peaks at ~2.9 GB of memory; with 150 tables the shared layer makes 10× fewer parts and merges than one table per source table.

Load test: 3.9M rows and 24k transactions — the mart catches up with the source in ~15 s, reconciliation with MySQL matches to the cent.
