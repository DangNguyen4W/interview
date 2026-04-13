# Question

What is the difference between rerender and remount?

# English

A rerender keeps the same component instance and asks React to compute its next output from the new input. Because the instance identity is preserved, local state, refs, and existing effect lifecycle continuity can also be preserved.

A remount is different. React throws away the old instance and creates a new one. That means local state resets, refs are recreated, and effects are torn down and started again. In practice, remounts usually happen when React sees a different component type or a different key and concludes that identity has changed.

# Tiếng Việt

Rerender giữ nguyên component instance hiện tại và yêu cầu React tính output mới từ input mới. Vì identity của instance vẫn được giữ lại, local state, ref, và tính liên tục của effect cũng có thể được giữ.

Remount thì khác. React bỏ instance cũ đi và tạo instance mới hoàn toàn. Khi đó local state bị reset, ref được tạo lại, và effect bị cleanup rồi khởi động lại. Trong thực tế, remount thường xảy ra khi React thấy component type khác hoặc key khác, nên kết luận rằng identity đã đổi.
