# Question

When is a server component a bad fit?

# English

A server component is a bad fit when the UI needs browser APIs, frequent local interaction, client-only subscriptions, or immediate response to user input without crossing the server boundary. It is also a bad fit when forcing server ownership would make the interaction model awkward or fragmented.

In short, server components are strong for data-driven composition, but weak for rich client-side behavior that must live with the browser.

# Tiếng Việt

Server component là bad fit khi UI cần browser APIs, local interaction thường xuyên, client-only subscriptions, hoặc phản hồi tức thì với user input mà không muốn đi qua server boundary. Nó cũng là bad fit khi việc ép server ownership làm interaction model trở nên gượng ép hoặc bị phân mảnh.

Nói ngắn gọn, server component mạnh ở data-driven composition, nhưng yếu ở những hành vi rich client-side phải sống cùng browser.
