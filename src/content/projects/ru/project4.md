---
title: renews.me
summary: Новостной агрегатор c автоматическим пайплайном. Локальные LLM собирают события из внешних источников, фактчекинг, класификация, мерж смысловых дублей и публикация карточек новостей.
images:
  - /media/project4/img.png
  - /media/project4/img_1.png
  - /media/project4/img_2.png
stack: [Python, DRF, PostgreSQL, pgvector, OpenAPI, Vue 3 SSR, Tailwind, Docker, CI/CD]
url: https://renews.me/
repos:
  - https://github.com/sni10/agregator
  - https://github.com/sni10/agregator-backend
  - https://github.com/sni10/agregator-front
api:
  - https://api.renews.me/api/docs/#/
order: 4
---

## Как работает

1. Сбор статей из RSS/API, очистка, удаление дублей.
2. Группировка статей по событиям через embeddings.
3. Извлечение фактов и сверка с источниками.
4. Карточка события пишется локальной моделью Qwen 3.5. Каждое предложение проверяется по источникам.
5. Публикация на сайт через publishing API. Сомнительные материалы попадают на ручную проверку в админке.

Без платных API: все модели работают на домашней RTX 3060.

**Демо-вход:** `demo@renews.me / demo`
