# Question

What problem does the virtual DOM actually solve?

# English

The virtual DOM gives React an intermediate tree model so UI can be described declaratively and compared before mutating the real DOM. It is not "free speed" by itself. The important value is that React can compute the next UI state, compare it with the previous one, and then apply a controlled set of host updates.

In other words, the virtual DOM is a reasoning layer. It lets React decouple "what the UI should become" from "how to mutate the real DOM to get there."

# Tiếng Việt

Virtual DOM cho React một tree model trung gian để UI được mô tả theo kiểu declarative và được so sánh trước khi mutate DOM thật. Nó không phải "miễn phí tốc độ" tự thân. Giá trị quan trọng là React có thể tính ra UI state tiếp theo, so sánh với state trước đó, rồi apply một tập host updates được kiểm soát.

Nói cách khác, virtual DOM là một lớp suy luận. Nó giúp React tách "UI nên trở thành gì" khỏi "cần mutate DOM thật như thế nào để đạt tới trạng thái đó".
