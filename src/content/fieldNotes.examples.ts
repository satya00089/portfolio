import type { FieldNote } from "./fieldNotes";

// Only enabled by VITE_FIELD_NOTES_DEMO=true during local development.
// These are illustrative learning examples, never personal work history.
export const exampleFieldNotes: FieldNote[] = [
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
