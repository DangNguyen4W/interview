# Technical Interview Full Question List

## 1. Project Deep Dive

1. `Pick one project from your CV and explain the product, your role, the main technical challenge, and which decisions were yours.`
2. `What was the hardest frontend problem in that project?`
3. `Why was that problem difficult at the system level, not only at the UI level?`
4. `What trade-off did you make in that project, and why?`
5. `What part of that project did you personally own end to end?`
6. `What decisions were really yours, and what decisions came from the team?`

## 2. State Ownership

7. `How did you structure state ownership between TanStack Query, Zustand, and local component state?`
8. `How did you decide which state should stay local and which state should become shared?`
9. `Can you give one example of state that stayed local on purpose and explain why you did not put it into Zustand?`
10. `When would you use a controlled component instead of keeping the state local?`
11. `What kinds of state should never go into a global store too early?`
12. `What problems happen when state ownership is too high in the tree?`

## 3. Realtime Consistency

13. `What was the source of truth for transaction status and balance, and why?`
14. `Why did you avoid optimistic updates for money-related flows?`
15. `Which data did you patch directly from realtime events, and which data did you refetch?`
16. `How did you decide that boundary?`
17. `How did you keep multiple concurrent transactions from corrupting the UI state?`
18. `What should a toast mean in that kind of flow, and why?`
19. `Why is it safer to treat events as signals rather than as the final source of truth?`
20. `What kinds of stale data or race conditions can happen in this kind of realtime UI?`

## 4. Reusable Modules / Internal Packages

21. `Tell me about one reusable module or internal package you built.`
22. `What problem did it solve?`
23. `Why did you make it reusable instead of keeping it inside one project?`
24. `How did you decide what should go inside the package and what should stay outside?`
25. `How did you keep the package maintainable across multiple projects?`
26. `What would be a sign that the abstraction was too early or too broad?`

## 5. React Rendering Model

27. `What actually causes a React component to rerender?`
28. `What is the difference between rerender and remount?`
29. `Why can broad global state cause unnecessary rerenders?`
30. `What is the difference between props change, state change, and parent rerender?`
31. `When is local state better than context or global state in React?`
32. `How do you think about controlled vs uncontrolled components in React?`
33. `What kinds of mistakes usually create unnecessary rerenders in a React app?`

## 6. React Internals

34. `What problem does the virtual DOM actually solve?`
35. `What is reconciliation in React?`
36. `What is React Fiber at a high level?`
37. `Why did React move to Fiber?`
38. `What is the difference between render phase and commit phase in React?`
39. `Why should side effects not happen during render?`
40. `How does React decide whether to preserve or reset component state?`
41. `Why do keys matter beyond list warnings?`

## 7. State Subscriptions / Memoization

42. `How do selectors reduce unnecessary rerenders?`
43. `When is memoization useful, and when is it just noise?`
44. `Why is useMemo or useCallback not always a real performance solution?`
45. `What is derived state, and why can it become dangerous?`
46. `What happens when you duplicate the same business state in multiple places?`
47. `How do you think about state normalization in frontend applications?`

## 8. Next.js Rendering Model

48. `How do you think about SSR vs CSR vs SSG in Next.js?`
49. `When would you choose server components vs client components?`
50. `What should stay on the server, and what should move to the client?`
51. `What causes hydration mismatch?`
52. `How would you structure a Next.js page with server data and interactive client UI?`
53. `What are the trade-offs of moving too much logic into client components?`
54. `When is a server component a bad fit?`

## 9. Browser / Async Behavior

55. `What happens from the moment a user clicks a button until the UI updates?`
56. `What is the difference between debounce and throttle, and when would you use each?`
57. `How do race conditions happen in browser-based async flows?`
58. `What causes stale UI in browser applications?`
59. `How does the event loop affect UI responsiveness?`
60. `Why can asynchronous responses arrive in the wrong order, and how do you defend against that?`
61. `What happens between React commit and the browser paint step?`
62. `What kinds of frontend problems come from layout or paint work rather than React logic?`

## 10. Frontend Performance

63. `Tell me about one frontend performance problem you diagnosed in a real project.`
64. `How would you investigate a page that feels slow?`
65. `What is the difference between render cost, network cost, and computation cost?`
66. `What kinds of problems usually make list rendering slow?`
67. `How would you reduce expensive rerenders in a complex React screen?`
68. `How do you know whether a performance problem is coming from rendering, data fetching, or browser layout work?`

## 11. Bugs / Debugging

