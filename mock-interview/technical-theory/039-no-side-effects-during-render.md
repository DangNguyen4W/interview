# Question

Why should side effects not happen during render?

# English

Render must stay pure because React may run it more than once, pause it, restart it, or discard it before commit. If side effects happen during render, the app can trigger work that does not correspond to any committed UI. That creates duplicate requests, broken subscriptions, and behavior that is very hard to reason about.

The short rule is: render computes UI, commit and effects interact with the outside world.

# Tiếng Việt

Render phải giữ tính pure vì React có thể chạy nó nhiều hơn một lần, tạm dừng, chạy lại, hoặc bỏ đi trước khi commit. Nếu side effect xảy ra trong render, app có thể kích hoạt những công việc không tương ứng với bất kỳ UI nào đã được commit. Điều đó tạo ra duplicate request, subscription sai, và hành vi rất khó suy luận.

Rule ngắn gọn là: render dùng để tính UI, còn commit và effect mới dùng để tương tác với thế giới bên ngoài.
