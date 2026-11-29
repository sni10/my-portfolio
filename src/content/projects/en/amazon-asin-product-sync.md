---
title: Amazon ASIN Product Sync
summary: "Resolves ASINs by UPC / EAN / GTIN via Amazon SP-API and syncs the results between Kafka and Google Sheets."
---

## What it does

- Reads UPCs from Kafka, looks the products up in Amazon SP-API and publishes ASIN, title, brand and marketplace.
- Saves the found ASINs to Google Sheets.
- Sends cleaned rows from Google Sheets back to Kafka, without duplicates by supplier, UPC and ASIN.

Three processes run continuously under supervisord.
