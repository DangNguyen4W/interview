# Question

What happens between React commit and the browser paint step?

# English

After React commits DOM changes, the browser still needs to recalculate style, perform layout if geometry changed, and then paint and composite the final pixels. So a committed React update is not yet the same thing as pixels already visible to the user.

This distinction matters because some performance problems come after React is already done. React can be fast while layout or paint is still expensive.

# Tiếng Việt

Sau khi React commit DOM changes, browser vẫn còn phải recalculate style, thực hiện layout nếu geometry thay đổi, rồi paint và composite ra pixels cuối cùng. Vì vậy một React update đã commit vẫn chưa đồng nghĩa với việc user đã nhìn thấy pixels mới trên màn hình.

Phân biệt này quan trọng vì có những vấn đề performance xảy ra sau khi React đã xong việc. React có thể chạy nhanh trong khi layout hoặc paint vẫn rất đắt.