69. `Tell me about one difficult production bug you solved.`
70. `What was the root cause?`
71. `How did you know that was the real root cause?`
72. `What did you change to fix it permanently?`
73. `What lesson did you take from that bug?`
74. `What is one bug that changed the way you design frontend state or data flow?`

## 12. Redux Toolkit / RTK Query Gap

75. `Your CV shows TanStack Query and Zustand, but this role asks for Redux Toolkit. If you joined us, how would you adapt your experience to Redux Toolkit and RTK Query?`
76. `What is the real gap between your current experience and Redux Toolkit in production?`
77. `Which mental models from TanStack Query and Zustand transfer well into Redux Toolkit and RTK Query?`
78. `What would you need to learn first before becoming productive in a Redux Toolkit codebase?`

## 13. gRPC / WebSocket Gap

79. `This role also mentions gRPC streaming. What is your current experience with gRPC, and how would you compare it with WebSocket for browser-based realtime applications?`
80. `What is the difference between a contract-driven transport like gRPC and a more flexible event channel like WebSocket?`
81. `What kinds of frontend problems stay the same even if the transport changes?`
82. `If you joined a gRPC-based project tomorrow, what would be the first things you would need to understand?`

## 14. Fintech / Crypto Domain Awareness

83. `Why does frontend quality matter more in fintech or crypto products?`
84. `What is different about building frontend for fintech or crypto compared with a normal web app?`
85. `Why are transaction states important on the frontend?`
86. `Why does precision matter in fintech or crypto UI?`
87. `What should a good deposit or withdrawal flow make clear to the user?`
88. `Why do realtime updates matter in this kind of product?`
89. `What is the risk of poor error messaging in financial products?`
90. `What should a frontend engineer pay attention to in money-related flows?`
91. `Why is trust so important on the frontend side in fintech or crypto?`
92. `What kinds of frontend mistakes are especially dangerous in this domain?`
93. `How would you think about UX for irreversible actions?`
94. `Why is domain understanding important even for a frontend engineer?`

## 15. System / Architecture Judgment

95. `How do you know when a frontend structure is becoming hard to maintain?`
96. `What are signs that a codebase needs stronger module boundaries?`
97. `When should you introduce abstraction, and when is it too early?`
98. `How do you think about ownership and scalability in a frontend codebase?`
99. `What is one frontend design decision that looks simple early on but becomes expensive later?`
100. `How do you decide whether a frontend problem should be solved in the component layer, state layer, or API layer?`

## 16. Team / Engineering Judgment

101. `How do you review frontend code?`
102. `What kinds of feedback do you usually give in code review?`
103. `How do you balance speed and maintainability when shipping features?`
104. `How do you know when a solution is too clever for a production team?`
105. `What frontend anti-patterns do you see often in mid-level engineers?`
106. `How do you make code easier for other developers to continue later?`

## 17. JavaScript / TypeScript Depth

107. `What is the difference between synchronous code, macrotasks, and microtasks in JavaScript?`
108. `How can Promise timing affect UI behavior in frontend applications?`
109. `How do race conditions happen in JavaScript async flows even in a single-threaded environment?`
110. `Why does object identity matter for React rendering and memoization?`
111. `What problems happen when you mutate state instead of replacing it immutably?`
112. `Why can stale closures create bugs in event handlers or async callbacks?`
113. `What is the difference between storing something in state, ref, and a closure variable?`
114. `When would a ref be safer than state, and when would it become dangerous?`
115. `How do you model API response types when the backend data can be in multiple states?`
116. `When would you use a discriminated union in TypeScript?`
117. `What is the difference between making TypeScript code compile and making the model actually safe?`
118. `How do you think about optional fields versus explicit state variants?`
119. `What TypeScript patterns help prevent invalid UI states?`
120. `How do you model loading, success, and error states in a type-safe way?`
121. `What kinds of bugs happen because of undefined or partially loaded data in React apps?`
122. `Why can array index keys create subtle UI bugs?`
123. `What kinds of problems happen when list items do not have stable identity?`
124. `Why is "just use any" expensive in a long-lived frontend codebase?`
125. `What is one TypeScript decision that improves maintainability in a real product?`

## Priority Order

- `Project deep dive`
- `State ownership`
- `Realtime consistency`
- `React rendering model`
- `React internals`
- `Next.js rendering model`
- `Reusable module / package`
- `Redux / gRPC gap`
- `Bug story`
- `Fintech domain awareness`
- `JavaScript / TypeScript depth`
