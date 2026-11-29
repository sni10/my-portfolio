---
title: Tasks Laravel REST API
summary: "REST API для совместной работы: задачи, комментарии, команды и участники. Sanctum с access и refresh токенами, слои сервис → репозиторий."
stack: [PHP 8.2, Laravel 11, Sanctum, MySQL, Redis, Docker]
kind: github
repos: https://github.com/sni10/Tasks-Laravel-REST-API-examples
order: 6
---

## Возможности

- Задачи: создание, просмотр, изменение, удаление
- Комментарии к задачам
- Команды и управление участниками
- Регистрация, вход, обновление и отзыв токенов (Sanctum)

Слои: контроллер → сервис → репозиторий за интерфейсами. Unit- и feature-тесты.
