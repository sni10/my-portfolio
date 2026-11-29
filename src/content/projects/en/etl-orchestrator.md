---
title: ETL-Orchestrator
summary: "ETL on Apache Airflow where every DAG is just config: incremental PostgreSQL export to Kafka / RabbitMQ / Redis and upsert back."
---

## How it works

- **Export** — reads a PostgreSQL table incrementally by its version column and sends batches to the broker without overflowing the queue.
- **Load** — reads broker messages and upserts them into the target table.
- **Stats** — daily reports and a health check; logs and errors go to Slack.

Every DAG is just a settings dict: source, target, joins, conditions, filters. All logic lives in shared services.

Flows: supplier price lists (EDI), Keepa, UPC → ASIN, local listings, new brands and keywords.
