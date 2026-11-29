---
title: Price Calc Decorator
summary: "An order pricing REST API: category, region, seller and volume discounts stack as a decorator chain (Strategy + Decorator)."
---

## How the price is calculated

The base price goes through a decorator chain:

1. Category discount
2. Region discount
3. Personal seller discount
4. Volume discount — a conditional rule from the DB

A new rule is a new decorator class; existing code stays untouched. Works for any configurable product: windows, cars, furniture, PCs.

API: sign-up and login (access + refresh tokens), order CRUD, price calculation with the list of applied rules.
