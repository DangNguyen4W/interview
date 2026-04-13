# Question

What TypeScript patterns help prevent invalid UI states?

# English

Useful patterns include discriminated unions, explicit state machines, precise null handling, branded identifiers where needed, and narrowing logic that mirrors the business rules. The goal is to make invalid combinations hard to express in the type system instead of discovering them only at runtime.

# Tiếng Việt

Các pattern hữu ích gồm discriminated union, explicit state machine, xử lý null một cách chính xác, branded identifier khi cần, và narrowing logic phản ánh đúng business rule. Mục tiêu là làm cho các tổ hợp không hợp lệ khó được biểu diễn trong type system, thay vì chỉ phát hiện ra chúng ở runtime.
