# Question

Why can stale closures create bugs in event handlers or async callbacks?

# English

A closure captures values from the render in which it was created. If the callback runs later, it may still read old values even though the UI has already moved on. That creates bugs when developers assume the callback always sees the latest state.

This is why stale closure bugs are common in timers, subscriptions, async handlers, and delayed side effects.

# Tiếng Việt

Closure capture các giá trị ở lần render mà nó được tạo ra. Nếu callback chạy muộn hơn, nó vẫn có thể đọc các giá trị cũ dù UI đã đi tiếp. Điều đó tạo bug khi lập trình viên giả định rằng callback lúc nào cũng nhìn thấy state mới nhất.

Đó là lý do stale closure bug rất hay xuất hiện trong timer, subscription, async handler, và các side effect bị trì hoãn.
