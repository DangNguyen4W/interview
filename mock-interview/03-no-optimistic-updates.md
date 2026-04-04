# 03. No Optimistic Updates In Financial Flows

## Interview Question

`Why did you avoid optimistic updates for money-related actions, and what risks were you trying to prevent?`

## What The Interviewer Wants To Check

- Do you understand correctness in fintech systems?
- Can you explain trade-offs between fast UI and correct UI?
- Do you understand failure modes in realtime systems?

## Interviewer Expectation

This is not only a frontend question.

The interviewer wants to know whether you understand that in financial flows:
- a wrong number is worse than a slow update
- UI state must follow server truth
- failed requests and delayed events can create user trust problems

## Your Answer

```text
Because in the fintech platform, the balance is required realy exactly update, so when user do so much transaction a moment, the rate condition very helpen. In that case, the balance may be wrong, so I chose the invalidation data data intead optimistic update.
```

## Feedback On Your Answer

Your direction was correct, but the answer was too weak for a senior-level interview.

Main issues:

1. Grammar was too broken, so the message became unclear.
2. You mentioned race condition, but did not explain the flow.
3. You only said "balance may be wrong", but did not explain the business impact.
4. You said invalidation, but not why invalidation was safer.

What you did right:

- You understood that data correctness is the key issue.
- You mentioned race condition, which is an important risk.

How to improve the answer:

- Start from correctness, not from implementation.
- Explain one or two real failure cases.
- End with why server-confirmed data was safer.

## Strong Sample Answer

```text
I avoided optimistic updates for money-related actions because correctness was more important than speed in this product.

In financial flows like deposit, withdrawal, transfer, or swap, the biggest risk is showing the user a balance or transaction status that is not confirmed by the server yet. If we update the UI too early and the request later fails, the user may see wrong money data. That can cause confusion, duplicate actions, or loss of trust.

Another problem is that these actions were connected to other parts of the system, such as wallet balance, transaction history, and package status. If one optimistic update is wrong, it can affect many parts of the UI.

So I chose a server-authoritative approach. After the action finished, I updated the UI based on the confirmed response and then invalidated the related queries. This made the UI a little less instant, but it was much safer and more correct for a financial product.
```

## Why This Answer Is Better

- It explains the business reason and the technical reason.
- It shows trade-off thinking.
- It uses simple English but still sounds senior.

## Key Points To Remember

- In fintech, trust is part of correctness.
- Wrong temporary data can still be dangerous.
- Optimistic update is not always a good UX.
- For critical money flows, confirmed server state is usually safer.
