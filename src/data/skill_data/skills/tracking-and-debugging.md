---
name: tracking-and-debugging
description: Structured logging, tracing, and systematic debugging for production systems. Use when adding observability to a service, chasing a bug that only happens in production, deciding what to log, or setting up error monitoring and alerts.
---

# Tracking and Debugging

## Structured logs

Log objects, not sentences. A grep-able string is useless at volume; a queryable
field is not.

```ts
// BAD
console.log(`Order ${id} failed for user ${userId}: ${err.message}`)

// BETTER
logger.error({ event: 'order.failed', orderId: id, userId, err }, 'order failed')
```

Every log line carries:

- `event` — a stable dotted name you can chart and alert on
- a correlation id (request id / trace id) propagated across service calls
- the identifiers needed to find the affected record
- the error object itself, so the stack survives

Never log secrets, tokens, passwords, card numbers, or full PII. Redact at the
logger with a field allowlist, not at each call site — call-site redaction is
always forgotten once.

## Levels

| Level | Use for |
| --- | --- |
| `error` | Something failed and a human should know |
| `warn` | Degraded but handled — retry succeeded, fallback used |
| `info` | Business events: created, paid, deployed |
| `debug` | Developer detail, off in production by default |

If everything is `error`, nothing is. Alert on `error` only.

## Tracing

Instrument with OpenTelemetry and propagate context across every boundary
(HTTP headers, queue message attributes). A trace answers "where did the 3
seconds go" in one view; logs alone never will.

Span the things that can be slow: database calls, external APIs, queue publishes,
cache misses. Record the identifiers as span attributes.

## Metrics

Track the four that matter for any service: request rate, error rate, duration
(p50/p95/p99), and saturation (queue depth, pool utilization).

Always look at percentiles. A mean latency of 200 ms hides a p99 of 8 seconds,
and the p99 is what users complain about.

## Debugging method

Guessing is the slow path. Work the loop:

1. **Reproduce.** Find the smallest reliable trigger. If it only happens in
   production, reproduce it from a trace, not from intuition.
2. **Establish the facts.** What is the actual input, the actual output, and the
   expected output? Write them down.
3. **Bisect.** Halve the search space each step — by code (`git bisect`), by
   layer (does the API return the right thing?), or by data (which record fails?).
4. **Form one hypothesis.** State what you expect to see if it is true.
5. **Test it.** One change at a time. Two changes at once means you learn nothing
   from the result.
6. **Fix the cause, not the symptom.** A null check that hides why the value was
   null moves the bug rather than removing it.
7. **Add the regression test** that would have caught it, and the log line or
   metric that would have made it obvious.

## Production-only bugs

The difference is almost always one of: environment variables, data shape,
concurrency, clock/timezone, caching, or scale. Compare those six between
environments before touching code.

## Error monitoring

- Report unhandled rejections and uncaught exceptions to a monitor, with the
  release version and the correlation id attached.
- Group by fingerprint, and set alerts on new issues and on rate spikes — not on
  raw volume.
- Source maps uploaded per release, or every stack trace is minified noise.

## Review checklist

- [ ] Every log line is structured and carries a correlation id
- [ ] No secrets or PII reachable in logs
- [ ] Errors reported to a monitor with release + trace context
- [ ] Latency tracked at p95/p99, not mean
- [ ] Each fixed bug left behind a test and an observability improvement
