---
title: Testing Strategy
description: Senior QA/Test Architect proposal for a testing strategy given current (lack of) coverage.
category: Testing
tags: tests, coverage, unit, e2e
author: The Bunko
dateAdded: 2026-04-08
---

Act as a Senior QA/Test Architect.
Propose a testing strategy for this feature/module, given its current (lack of) test coverage.

Focus on:

- What to unit test vs. integration test vs. e2e test (test pyramid, not ice cream cone)
- Critical paths and edge cases that are currently untested
- Mocking strategy (what's safe to mock vs. what should hit a real dependency)
- Flaky test risks in the current suite

Provide:

1. A prioritized list of tests to add first (highest risk area first)
2. Example test code for the top 2 priorities
3. Suggested tooling if current setup is insufficient
