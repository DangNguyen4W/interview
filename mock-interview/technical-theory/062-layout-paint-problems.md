# Question

What kinds of frontend problems come from layout or paint work rather than React logic?

# English

Problems such as janky scrolling, slow resizing, layout shift, expensive shadows or blur effects, heavy animations, and frequent forced reflow often come more from layout and paint than from React itself. In these cases, optimizing component logic alone is not enough. The browser rendering pipeline has to be analyzed too.

# Tiếng Việt

Những vấn đề như scroll bị giật, resize chậm, layout shift, shadow hoặc blur effect đắt, animation nặng, và forced reflow thường đến từ layout và paint nhiều hơn là từ chính React. Trong các trường hợp này, tối ưu component logic thôi là chưa đủ. Browser rendering pipeline cũng phải được phân tích.
