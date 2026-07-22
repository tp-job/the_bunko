---
name: data-analyze
description: Exploratory data analysis and reporting with pandas and SQL — profiling, cleaning, aggregation, and honest interpretation. Use when handed a new dataset, investigating a metric change, validating an analysis before sharing, or turning raw data into a summary someone will act on.
---

# Data Analysis

## Profile before you analyze

Never chart a column you haven't inspected. First pass, every time:

```python
df.shape, df.dtypes
df.isna().mean().sort_values(ascending=False)   # null rate per column
df.describe(include='all').T
df.duplicated().sum()
for c in df.select_dtypes('object'): print(c, df[c].nunique(), df[c].unique()[:5])
```

What you are looking for:

- Null rates — a column that is 60% null cannot carry a conclusion
- Duplicates — and whether they are real or a join artifact
- Sentinel values masquerading as data: `-1`, `0`, `9999`, `1970-01-01`, `"N/A"`
- Type mismatches: numbers stored as strings, dates as objects
- Distribution shape — a mean without a distribution is a trap

## Clean deliberately

Every cleaning decision is an assumption. Write it down.

- Don't drop nulls by default. Ask why they're missing — missing-at-random and
  missing-because-the-feature-didn't-exist-yet lead to opposite conclusions.
- Cast dates with an explicit format and a timezone. Mixed timezones silently
  shift day-level aggregates.
- Handle outliers by investigating them first. An outlier is often the most
  interesting row, not noise.

## Aggregate honestly

- Report the distribution, not just the mean. Median and p90 alongside it.
- Always show the denominator. "Conversion up 40%" from 5 to 7 users is nothing.
- Segment before concluding — Simpson's paradox is common in real product data.
- Compare like periods: week over week for weekly seasonality, year over year for
  annual.

```sql
SELECT date_trunc('week', created_at) AS week,
       count(*)                        AS orders,
       count(DISTINCT customer_id)     AS customers,
       percentile_cont(0.5) WITHIN GROUP (ORDER BY total) AS median_total
FROM orders
WHERE created_at >= now() - interval '12 weeks'
GROUP BY 1 ORDER BY 1;
```

## Investigating a change

When a metric moves, work the decomposition rather than guessing:

1. Is it real, or an instrumentation/pipeline change? Check the collection layer
   first — most "drops" are tracking bugs.
2. Is it the whole population or one segment? Split by platform, region, plan,
   cohort, and version.
3. Is it rate or volume? A conversion drop with flat conversions means traffic
   changed, not the product.
4. When exactly did it start? A sharp step is a release or an outage; a slow drift
   is behavioural or seasonal.

## Before sharing

- [ ] Row counts sanity-checked at each join — a join that multiplies rows is the
      most common silent error
- [ ] Filters stated explicitly (date range, excluded test accounts, segment)
- [ ] Every number reproducible from committed code, not from a manual step
- [ ] Correlation not described as causation
- [ ] Uncertainty stated: sample size, confidence, known gaps
- [ ] A stakeholder could act on the summary without reading the appendix

## Presentation

Lead with the answer, then the evidence, then the method. Charts follow the
question: trend over time is a line, comparison across categories is a bar,
composition is a stacked bar — not a pie with nine slices. Label axes, start bar
charts at zero, and never use a dual axis to imply a relationship.
