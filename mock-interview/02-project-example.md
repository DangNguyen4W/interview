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
One of my main projects was a crypto investment platform where users could invest and manage their assets through flows like deposit, withdrawal, transfer, and swap.

In that project, I was responsible for setting up the frontend codebase, defining the frontend structure and data flow, and building the core investment flows.

One of the main technical challenges was keeping transaction status and asset balances consistent on the UI. In this kind of product, transaction updates are asynchronous and a single action can affect multiple parts of the interface at the same time.

My approach was to treat the server as the source of truth for money-related data. I used Ably over WebSocket for realtime transaction events, updated the visible transaction state, and then invalidated related queries like transaction history and asset balances through TanStack Query so the UI could reconcile with fresh server data.

That gave us a more reliable realtime flow and reduced cases where transaction status and balances became temporarily inconsistent on the frontend.
```

## Why This Answer Is Better

- It is structured.
- It shows system thinking.
- It clearly names your decisions.
- It shows business risk awareness.
- It explains why the problem was hard, not just which tools were used.

## Key Points To Remember

- Do not explain more than one project.
- Do not spend too much time on feature names.
- Focus on one hard technical problem.
- Name decisions that were really yours.
