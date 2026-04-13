# 07. Realtime Data Consistency Bug

## Interview Question

`Tell me about one difficult bug or data consistency issue you solved in a realtime application. What was the root cause, and how did you fix it?`

## What The Interviewer Wants To Check

- Have you really debugged production problems, or only built features?
- Can you explain root cause clearly?
- Do you understand event matching, data identity, and correctness in realtime systems?

## Your Answer

```text
In the crypto investment platform, the remeberest realtime data bug is status of withdraw transaction. For detail, when user create two withdrawal transaction in a small moment, the first realtime event throw that this transaction is sucess, but I was update the state of the second transaction in UI is success. That issue come because I not compare the transaction id between api response and realtime event. To solve it, I was compare theme to update trasaction to UI exactly
```

## Feedback On Your Answer

This answer had a good core example. The bug itself is believable and relevant.

What you did right:

1. You chose a real production-like bug.
2. You described a concrete failure case.
3. You identified the root cause: missing identity matching.
4. You described a practical fix.

What needs improvement:

1. The English was unclear, so the story lost impact.
2. You should explain the event flow more clearly.
3. You should show why this bug was dangerous in a fintech product.
4. You should explain whether you changed only the UI update logic or also the event processing model.

## Strong Sample Answer

```text
One difficult bug happened in the crypto investment platform, around withdrawal transaction status.

The problem happened when a user created two withdrawal requests very close to each other. We received realtime status updates from the server, but in one case, the success event from the first transaction updated the second transaction in the UI. So the user saw the wrong transaction status.

The root cause was that the UI update logic was not matching the realtime event with the correct transaction ID. It reacted to the event type, but not to the exact entity identity. In a realtime financial flow, that is dangerous because two similar actions can happen very close together.

I fixed it by making the event handling logic compare the transaction ID before applying the update. After that, each event only updated the exact transaction it belonged to. I also reviewed similar places in the flow to make sure other realtime updates were not relying on loose matching.

This bug reminded me that in realtime systems, event type is not enough. You need a strong identity match before changing UI state.
```

## Why This Answer Is Better

- It explains the bug step by step.
- It clearly shows root cause.
- It shows senior thinking about identity and correctness.
- It ends with a general lesson, which makes the answer stronger.

## Key Points To Remember

- Bug story should have timeline, root cause, fix, and lesson.
- In realtime systems, identity matching is critical.
- Similar events must not update the wrong entity.
- In financial systems, even a short wrong state is serious.
- Keep notification semantics narrow: confirm transaction completion first, then let balance refresh separately with an explicit updating state.
