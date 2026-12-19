# Open questions before shipping unconfirmed claims

The current site deliberately omits or neutralizes the items below. Each needs a direct
confirmation from the site owner (with the exact method or figure) before it can be
published. Until then, the safe wording described here is what ships.

## 1. Measurement methods

- **Unconfirmed copy:** "load test" as the source of the +30% API throughput figure.
- **Unconfirmed copy:** "p95" as the source of the −150ms response latency figure.
- **Unconfirmed copy:** "thread-dump review" as the validation method for the
  request-thread blocking claim.
- **Unconfirmed copy:** "load test", "p95" and "thread-dump review" in any metric note.
- **Ships instead:** only the verified figures (+30% throughput, −150ms latency, 2x faster
  reports, −40% integration time, −80% manual data-handling effort), each labelled
  "measured by the owner on the project". No measurement method is named.
- **Question for owner:** were these figures produced by a load test, a p95 percentile
  measurement, a thread-dump review, or another method? Should that method be named on
  the site?

## 2. Async worker count

- **Unconfirmed copy:** "4 async worker threads" (and any rendering of that count as
  "4 parallel lanes" or "4 threads").
- **Ships instead:** the diagram and copy describe parallel async lanes and batch
  processing without a thread count. The verified outcome figures are shown with the
  neutral label above.
- **Question for owner:** how many async workers were configured, and should that count
  be published?

## 3. Request-thread blocking claim

- **Unconfirmed copy:** "Zero request-thread blocking" (metric tile, case study copy,
  graphic labels and experience bullets).
- **Ships instead:** factual descriptions of the asynchronous `@Async` notification hub
  and the in-memory STOMP broker fan-out. No "zero blocking" or "no blocking" claim is
  made, and the graphic shows a separate orders and billing lane without asserting a
  blocking metric.
- **Question for owner:** can "zero request-thread blocking" be substantiated and
  reproduced? If yes, with what evidence?

## Additional guardrails already applied

- Case Study 3 verification is stated as "static grep plus peer review", never "pentest".
- Atlas is labelled personal work and carries no performance metrics.
- No AWS certification is claimed. AWS S3 and AWS Parameter Store appear only as tools.
- React is not listed as a professional skill; it appears only in the Atlas personal
  project stack and as the portfolio build tool.
- No end-client names are used anywhere.
