---
title: Keepa API Data Extractor
summary: "Воркер Symfony Messenger: по запросу «бренд + период» ищет товары в Keepa с учётом лимитов токенов и публикует каждый ASIN в RabbitMQ."
stack: [PHP 8.3, Symfony 7.2, Messenger, Keepa API, RabbitMQ, Docker]
kind: github
repos: https://github.com/sni10/keepa-api-data-extractor
order: 4
---

## Как работает

1. Берёт из RabbitMQ запрос «бренд + период» и проверяет его.
2. Постранично ищет товары в Keepa Product Finder. Следит за токенами Keepa: ждёт их восстановления и повторяет запросы.
3. Публикует каждый найденный ASIN с UPC / EAN в выходную очередь по одному, без накопления в памяти.
