---
title: Keepa API Data Extractor
summary: "A Symfony Messenger worker: searches Keepa for a brand and period within token limits and publishes every ASIN to RabbitMQ."
---

## How it works

1. Takes a "brand + period" request from RabbitMQ and validates it.
2. Searches Keepa Product Finder page by page, watching Keepa tokens: it waits for them to refill and retries.
3. Publishes every found ASIN with UPC / EAN to the output queue one by one, without holding them in memory.
