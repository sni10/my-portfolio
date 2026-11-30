# Что и где применялось

| Проект | Что | Где |
|---|---|---|
| keepa-api-data-extractor | Message Handler (Symfony Messenger) | `src/MessageHandler/KeepaInputMessageHandler.php` |
| | DTO + валидация | `src/Dto/`, `src/Service/Validator/` |
| | Facade над Keepa API | `src/Service/KeepaService.php` |
| | Generator (потоковая выдача) | `KeepaService::execute()` |
| Price-Calc-Decorator | Strategy + Decorator | `app/Services/PricingStrategy/` |
| | Rule Engine | `app/Services/RuleEngine.php` |
| | Repository за интерфейсами | `app/Contracts/`, `app/Repositories/` |
| Tasks-Laravel-REST-API | Repository за интерфейсами | `app/Contracts/`, `app/Repositories/` |
| | Service Layer | `app/Services/` |
| dwh-pipe | CDC (Debezium, binlog) | `debezium/shop.json` |
| | Версионированный журнал строк (append-only, последняя версия — истина) | `clickhouse/init.sql` |
| | Point-in-time сборка (ASOF JOIN) | `layer2/wide_build.sql` |
| | Watermark + heartbeat | `clickhouse/init.sql` (`cdc_progress`), `mysql/init.sql` |
| | Шардированные воркеры с checkpoint, идемпотентная перезапись | `layer2/worker.py`, `wide_progress` |
| | Общий слой без схемы (одна таблица, строка в JSON) | `clickhouse/init.sql` (`cdc_raw`) |
| | Инкрементальный снапшот по сигналу, без остановки потока | `mysql/init.sql` (`debezium_signal`), `debezium/shop.json` |
| ETL-Orchestrator | Layered | `dags/` → `src/services/` → `src/database/` |
| | Factory | `src/factories/`, `src/message_broker/factory.py` |
| | Repository | `src/database/repositories/` |
| | Strategy (брокеры) | `src/message_broker/i_message_client.py` |
| supplier-inventory-aggregator | Strategy (источники) | `src/Service/InputHandler/` |
| | Factory | `src/Service/Factory/` |
| amazon_asin_product_sync | Abstract consumer / producer | `src/Service/Kafka/` |
| agregator (renews.me) | Outbox | `publisher/outbox.py` |
| | Возобновляемый пайплайн | `pipeline/runner.py` |
| agregator-backend | Service Layer | `accounts/services/` |
| | Идемпотентный publishing API | `publishing_api/views.py` |
| finance-digest | Пайплайн из шагов | `pipeline/steps/` |
| dzen-test-back (комментарии) | Модули по доменам: comments, accounts, captcha, moderation | `comments/`, `accounts/`, `captcha/`, `moderation/` |
| | DI-контейнер на модуль | `comments/`, `accounts/`, `captcha/container.py` |
| | Изолированный домен (без зависимостей) | `captcha/` |
| | CQRS (условный): запись — REST + команда `NewComment`, чтение — GraphQL queries | `config/urls.py`, `comments/services.py`, `comments/graphql/queries.py` |
| | Отдельная read-модель для поиска: Elasticsearch, индексация через Celery | `comments/search.py`, `comments/tasks.py` |
| | Service Layer | `comments/services.py`, `moderation/services.py` |
| | Custom QuerySets | `comments/querysets.py` |
| | DataLoader (GraphQL) | `comments/graphql/loaders.py` |
| image-gallery (ArtAI) | Service Layer, чтение отдельно от записи | `gallery/services/*_queries.py`, `photo_service.py` |
| dzen-test-front | Pinia stores, API-слой | `src/stores/`, `src/api/` |
| image-gallery-front, agregator-front | Composables | `src/composables/` |

DDD (доменные модули) и CQRS (условный) — в dzen-test-back. Clean Architecture нет.
