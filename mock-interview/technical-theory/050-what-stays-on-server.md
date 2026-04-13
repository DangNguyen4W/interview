# Question

What should stay on the server, and what should move to the client?

# English

Data fetching, access-controlled logic, heavy formatting, and composition that does not require browser interaction should stay on the server when possible. Local interaction state, browser APIs, user-driven event handling, and logic that must react instantly to client input belong on the client.

The decision should follow ownership and runtime needs, not habit. The wrong pattern is moving code to the client just because it feels familiar, even when the browser is not the right place to pay for that work.

# Tiếng Việt

Dữ liệu được fetch từ backend, access-controlled logic, heavy formatting, và phần composition không cần browser interaction nên ở lại server khi có thể. Local interaction state, browser APIs, user-driven event handling, và logic cần phản ứng tức thì với input phía client thì thuộc về client.

Quyết định này nên đi theo ownership và runtime needs, không nên đi theo thói quen. Pattern sai là đẩy code sang client chỉ vì thấy quen tay, trong khi browser không phải nơi đúng để trả chi phí cho phần work đó.
