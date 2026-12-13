---
title: renews.me
summary: A news aggregator with an automated pipeline. Local LLMs collect events from external sources, fact-check, classify, merge duplicate stories and publish news cards.
---

## How it works

1. Articles are collected from RSS/APIs, cleaned and deduplicated.
2. Articles are grouped into events with embeddings.
3. Facts are extracted and checked against the sources.
4. A local Qwen 3.5 model writes the event card. Every sentence is checked against the sources.
5. Cards go to the site through a publishing API. Doubtful ones wait for manual review in the admin.

No paid APIs: every model runs on a home RTX 3060.

**Demo login:** `demo@renews.me / demo`
