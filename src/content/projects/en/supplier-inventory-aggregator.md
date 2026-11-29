---
title: Supplier Inventory Aggregator
summary: "A Kafka consumer that pulls supplier prices and stock from 8 source types (Google Sheets / Drive, CSV / Excel over HTTP and SFTP, XML, REST), normalizes and publishes to Kafka."
---

## How it works

Takes a "supplier + source" job from Kafka, fetches the price list and stock, renames columns by the rules in the message and publishes the rows back to Kafka.

## Sources

- Google Sheets and Google Drive folders
- CSV and Excel over HTTP(S) and SFTP
- XML over SFTP
- REST APIs with JWT
- Several sources at once, merged by UPC

Each source type has its own strategy; credentials are picked per supplier.
