# Question

Why do keys matter beyond list warnings?

# English

Keys are not only for removing warnings. They tell React how to match old and new children during reconciliation. Good keys preserve the correct state on the correct entity. Bad keys can move state to the wrong item, force remounts, or create subtle bugs in lists, forms, and animations.

So keys are really about identity, not syntax cleanliness.

# Tiếng Việt

Key không chỉ để hết warning. Chúng nói cho React cách match children cũ và mới trong quá trình reconciliation. Key tốt giúp giữ đúng state trên đúng entity. Key xấu có thể chuyển state sang item sai, ép remount, hoặc tạo ra bug tinh vi trong list, form, và animation.

Vì vậy bản chất của key là câu chuyện về identity, không phải chuyện làm cho code "đẹp cú pháp".
