# Question

2.5 What is asynchronous programming, and why is it important in JavaScript?

# English

Asynchronous programming is a way of writing code where long-running operations do not block the main flow of execution. Instead of waiting for tasks like network requests or I/O to finish, JavaScript starts the task, keeps running other code, and continues the flow later when the result is ready.

This is important in JavaScript because JavaScript runs heavily in environments like browsers and Node.js, where the system must stay responsive while waiting for events, user input, timers, or network responses. It allows one thread to handle many tasks efficiently without freezing the UI or blocking the server.

# Tiếng Việt

Lập trình bất đồng bộ là cách viết code mà các tác vụ chạy lâu không chặn luồng thực thi chính. Thay vì phải đứng chờ các tác vụ như network request hoặc I/O hoàn thành, JavaScript sẽ khởi động tác vụ đó, tiếp tục chạy phần code khác, rồi quay lại xử lý khi kết quả đã sẵn sàng.

Điều này quan trọng trong JavaScript vì JavaScript thường chạy trong browser và Node.js, nơi hệ thống phải luôn giữ được khả năng phản hồi trong lúc chờ event, input từ người dùng, timer hoặc network response. Nhờ vậy, một thread có thể xử lý hiệu quả nhiều tác vụ mà không làm đơ UI hoặc chặn server.
