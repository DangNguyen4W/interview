# Question

Why does object identity matter for React rendering and memoization?

# English

React and many memoization checks rely on reference equality, not deep semantic equality. If a new object or function is created on every render, React may treat it as changed even when the content looks the same. Stable identity helps bailout logic, while unstable identity spreads unnecessary work through the tree.

# Tiếng Việt

React và nhiều kiểm tra memoization dựa vào reference equality, không dựa vào deep semantic equality. Nếu một object hoặc function mới được tạo ở mỗi lần render, React có thể coi nó là đã thay đổi dù nội dung nhìn qua có vẻ giống nhau. Identity ổn định giúp bailout logic hoạt động, còn identity không ổn định sẽ lan truyền công việc không cần thiết xuống tree.
