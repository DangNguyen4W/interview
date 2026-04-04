# 02. Project Example

## Interview Question

`Pick one project from your CV and explain the product, your responsibility, the main technical challenge, and which decisions were yours.`

## What The Interviewer Wants To Check

- Did you really own the project, or did you only implement tickets?
- Can you explain a project in a clear structure?
- Do you understand technical decisions and trade-offs?

## Feedback On Your Answer Direction

For this question, many candidates fail because:

1. They describe the whole project without focus.
2. They only list features.
3. They say "I did architecture" but cannot name real decisions.

The correct mental model is:
- product
- role
- hard problem
- your decision
- result

## Strong Sample Answer

```text
Sure. I will use my crypto investment platform project as an example.

The product was a fintech web app for investment, wallet balance, deposit, withdrawal, transfer, and swap. It also had package purchase and profit tracking features.

My role was the primary frontend engineer. I was responsible for frontend architecture, state design, and feature delivery from start to finish. I worked closely with the backend team and BA to turn business rules into UI flows.

The main technical challenge was data correctness. This was a financial product, so wrong balance or wrong transaction status was a serious problem. We also had realtime updates, so the UI had to stay correct across sessions and after user actions.

My key decisions were about state boundaries and update strategy. I used TanStack Query for server state, Zustand for client state, and I kept balance-related data server-authoritative. I did not use optimistic updates for critical money flows, because fast UI is less important than correct UI in this case. I also designed strict query invalidation rules after deposit, withdrawal, transfer, and swap actions.

The result was a more stable investment flow and better consistency for wallet and transaction data.
```

## Why This Answer Is Better

- It is structured.
- It shows system thinking.
- It clearly names your decisions.
- It shows business risk awareness.

## Key Points To Remember

- Do not explain more than one project.
- Do not spend too much time on feature names.
- Focus on one hard technical problem.
- Name decisions that were really yours.
