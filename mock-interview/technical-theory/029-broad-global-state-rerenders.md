# Question

Why can broad global state cause unnecessary rerenders?

# English

Broad global state increases the subscription blast radius. When many parts of the UI read from one large shared source, a small update can wake up many unrelated consumers. The root problem is usually not "global state is bad" by itself, but that ownership and subscription boundaries are too wide.

In production, this becomes expensive because the app starts paying render cost for parts of the screen that do not actually care about the changed data. The more shared and less selective the state is, the harder it becomes to keep rerenders local.

# Tiếng Việt

Global state quá rộng làm tăng blast radius của subscription. Khi nhiều phần của UI cùng đọc từ một shared source lớn, một thay đổi nhỏ có thể đánh thức rất nhiều consumer không liên quan. Gốc vấn đề thường không phải "global state tự nó xấu", mà là ownership và subscription boundary đang bị mở quá rộng.

Trong production, điều này trở nên đắt vì app phải trả render cost cho những phần màn hình không thực sự quan tâm tới dữ liệu vừa đổi. State càng shared rộng và càng ít chọn lọc thì càng khó giữ rerender ở phạm vi cục bộ.
