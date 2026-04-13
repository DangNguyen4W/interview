# Question

What kinds of problems happen when list items do not have stable identity?

# English

Without stable identity, React cannot reliably preserve the correct state, memoization loses value, and updates may appear on the wrong item. In real products, this shows up as wrong selection, broken input retention, animation glitches, and confusing behavior after reordering.

# Tiếng Việt

Khi list item không có stable identity, React không thể giữ đúng state một cách đáng tin, memoization mất giá trị, và update có thể xuất hiện trên item sai. Trong sản phẩm thật, điều đó hiện ra dưới dạng selection sai, input retention bị hỏng, animation glitch, và hành vi khó hiểu sau khi reorder.
