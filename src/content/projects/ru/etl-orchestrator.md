---
title: ETL-Orchestrator
summary: "ETL на Apache Airflow, где каждый DAG — только конфиг: инкрементальная выгрузка PostgreSQL в Kafka / RabbitMQ / Redis и upsert обратно."
stack: [Python, Apache Airflow, Celery, PostgreSQL, Kafka, RabbitMQ, Redis, Docker]
kind: github
repos: https://github.com/sni10/ETL-Orchestrator
order: 1
---

## Как работает

- **Выгрузка** — инкрементально читает таблицу PostgreSQL по колонке версии и батчами отправляет в брокер, не переполняя очередь.
- **Загрузка** — читает сообщения из брокера и делает upsert в целевую таблицу.
- **Статистика** — ежедневные отчёты и health-check, логи и ошибки в Slack.

Каждый DAG — только словарь настроек: источник, цель, JOIN-ы, условия, фильтры. Вся логика — в общих сервисах.

Потоки: прайсы поставщиков (EDI), Keepa, UPC → ASIN, локальные листинги, новые бренды и ключевые слова.
