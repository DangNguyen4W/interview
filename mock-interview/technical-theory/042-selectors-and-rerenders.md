# Question

How do selectors reduce unnecessary rerenders?

# English

Selectors reduce rerenders by narrowing what a component subscribes to. Instead of waking the component for every store change, the selector lets the component react only to the specific derived slice it cares about. The smaller and more stable that slice is, the less unrelated render work reaches the component.

This is why selector design is part of state architecture, not just a micro-optimization trick.

# Tiếng Việt

Selector giảm rerender bằng cách thu hẹp phần state mà component subscribe. Thay vì đánh thức component cho mọi thay đổi của store, selector cho phép component chỉ phản ứng với đúng slice đã được derive mà nó quan tâm. Slice đó càng nhỏ và càng ổn định thì càng ít render work không liên quan chạm vào component.

Đó là lý do thiết kế selector là một phần của state architecture, chứ không chỉ là một mẹo tối ưu vặt.
