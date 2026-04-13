# 08. Realtime Events And Unnecessary Rerenders

## Interview Question

`If many realtime events arrive in a short time, how do you prevent incorrect UI state and unnecessary rerenders?`

## What The Interviewer Wants To Check

- Do you understand two different problems: data correctness and render cost?
- Can you separate update logic from rendering logic?
- Do you know practical ways to reduce rerenders in React apps with frequent events?

## Your Answer

```text
As the previous question, I alway compare identify of transaction to have exactly UI update through the system has many or so many events. About the unncessary rerenders, I usually use debounce to prevent imedently rendering when so many events
```

## Feedback On Your Answer

Your answer had one correct point, but it was too narrow.

What you did right:

1. You mentioned identity matching for correct updates.
2. You recognized that too many events can create rerender problems.

What was weak:

1. You treated all realtime updates like transaction updates. The interviewer asked for a general system answer.
2. "Use debounce" is too simple and sometimes wrong for realtime correctness.
3. You did not separate data update strategy from React rendering strategy.
4. You did not mention selector granularity, state shape, batching, or event filtering.

## Strong Sample Answer

```text
I think about this in two parts: correctness and rendering cost.

For correctness, I first make sure each realtime event updates the right entity. That means I match by ID and apply the update only to the related item. I also avoid loose update logic that changes a whole list when only one item should change.

I do not decide this at the field level. I decide it based on the data model and update scope. If the event belongs to one specific entity and the payload is enough to update that entity safely, then I can patch it directly. A good example is transaction status, because it belongs to one transaction and I can match it by transaction ID.

In my project, I was comfortable patching transaction status directly from the realtime event payload after matching the transaction ID, because status was an entity-level field. But I did not patch balance directly from the event payload. Balance was a derived shared state that could be affected by multiple transactions and by event ordering, so for balance I preferred invalidation and refetch from the server.

I also kept the notification meaning narrow. A toast only confirmed that the transaction itself was completed. After that, the balance UI could show an updating state until the refreshed balance data arrived, instead of pretending the whole screen was already fully synchronized.

For rerender control, I try to reduce how much of the UI depends on each update. I keep state as small and local as possible, and I avoid pushing every event into global UI state if the screen does not need it. I also prefer selectors or state slices that let only the affected part rerender.

If events come very frequently, I may batch or buffer non-critical updates before showing them on the UI. But I would not use debounce for everything, because some events need to appear immediately. So the main idea is to separate critical updates from non-critical updates.

In short, I prevent incorrect UI state by applying strict event-to-entity matching, and I reduce unnecessary rerenders by limiting update scope and rendering only the affected parts of the UI.
```

## Why This Answer Is Better

- It separates correctness from rendering cost.
- It avoids the mistake of treating debounce as a universal solution.
- It sounds like someone who understands system behavior, not only React tricks.

## Key Points To Remember

- Correctness and performance are different problems.
- Match updates by entity ID.
- Decide patch vs refetch by data model and update scope, not by field name alone.
- Patch narrow entity-level fields more carefully than derived aggregate data.
- Transaction status can be patched more safely than balance.
- Keep toast meaning narrow: transaction confirmed first, balance sync separately.
- Do not rerender the whole screen for one changed item.
- Batch only non-critical updates.
