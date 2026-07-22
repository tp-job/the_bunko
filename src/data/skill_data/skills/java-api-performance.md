---
name: java-api-performance
description: Java Spring Boot backend API performance optimization. Use when writing, reviewing, or refactoring Java/Spring Boot code to fix slow APIs, memory issues, or database inefficiencies — N+1 queries, indexing, pagination, caching, async processing, and connection pooling (HikariCP).
---

# Spring Boot API Performance

Ordered by how often each one is the actual cause of a slow endpoint.

## 1. N+1 queries

The single most common cause. One query for the parent, then one per child.

```java
// BAD — 1 + N queries
List<Order> orders = orderRepository.findAll();
orders.forEach(o -> o.getItems().size()); // lazy load fires per order

// BETTER — one query
@Query("SELECT DISTINCT o FROM Order o LEFT JOIN FETCH o.items WHERE o.status = :status")
List<Order> findWithItems(@Param("status") Status status);
```

Detect it: set `spring.jpa.show-sql=true` in a test and count the statements, or
add `datasource-proxy` and fail the build over a threshold. Use `@EntityGraph`
for reusable fetch plans; never `FetchType.EAGER` on a collection.

## 2. Missing indexes

Every column in a `WHERE`, `JOIN`, or `ORDER BY` needs an index. Composite index
column order follows equality-first, then range.

```sql
CREATE INDEX idx_orders_customer_created ON orders (customer_id, created_at DESC);
```

Verify with `EXPLAIN ANALYZE` — a `Seq Scan` on a large table is the finding.

## 3. Unbounded result sets

Never return an entire table. Every list endpoint is paginated, with a hard cap.

```java
Page<OrderDto> list(@PageableDefault(size = 20) Pageable pageable) {
    return orderRepository.findAllProjected(pageable);
}
```

Use keyset (cursor) pagination for deep pages — `OFFSET 100000` scans and discards
100 000 rows.

## 4. Fetching entities when you need fields

Project into a DTO or interface. Loading a full entity graph to return three
fields wastes I/O, memory, and dirty-checking time.

```java
public interface OrderSummary { Long getId(); String getStatus(); BigDecimal getTotal(); }
List<OrderSummary> findByCustomerId(Long customerId);
```

## 5. Caching the wrong things

- Cache what is expensive and slow-changing: reference data, computed aggregates.
- Never cache user-specific data in a shared, unkeyed cache.
- Always set a TTL and a max size; an unbounded cache is a memory leak.

```java
@Cacheable(value = "productsByCategory", key = "#categoryId")
List<Product> findByCategory(Long categoryId);
```

Evict on write with `@CacheEvict`, not on a timer alone.

## 6. Blocking on independent work

```java
CompletableFuture<A> a = service.loadA();   // @Async
CompletableFuture<B> b = service.loadB();
CompletableFuture.allOf(a, b).join();
```

Define your own `TaskExecutor` — the default `SimpleAsyncTaskExecutor` creates an
unbounded thread per task.

## 7. Connection pool sizing

Bigger is not faster. Start at `cores * 2 + effective_spindles`, usually 10–20.

```yaml
spring.datasource.hikari:
  maximum-pool-size: 15
  connection-timeout: 3000
  leak-detection-threshold: 20000
```

Pool exhaustion presents as timeouts, not slow queries — check
`hikaricp.connections.pending` before blaming the database.

## 8. Transaction scope

`@Transactional` methods hold a connection for their whole duration. Never make
an HTTP call inside one. Keep transactions to the database work, and use
`readOnly = true` for queries so Hibernate skips dirty checking.

## 9. Serialization

- Return DTOs, never entities — lazy proxies serialized by Jackson trigger extra
  queries or throw.
- Disable `open-in-view` (`spring.jpa.open-in-view=false`); it hides N+1 problems
  by keeping the session open through rendering.

## Measure, don't guess

Add Micrometer + Actuator, then look at `http.server.requests` percentiles (p95/p99,
not the mean) and `hikaricp.connections.*` before changing anything. Profile with
async-profiler under realistic load.
