# Question

What happens from the moment a user clicks a button until the UI updates?

# English

The browser dispatches the click event, React runs the handler, state updates are scheduled, React renders the next tree, commits the result, and then the browser performs style recalculation, layout if needed, paint, and composition. Any async work such as network requests may continue after that.

The important senior-level mental model is that "the user clicked" and "the screen already changed" are not one atomic step. Event handling, React rendering, commit, and browser painting are separate stages with separate costs.

# Tiếng Việt

Browser dispatch click event, React chạy handler, state updates được schedule, React render ra tree tiếp theo, commit kết quả, rồi browser thực hiện style recalculation, layout nếu cần, paint, và composition. Mọi async work như network request có thể còn tiếp tục sau đó.

Mental model ở mức senior là: "user vừa click" và "màn hình đã đổi" không phải một bước nguyên tử. Event handling, React rendering, commit, và browser painting là các giai đoạn tách biệt với các loại chi phí tách biệt.
