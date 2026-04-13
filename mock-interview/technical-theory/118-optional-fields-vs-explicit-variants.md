# Question

How do you think about optional fields versus explicit state variants?

# English

Optional fields are fine when a field is genuinely optional across all valid cases. But when a field exists only in certain business states, explicit variants are usually better because they encode the rule directly. Too many optional fields often mean the model is hiding multiple states inside one loose shape.

# Tiếng Việt

Optional field là ổn khi field đó thật sự optional trong tất cả các trường hợp hợp lệ. Nhưng khi một field chỉ tồn tại ở một vài business state nhất định, explicit variant thường tốt hơn vì chúng encode rule đó trực tiếp. Quá nhiều optional field thường là dấu hiệu cho thấy model đang che giấu nhiều state bên trong một shape lỏng lẻo.
