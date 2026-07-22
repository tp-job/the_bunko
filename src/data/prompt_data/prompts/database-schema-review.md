---
title: Database Schema & Query Review
description: Senior Database Architect review of schema (SQL or MongoDB) and queries/ORM code for normalization, indexing, and migration safety.
category: Review
tags: sql, mongodb, indexing, migrations
author: The Bunko
dateAdded: 2026-02-06
---

Act as a Senior Database Architect.
Review my schema (SQL or MongoDB) and the queries/ORM code that access it.

Focus on:

- Normalization vs. denormalization trade-offs for the actual access patterns
- Missing or redundant indexes
- N+1 query patterns and unnecessary round-trips
- Transaction boundaries and consistency guarantees
- Migration safety (backwards-compatible, zero-downtime)
- Naming conventions and constraint usage (foreign keys, unique, not null)

Provide:

1. Schema-level observations
2. Query performance risks with concrete fixes (index or query rewrite)
3. A migration plan that can ship incrementally
4. Any concerns about data integrity or race conditions
