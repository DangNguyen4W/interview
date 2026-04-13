# Question

How do you model loading, success, and error states in a type-safe way?

# English

I prefer a discriminated union with an explicit status tag, for example loading, success, and error, where each variant carries only the fields that are valid in that state. That prevents UI code from reading data that does not exist yet or assuming success fields during an error state.

This is stronger than one loose object with many nullable fields because the type itself enforces which fields are legal in each state.

# Tiếng Việt

Tôi ưu tiên một discriminated union với status tag rõ ràng, ví dụ loading, success, và error, trong đó mỗi variant chỉ mang những field hợp lệ ở state đó. Cách này ngăn UI code đọc dữ liệu chưa tồn tại hoặc giả định success field trong lúc đang ở error state.

Nó mạnh hơn nhiều so với một object lỏng có quá nhiều nullable field, vì chính type sẽ ép buộc field nào là hợp lệ ở từng state.
