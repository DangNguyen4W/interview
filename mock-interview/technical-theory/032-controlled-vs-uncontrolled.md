# Question

How do you think about controlled vs uncontrolled components in React?

# English

A controlled component is owned by React state. The parent or owner provides the current value and receives updates through callbacks. This gives stronger synchronization, validation, and cross-component coordination.

An uncontrolled component lets the DOM keep the current value and React reads it only when necessary. This can be simpler and lighter when continuous ownership is not needed. The real decision is about ownership: do you need React to be the source of truth for every change, or do you only need the value at certain checkpoints?

# Tiếng Việt

Controlled component được own bởi React state. Parent hoặc owner truyền giá trị hiện tại vào và nhận update thông qua callback. Cách này cho synchronization, validation, và coordination giữa nhiều component mạnh hơn.

Uncontrolled component để DOM giữ giá trị hiện tại và React chỉ đọc khi cần. Nó có thể đơn giản và nhẹ hơn khi không cần ownership liên tục. Quyết định thật sự nằm ở ownership: bạn có cần React làm source of truth cho mọi thay đổi không, hay chỉ cần giá trị ở một vài checkpoint nhất định?
