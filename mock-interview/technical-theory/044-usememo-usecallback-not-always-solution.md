# Question

Why is useMemo or useCallback not always a real performance solution?

# English

They only cache computation or stabilize references. They do not fix broad subscriptions, oversized component trees, or wrong state ownership. If the real problem is architectural, memo hooks only hide the symptoms while adding dependency complexity and maintenance cost.

In other words, they can help with the last mile, but they are a weak substitute for good state boundaries and good rendering scope.

# Tiếng Việt

Chúng chỉ cache computation hoặc làm ổn định reference. Chúng không sửa được broad subscription, component tree quá to, hay state ownership sai. Nếu gốc vấn đề là kiến trúc, các memo hook chỉ che triệu chứng trong khi lại thêm độ phức tạp về dependency và chi phí bảo trì.

Nói cách khác, chúng có thể giúp ở "đoạn cuối", nhưng là một sự thay thế rất yếu cho state boundary và render scope được thiết kế đúng.
