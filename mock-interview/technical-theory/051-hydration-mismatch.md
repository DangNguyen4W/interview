# Question

What causes hydration mismatch?

# English

Hydration mismatch happens when the client renders a different initial result from what the server already sent. Common causes are browser-only branches inside render, non-deterministic values such as current time or random numbers, locale differences, mutated HTML, and external data that changes before hydration finishes.

The deeper mental model is that hydration assumes the server tree and the client tree agree on the initial UI. If that assumption is broken, React has to recover from a mismatch instead of simply attaching behavior.

# Tiếng Việt

Hydration mismatch xảy ra khi client render ra kết quả ban đầu khác với kết quả mà server đã gửi xuống. Nguyên nhân phổ biến là browser-only branches bên trong render, các giá trị không deterministic như current time hoặc random number, khác biệt về locale, HTML bị mutate, và external data thay đổi trước khi hydration kết thúc.

Mental model sâu hơn là: hydration giả định rằng server tree và client tree đồng ý với nhau về UI ban đầu. Nếu giả định đó bị phá vỡ, React phải xử lý một mismatch thay vì chỉ gắn hành vi vào HTML đã có.
