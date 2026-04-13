# Question

What are the trade-offs of moving too much logic into client components?

# English

You increase bundle size, hydration cost, and the amount of JavaScript that must run before the page feels ready. You also move more data fetching and more state ownership into the browser, which often creates duplicate logic and weaker boundaries.

Sometimes that cost is justified, but it should be a conscious choice. If too much logic moves to the client by default, the app slowly becomes heavier, less predictable, and harder to separate into clean server and client responsibilities.

# Tiếng Việt

Bạn sẽ làm tăng bundle size, hydration cost, và lượng JavaScript phải chạy trước khi page thật sự sẵn sàng. Bạn cũng đẩy thêm data fetching và state ownership vào browser, điều này thường tạo ra duplicate logic và boundary yếu hơn.

Đôi khi chi phí đó là hợp lý, nhưng nó phải là một lựa chọn có chủ đích. Nếu quá nhiều logic bị đẩy sang client theo mặc định, ứng dụng sẽ dần trở nên nặng hơn, khó đoán hơn, và khó tách bạch trách nhiệm server/client một cách sạch sẽ.
