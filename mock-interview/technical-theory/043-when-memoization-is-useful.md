# Question

When is memoization useful, and when is it just noise?

# English

Memoization is useful when it prevents repeated expensive work or stabilizes references that materially affect downstream subscriptions or child rendering. It is worth it when there is a known cost, a measurable rerender problem, or a specific identity boundary you need to preserve.

It becomes noise when it wraps cheap computations, hides poor ownership boundaries, or forces complex dependency arrays without real benefit. Memoization should follow a diagnosed cost, not be used as decoration.

# Tiếng Việt

Memoization hữu ích khi nó ngăn công việc tốn kém bị lặp lại hoặc làm ổn định reference có ảnh hưởng thật tới subscription downstream hoặc child rendering. Nó đáng giá khi có cost đã biết, có rerender problem đo được, hoặc có một identity boundary cụ thể cần giữ.

Nó trở thành noise khi chỉ bọc quanh các tính toán rẻ, che giấu ownership boundary yếu, hoặc ép code phải mang dependency array phức tạp mà không có lợi ích thực sự. Memoization nên đến sau khi đã chẩn đoán được cost, không nên dùng như đồ trang trí.
