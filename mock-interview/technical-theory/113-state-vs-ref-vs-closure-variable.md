# Question

What is the difference between storing something in state, ref, and a closure variable?

# English

State participates in React's rendering model and triggers rerenders when updated. A ref stores mutable data across renders without triggering a rerender. A closure variable belongs to one render snapshot, so later callbacks may still see that older captured value rather than the latest one.

The key difference is not just storage location. It is whether the value participates in rendering, survives across renders, and stays fresh for asynchronous logic.

# Tiếng Việt

State tham gia vào rendering model của React và trigger rerender khi được update. Ref lưu mutable data xuyên qua nhiều render mà không trigger rerender. Closure variable thuộc về một render snapshot cụ thể, nên callback chạy sau có thể vẫn thấy giá trị cũ đã capture thay vì giá trị mới nhất.

Khác biệt quan trọng không chỉ là nơi lưu. Nó nằm ở việc giá trị đó có tham gia vào rendering không, có sống xuyên qua nhiều render không, và có còn "tươi" đối với async logic hay không.
