---
title: Supplier Inventory Aggregator
summary: "Kafka-консьюмер: забирает прайсы и остатки поставщика из 8 типов источников (Google Sheets / Drive, CSV / Excel по HTTP и SFTP, XML, REST), нормализует и публикует в Kafka."
stack: [PHP 8.2, Symfony 7.1, Kafka, Google Sheets API, SFTP, REST, Docker]
kind: github
repos: https://github.com/sni10/supplier-inventory-aggregator
order: 2
---

## Как работает

Получает из Kafka задание «поставщик + источник», забирает прайс и остатки, переименовывает колонки по правилам из сообщения и публикует строки обратно в Kafka.

## Источники

- Google Sheets и папки Google Drive
- CSV и Excel по HTTP(S) и по SFTP
- XML по SFTP
- REST API с JWT
- Несколько источников сразу, склеенные по UPC

Под каждый тип источника — своя стратегия, доступы берутся по поставщику.
