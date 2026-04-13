# Question

What actually causes a React component to rerender?

# English

A React component rerenders when React has a reason to run that component again and compute its next output. The main causes are: the component's own state changes, its parent rerenders and React walks into that child again, a consumed context value changes, or an external store subscription reports a new snapshot.

The important mental model is that rerender means "React re-executes the component function to produce the next element tree." It does not mean the DOM will definitely change. React may rerender, compare the result with the previous tree, and then decide that little or nothing needs to be committed to the DOM.

# Tiếng Việt

Một component React rerender khi React có lý do để chạy lại component đó và tính ra output tiếp theo. Các nguyên nhân chính là: state của chính component thay đổi, parent rerender và React đi lại xuống child đó, context mà component đang consume thay đổi, hoặc external store báo có snapshot mới.

Mental model đúng là: rerender nghĩa là "React chạy lại component function để tạo element tree tiếp theo". Nó không có nghĩa là DOM chắc chắn sẽ đổi. React có thể rerender, so sánh kết quả với tree trước đó, rồi quyết định rằng gần như không cần commit gì thêm xuống DOM.
