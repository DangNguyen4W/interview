# Question

What kinds of mistakes usually create unnecessary rerenders in a React app?

# English

The most common mistakes are lifting state too high, storing local UI concerns in broad shared state, recreating unstable object or function references on every render, subscribing to overly broad context or store slices, and letting one large screen depend on one big shared state source.

The deeper pattern behind these mistakes is usually wrong ownership, not missing optimization hooks. If the state model is wrong, memoization becomes cleanup work instead of a real design advantage.

# Tiếng Việt

Những lỗi phổ biến nhất là lift state quá cao, đưa local UI concern vào shared state quá rộng, tạo object hoặc function reference mới ở mỗi lần render, subscribe vào context hoặc store slice quá rộng, và để một màn hình lớn phụ thuộc vào một shared state source quá to.

Mẫu số chung sâu hơn phía sau các lỗi này thường là ownership sai, chứ không phải thiếu optimization hook. Nếu state model sai từ gốc, memoization chỉ trở thành công việc dọn dẹp hậu quả thay vì lợi thế thiết kế thật sự.
