# Question

What is the difference between render phase and commit phase in React?

# English

The render phase computes the next UI tree. During this phase React can pause, restart, or discard work before it ever reaches the screen. The commit phase is when React applies the final result to the host environment, such as the DOM, and runs commit-related lifecycle work.

This distinction matters because render is speculative work, while commit is real side-effectful work. Confusing the two leads to incorrect assumptions about when the DOM is actually updated.

# Tiếng Việt

Render phase tính ra UI tree tiếp theo. Trong phase này React có thể tạm dừng, chạy lại, hoặc bỏ hẳn phần work trước khi nó từng chạm tới màn hình. Commit phase là lúc React apply kết quả cuối cùng vào host environment, ví dụ DOM, và chạy các lifecycle work liên quan tới commit.

Phân biệt này quan trọng vì render là speculative work, còn commit là side-effectful work thật. Nhầm lẫn hai phase này sẽ dẫn tới các giả định sai về thời điểm DOM thật sự được cập nhật.
