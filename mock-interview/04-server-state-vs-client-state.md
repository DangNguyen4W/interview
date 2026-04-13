# 04. Server State Vs Client State

## Interview Question

`How did you separate server state and client state in that project, and why did you choose that boundary?`

## What The Interviewer Wants To Check

- Do you really understand the difference between server state and client state?
- Can you define a clean state boundary?
- Are your tool choices based on system behavior, not personal preference?

## Your Answer

```text
The server state is data in database system and it is synced from any device, another case, client stae only exist in client such as form input, modal status...so we should seprate theme, I use Tanstack query to manage server state, so I can caching, invalidate, pagination, infinity fetching, and I also use persist plugin to store prefetch data to quick display on the UI. I use Zustand to manage the client state to optimize rendering and for simple to code
```

## Feedback On Your Answer

Your answer had the correct direction, but it still needs to be sharper.

What you did right:

1. You correctly separated server state from local UI state.
2. You gave clear examples like form input and modal status.
3. You explained the tool mapping: TanStack Query for server state, Zustand for client state.

What was weak:

1. The definition was still too loose. "data in database system" is not enough.
2. You focused too much on library features like pagination and caching, but not enough on the real reason for the boundary.
3. "Zustand to optimize rendering" is too vague. The interviewer may ask "how exactly?"
4. You did not explain what would go wrong if these state types were mixed together.

## Strong Sample Answer

```text
In that project, the source of truth for transaction status and asset balance was always the server.

I treated TanStack Query cache as a synchronized local copy for rendering, not as the final truth. I also treated Ably realtime events as signals that something changed, not as the final state itself.

I chose that boundary because in a fintech product, balance and transaction data are very sensitive. If the frontend trusts cache or optimistic updates too much, the UI can show the wrong balance or the wrong transaction status even for a short time, and that is already a user trust and business correctness problem.

So the rule was simple: the server confirms the real state, the cache helps render and refetch, and realtime events help trigger reconciliation.
```

## Why This Answer Is Better

- It uses "source of truth" as the main mental model.
- It explains behavior, not only tool features.
- It shows the failure of bad state boundaries.

## Key Points To Remember

- Separate state by source of truth.
- Server state can change outside your component.
- Client state exists to support current UI interaction.
- Wrong boundaries create stale data bugs and messy ownership.
