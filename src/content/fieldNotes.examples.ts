import type { FieldNote } from "./fieldNotes";

// Only enabled by VITE_FIELD_NOTES_DEMO=true during local development.
// These are illustrative learning examples, never personal work history.
export const exampleFieldNotes: FieldNote[] = [
  {
    slug: "retry-paradox",
    title: "The retry paradox",
    date: "2025-08-12",
    category: "System Design",
    summary: "Retries can make a transient failure survivable. Without a budget and a little context, they can also turn one slow dependency into a much louder outage.",
    minutes: 5,
    body: `**Private layout sample.** This is an illustrative systems note, not a report of personal work or a published Field Note. A ==bounded retry== is the point to keep visible; ordinary bold stays separate. Inline \`==code stays literal==\` is left alone.

> **Quick answer.** Retry only when the operation is safe to repeat, the failure may be temporary, and the next attempt still fits inside a fixed time and attempt budget.

## The loop people actually see

A request times out. The client tries again. If the first request was still running, both attempts may now be doing the same work. Add a few layers of clients and queues and a small slowdown gets amplified into a pile of duplicate traffic.

![A request enters a service, meets a temporary timeout, and makes one bounded retry before returning a result.](notes/retry-paradox-flow.svg "A retry is useful only while the shared budget has room.")

### Keep the retry budget visible

An attempt count is easier to reason about when it travels with a deadline. The deadline gives the whole operation a stopping point; the budget prevents each layer from inventing another round.

## Put a boundary around the retry

Before retrying, check three things:

- The operation is idempotent, or has a stable idempotency key.
- The error is plausibly temporary rather than a validation or permission failure.
- There is enough time left for another attempt and a useful response.

The safe path is ordered, too:

1. Carry the original deadline forward.
2. Check whether this operation can be repeated safely.
3. Return the result or stop when the budget is spent.

## A small policy sketch

This illustrative TypeScript keeps the limits explicit. It does not include a transport or production retry library.

\`\`\`ts
// ## A fenced heading stays code, not a TOC entry
type RetryState = { attempts: number; deadlineMs: number };

function mayRetry(state: RetryState, nowMs: number, retryable: boolean) {
  return retryable && state.attempts < 2 && nowMs < state.deadlineMs;
}
\`\`\`

## Two defaults, two outcomes

| Choice | What it protects | What to watch |
| --- | --- | --- |
| Bounded attempts | Caps repeated work | A final failure still needs a clear response |
| Shared deadline | Keeps total waiting finite | Leave time to return a useful result |
| Jittered delay | Spreads synchronized retries | Keep the delay inside the same budget |

## Make the next step legible

When the budget ends, stop retrying and return a stable error with a request identifier. A service may use a temporary response such as [HTTP 503](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503), but the caller still needs to know whether retrying is safe and what to do next.

### One rule to keep

Retries should absorb a small, temporary failure. They should not hide a permanent one, multiply the work, or leave a caller waiting without an end.

## A calmer failure path

The paradox has a plain answer: reliability comes from bounded retries plus an honest stop condition. More attempts alone are just more attempts.

## When the call fails

Use the same request identifier when inspecting the result.

## When the call fails

Keep the fallback explicit; repeated headings still need distinct, stable links.`,
    sources: [],
  },
  {
    slug: "operational-complexity",
    title: "Designing a calmer path through operational complexity",
    date: "2025-06-18",
    category: "System Design",
    summary: "A sample note on making the next useful action clear in a noisy workflow.",
    minutes: 6,
    body: `**Demo content for layout and interaction testing.** This general design exercise makes no claim about Satya's unpublished work.

## Start with signals, not screens

When a workflow is busy, adding another dashboard rarely makes the next decision clearer. Begin with the signals that change a person's action: what is blocked, what moved, and what is waiting on them.

Then keep the interface close to the work. A short summary, an explicit owner, and a timestamp can make progress easier to trust without asking people to learn another visual language.

## Keep state legible

Useful status has a source and a consequence. It should help someone decide whether to retry, investigate, or continue. This pattern is illustrative pseudocode, not production code.

\`\`\`ts
// Demo only: illustrative status mapping
function nextStep(job: Job) {
  if (job.state === "blocked") return "Review dependency";
  if (job.state === "running") return "Check progress";
  return "View result";
}
\`\`\`

## A small example

Consider a queue that reports both its current state and the last meaningful change. This leaves the user with a useful next step even while the system is doing work. See [the sample background-job note](/notes/reliable-background-jobs).`,
    sources: [{ label: "Sample cross-reference: reliable background jobs", noteSlug: "reliable-background-jobs" }],
  },
  {
    slug: "reliable-background-jobs",
    title: "What a reliable background job owes its users",
    date: "2025-04-04",
    category: "Cloud & Infrastructure",
    summary: "A sample note about retries, visibility, and honest status.",
    minutes: 4,
    body: `**Demo content for layout and interaction testing.** This example is not a report of personal project work.

## Make progress observable

An asynchronous task needs a stable identity, a current state, and a clear explanation of what happens next. Retries should be bounded, visible, and safe to repeat.

## Treat failure as a state

Separate a temporary dependency error from an invalid request. Give the user a safe recovery action and keep internal credentials and infrastructure details out of the response.

## Keep the contract small

A background job can be represented by a status, a timestamp, and an optional result link. Extra fields should earn their place by helping a person make a decision.`,
    sources: [{ label: "Sample cross-reference: operational complexity", noteSlug: "operational-complexity" }],
  },
  {
    slug: "small-consequential-interfaces",
    title: "Small interfaces for consequential decisions",
    date: "2025-02-12",
    category: "Builds",
    summary: "A sample note about giving people context at the moment it matters.",
    minutes: 5,
    body: `**Demo content for layout and interaction testing.** This is a generic learning example, not a personal log.

## Put context next to the choice

People make better decisions when the relevant context appears beside the action. A concise explanation, a reversible default, and a visible consequence can reduce avoidable mistakes.

## Make the next step predictable

Use familiar language, show the current state, and keep the action label specific. Small details can make a complex workflow feel easier to understand.`,
    sources: [],
  },
];
