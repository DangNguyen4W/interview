# Question

What causes stale UI in browser applications?

# English

Stale UI usually comes from outdated cache, duplicated state, missing invalidation, unresolved request races, or bad assumptions that one async source has already synchronized another. The browser is not the root cause by itself. Stale UI is usually a data ownership and synchronization problem expressed through the browser.

# Tiếng Việt

Stale UI thường đến từ cache đã cũ, duplicated state, missing invalidation, request race chưa được xử lý, hoặc giả định sai rằng một async source đã đồng bộ xong source khác. Bản thân browser không phải gốc vấn đề. Stale UI thường là vấn đề về data ownership và synchronization, chỉ là nó được biểu hiện ra qua browser.
