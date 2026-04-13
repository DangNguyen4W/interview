# Question

When would you use a discriminated union in TypeScript?

# English

I use a discriminated union when data has clearly different variants with a stable tag field, such as loading, success, error, or different transaction states. It lets TypeScript narrow safely by variant and makes invalid combinations harder to express.

It is most valuable when each state allows a different set of fields or a different set of UI transitions.

# Tiếng Việt

Tôi dùng discriminated union khi dữ liệu có các variant khác nhau rõ ràng với một tag field ổn định, ví dụ loading, success, error, hoặc các transaction state khác nhau. Nó cho TypeScript narrow an toàn theo từng variant và làm các tổ hợp không hợp lệ khó được biểu diễn hơn.

Nó có giá trị lớn nhất khi mỗi state cho phép một tập field khác nhau hoặc một tập UI transition khác nhau.
