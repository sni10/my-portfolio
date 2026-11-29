---
title: Amazon ASIN Product Sync
summary: "Определяет ASIN по UPC / EAN / GTIN через Amazon SP-API и синхронизирует результат между Kafka и Google Sheets."
stack: [PHP 8.3, Symfony 6.4, Amazon SP-API, Google Sheets API, Kafka, Docker]
kind: github
repos: https://github.com/sni10/amazon_asin_product_sync
order: 3
---

## Что делает

- Читает UPC из Kafka, ищет товары в Amazon SP-API и публикует ASIN, название, бренд и маркетплейс.
- Сохраняет найденные ASIN в Google Sheets.
- Отправляет очищенные строки из Google Sheets обратно в Kafka без дублей по поставщику, UPC и ASIN.

Три процесса работают постоянно под supervisord.
