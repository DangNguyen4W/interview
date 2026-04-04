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
I separated state by source of truth.

For me, server state is data that comes from the backend and can change outside the current screen or even outside the current device. In this project, examples were wallet balance, transaction list, package status, and investment data.

Client state is local UI state that exists only to support user interaction on the current client. Examples were modal open state, selected tab, form input, filter values, and some temporary UI flow state.

I used TanStack Query for server state because it gave me caching, invalidation, background refetch, and better control for async data that depends on the server. I used Zustand for client state because it was simple, lightweight, and good for local shared state without mixing it into server data flow.

I chose this boundary because these two state types have different behavior. Server state needs sync, refetch, and freshness control. Client state needs fast local updates and simple ownership. If we mix them together, the code becomes harder to reason about, and it is easier to create stale data bugs or unnecessary rerenders.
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
