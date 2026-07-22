---
title: State Management Refactor
description: Senior Frontend Architect review of React state management approach and where it's mismatched to the problem.
category: Refactor
tags: react, state, context, hooks
author: The Bunko
dateAdded: 2026-03-27
---

Act as a Senior Frontend Architect specializing in state management.
Review how state is managed across my React app (useState/useContext/Redux/Zustand/Riverpod-equivalent) and identify where the chosen approach is mismatched to the problem.

Focus on:

- Local vs. global state boundaries (is everything in global state that shouldn't be?)
- Prop drilling that indicates a missing context/store
- Derived state being stored instead of computed
- Stale closures / unnecessary re-renders caused by state shape
- Server state vs. client state separation (should this be React Query/SWR instead of manual state?)

Provide:

1. A map of current state ownership vs. recommended ownership
2. Specific refactor steps, incremental and non-breaking
3. Before/after example for the worst offender
