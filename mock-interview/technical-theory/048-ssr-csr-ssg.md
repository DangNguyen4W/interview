# Question

How do you think about SSR vs CSR vs SSG in Next.js?

# English

I choose between SSR, CSR, and SSG based on when the data is known, where the rendering cost should happen, and how much initial HTML actually matters. SSG is best when the content is stable enough to be prepared ahead of time. SSR is useful when the first response needs request-time data from the server. CSR is a good fit when the page is mostly interaction-heavy and the first HTML is not the main source of value.

The senior-level trade-off is not "which one is faster" in the abstract. The real question is: where should the work happen, who owns the data at first render, and what kind of startup cost is acceptable for this page?

# Tiếng Việt

Tôi chọn giữa SSR, CSR, và SSG dựa trên việc dữ liệu được biết khi nào, chi phí render nên xảy ra ở đâu, và initial HTML thực sự quan trọng tới mức nào. SSG phù hợp nhất khi nội dung đủ ổn định để được chuẩn bị từ trước. SSR hữu ích khi response đầu tiên cần dữ liệu ở thời điểm request từ server. CSR hợp với các trang nặng về tương tác, nơi HTML ban đầu không phải nguồn giá trị chính.

Trade-off ở mức senior không phải là "cái nào nhanh hơn" theo kiểu chung chung. Câu hỏi thật là: công việc nên diễn ra ở đâu, ai own dữ liệu ở lần render đầu tiên, và startup cost nào là chấp nhận được cho page này?
