# Question

What is the difference between props change, state change, and parent rerender?

# English

A state change starts inside the component itself. The component schedules an update because its own local data changed. A props change comes from outside: the parent provides different input to the child. A parent rerender is broader: React walks the parent subtree again, so the child may be re-evaluated even if the visible props look similar.

The key point is that these are different triggers, but all of them can end in the same result: React runs the child again. The performance question is not just "did the child rerender?" but "why did React decide it had to visit that child?"

# Tiếng Việt

State change bắt đầu từ bên trong chính component. Component tự schedule update vì dữ liệu local của nó đổi. Props change đến từ bên ngoài: parent đưa input khác vào cho child. Parent rerender thì rộng hơn: React đi lại cả subtree của parent, nên child vẫn có thể bị chạy lại dù props nhìn qua có vẻ giống nhau.

Điểm quan trọng là đây là các trigger khác nhau, nhưng đều có thể dẫn đến cùng một kết quả: React chạy lại child. Câu hỏi về performance không chỉ là "child có rerender không?" mà là "vì sao React phải đi lại vào child đó?"
