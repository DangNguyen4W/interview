# Question

When is local state better than context or global state in React?

# English

Local state is better when the data belongs to one component or one narrow interaction flow and does not need shared ownership. It keeps scope small, ownership obvious, and update cost local. Typical examples are modal visibility, input values, accordion state, temporary form steps, and other interaction details that do not matter outside that small boundary.

The senior-level rule is: keep state as low as possible until there is a real reason to share it. Moving state up too early usually makes the tree harder to reason about and increases rerender scope without creating real product value.

# Tiếng Việt

Local state tốt hơn khi dữ liệu chỉ thuộc về một component hoặc một interaction flow hẹp và không cần shared ownership. Nó giữ scope nhỏ, ownership rõ ràng, và update cost ở phạm vi cục bộ. Ví dụ điển hình là modal visibility, input values, accordion state, các bước tạm thời của form, và những chi tiết tương tác không có ý nghĩa gì ngoài boundary nhỏ đó.

Rule ở mức senior là: giữ state thấp nhất có thể cho tới khi có lý do thật sự để chia sẻ nó. Đẩy state lên quá sớm thường làm tree khó suy luận hơn và tăng phạm vi rerender mà không tạo ra giá trị sản phẩm tương ứng.
