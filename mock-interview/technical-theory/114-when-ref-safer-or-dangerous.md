# Question

When would a ref be safer than state, and when would it become dangerous?

# English

A ref is safer when you need mutable data that should not trigger rendering, such as imperative handles, DOM nodes, or the latest value for async coordination. It becomes dangerous when developers use it to hide important UI state from React, because then the UI can drift away from the real data flow and become harder to reason about.

# Tiếng Việt

Ref an toàn hơn khi bạn cần mutable data không nên trigger rendering, ví dụ imperative handle, DOM node, hoặc latest value dùng cho async coordination. Nó trở nên nguy hiểm khi lập trình viên dùng nó để che đi UI state quan trọng khỏi React, vì khi đó UI có thể lệch khỏi data flow thật và trở nên khó suy luận hơn.
