---
title: Amazon ASIN Product Sync
summary: "Визначає ASIN за UPC / EAN / GTIN через Amazon SP-API і синхронізує результат між Kafka та Google Sheets."
---

## Що робить

- Читає UPC з Kafka, шукає товари в Amazon SP-API і публікує ASIN, назву, бренд і маркетплейс.
- Зберігає знайдені ASIN у Google Sheets.
- Відправляє очищені рядки з Google Sheets назад у Kafka без дублів за постачальником, UPC і ASIN.

Три процеси працюють постійно під supervisord.
