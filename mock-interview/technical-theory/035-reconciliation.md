# Question

What is reconciliation in React?

# English

Reconciliation is the process React uses to compare the previous element tree with the next one and decide what work must change. It answers questions such as: can this component instance be preserved, should this subtree be updated, or does this branch need to be replaced?

This is why identity matters so much. Reconciliation is not only about DOM diffing. It is also about preserving or resetting component state correctly as the UI structure evolves.

# Tiếng Việt

Reconciliation là quá trình React dùng để so sánh element tree trước đó với element tree tiếp theo và quyết định phần công việc nào phải thay đổi. Nó trả lời các câu hỏi như: có thể giữ lại component instance này không, subtree này nên update hay cần thay thế hoàn toàn?

Đó là lý do identity quan trọng đến vậy. Reconciliation không chỉ là diff DOM. Nó còn là việc giữ lại hoặc reset component state một cách đúng đắn khi cấu trúc UI thay đổi.
