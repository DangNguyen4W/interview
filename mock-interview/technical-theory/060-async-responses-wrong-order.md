# Question

Why can asynchronous responses arrive in the wrong order, and how do you defend against that?

# English

Responses arrive in network time, not in UI intent order. A request started later can finish earlier, and an older response can overwrite newer user intent if the app trusts arrival order. The usual defenses are request identity, cancellation, version checks, or ignoring stale results that no longer match the latest intent.

# Tiếng Việt

Response đến theo network time, không đến theo thứ tự UI intent. Một request bắt đầu sau có thể kết thúc trước, và response cũ có thể ghi đè ý định mới của user nếu app tin vào thứ tự đến. Cách phòng vệ thường là request identity, cancellation, version checks, hoặc bỏ qua stale result không còn khớp với latest intent.
