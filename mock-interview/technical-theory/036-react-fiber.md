# Question

What is React Fiber at a high level?

# English

Fiber is React's internal unit-of-work model and tree structure for reconciliation. Each fiber node represents a piece of work that React can process, pause, resume, or prioritize. This changed React from a mostly all-or-nothing synchronous reconciliation model into one that can schedule rendering more intelligently.

At a high level, Fiber exists so React can manage rendering work with finer control instead of treating one large render as one inseparable call stack.

# Tiếng Việt

Fiber là unit-of-work model và tree structure nội bộ của React cho reconciliation. Mỗi fiber node đại diện cho một phần công việc mà React có thể xử lý, tạm dừng, tiếp tục, hoặc ưu tiên. Điều này đã thay React từ một mô hình reconciliation gần như đồng bộ trọn gói thành một mô hình có thể schedule rendering thông minh hơn.

Ở mức khái quát, Fiber tồn tại để React quản lý rendering work với độ hạt mịn hơn, thay vì coi một render lớn là một call stack không thể tách rời.
