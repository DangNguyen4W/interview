# Question

How do race conditions happen in browser-based async flows?

# English

Race conditions happen when multiple async operations depend on the same UI state but complete in an order different from the order in which they started. Even though JavaScript runs on a single main thread, network responses, timers, and queued callbacks still arrive at different times.

So the race is not about two CPU threads writing memory at once. The race is about stale work arriving later and overwriting newer intent because the app assumed completion order would match start order.

# Tiếng Việt

Race condition xảy ra khi nhiều async operation phụ thuộc vào cùng một UI state nhưng hoàn thành theo thứ tự khác với thứ tự chúng được bắt đầu. Dù JavaScript chạy trên một main thread đơn, network responses, timers, và queued callbacks vẫn đến ở các thời điểm khác nhau.

Vì vậy race ở đây không phải chuyện hai CPU thread cùng ghi bộ nhớ. Race là chuyện công việc cũ đến muộn nhưng lại ghi đè ý định mới hơn vì app đã giả định rằng thứ tự hoàn thành sẽ giống thứ tự bắt đầu.
