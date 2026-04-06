# Fintech / Crypto Frontend Cheatsheet

This file is a short review guide for frontend interviews in fintech or crypto products.

## Core Mental Model

In fintech and crypto, frontend mistakes are not just UI mistakes.
They can create:

- user confusion
- financial risk
- trust issues
- support burden

So the frontend must be:

- clear
- accurate
- state-driven
- defensive

## Terms You Should Understand

### Fintech

- total balance
- available balance
- pending balance
- transaction history
- transaction status
- failed / pending / completed
- fee
- limit
- verification
- KYC

### Crypto

- wallet
- address
- network
- token
- coin
- on-chain
- off-chain
- gas fee
- confirmation
- deposit
- withdrawal
- wrong network
- decimal precision

## Frontend Things That Matter

- correct balance display
- clear transaction status
- realtime updates
- correct decimal formatting
- fee visibility
- final received amount
- disabled states during pending actions
- confirmation before irreversible actions
- strong error messages
- clear success/failure feedback

## Common Frontend Risks

- showing stale balances
- wrong rounding
- unclear pending states
- wrong fee or final amount display
- unclear network selection
- allowing duplicate actions
- weak loading states
- vague error messages
- poor confirmation UX

## UX Rules For This Domain

- never hide important financial information
- always make status clear
- always show if an action is pending
- make irreversible actions very explicit
- reduce ambiguity in labels and buttons
- avoid visual noise around money data
- prefer clarity over fancy UI

## What HR / Interviewers May Want To Hear

- you understand that this domain has higher UX risk
- you know small UI mistakes can cause real user impact
- you think about accuracy, trust, and clarity
- you care about realtime behavior and clear state transitions

## Good Short Phrases

- In fintech and crypto, clarity matters a lot.
- Small frontend mistakes can create real user risk.
- I pay close attention to state, precision, and transaction status.
- In this kind of product, realtime behavior and trust are very important.
- I think frontend decisions matter a lot in financial products, not just the UI layer.

## Short Answer If They Ask

### Why does domain knowledge matter here?

Because in fintech and crypto, small frontend mistakes around balances, transaction states, fees, or confirmations can create real user risk. I think a frontend engineer in this space should understand the domain well enough to make safer product and UI decisions, not just build screens.

### What matters most on the frontend in this domain?

The main things are clarity, correct state handling, accurate numbers, strong confirmation flows, and clear feedback during pending or failed actions.

## What You Do NOT Need To Study Deeply

- smart contract internals
- deep blockchain protocol details
- advanced trading theory
- backend settlement internals

Unless the role explicitly needs them.

## Best Review Priorities

1. balances and transaction states
2. fees and final amount
3. pending / failed / completed UX
4. decimal precision and formatting
5. deposit / withdrawal flow
6. wallet / address / network basics
7. realtime updates and stale data risk
