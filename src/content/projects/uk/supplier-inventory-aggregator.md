---
title: Supplier Inventory Aggregator
summary: "Kafka-консьюмер: забирає прайси та залишки постачальника з 8 типів джерел (Google Sheets / Drive, CSV / Excel по HTTP і SFTP, XML, REST), нормалізує і публікує в Kafka."
---

## Як працює

Отримує з Kafka завдання «постачальник + джерело», забирає прайс і залишки, перейменовує колонки за правилами з повідомлення і публікує рядки назад у Kafka.

## Джерела

- Google Sheets і теки Google Drive
- CSV і Excel по HTTP(S) та по SFTP
- XML по SFTP
- REST API з JWT
- Кілька джерел одразу, склеєних за UPC

Під кожен тип джерела — своя стратегія, доступи беруться за постачальником.
