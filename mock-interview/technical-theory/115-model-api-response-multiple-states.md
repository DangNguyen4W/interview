# Question

How do you model API response types when the backend data can be in multiple states?

# English

I prefer explicit variants instead of one loose object with many optional fields. Different business states should be modeled as different shapes, especially when the allowed fields change by state. That makes impossible states harder to represent and easier to catch in the UI layer.

The goal is not just prettier types. The goal is to make the type model reflect the actual state machine of the backend contract.

# Tiếng Việt

Tôi ưu tiên explicit variant thay vì một object lỏng với quá nhiều optional field. Các business state khác nhau nên được model thành các shape khác nhau, đặc biệt khi các field hợp lệ thay đổi theo từng state. Cách này làm cho impossible state khó được biểu diễn hơn và dễ bị bắt hơn ở UI layer.

Mục tiêu không chỉ là type đẹp hơn. Mục tiêu là làm cho type model phản ánh đúng state machine thật của backend contract.
