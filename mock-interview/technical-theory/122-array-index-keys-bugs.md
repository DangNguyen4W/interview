# Question

Why can array index keys create subtle UI bugs?

# English

Index keys tie identity to position instead of to the real entity. When items are inserted, removed, or reordered, React may preserve the wrong state on the wrong row. That can move input state, animation state, or checkbox state to a different item without any obvious code error.

# Tiếng Việt

Index key gắn identity vào vị trí thay vì vào entity thật. Khi item bị chèn, xóa, hoặc reorder, React có thể giữ nhầm state trên nhầm dòng. Điều đó có thể chuyển input state, animation state, hoặc checkbox state sang một item khác mà không có lỗi code rõ ràng nào.
