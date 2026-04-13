# Question

What is derived state, and why can it become dangerous?

# English

Derived state is state copied or recomputed from another source of truth. It becomes dangerous when the duplicate version drifts from the original, because now the UI has two competing truths. The more transitions, async updates, and interdependent views the app has, the easier it is for derived state to become stale.

Derived state is not always wrong, but it is expensive. If you create it, you also inherit the synchronization burden.

# Tiếng Việt

Derived state là state được copy hoặc tính lại từ một source of truth khác. Nó trở nên nguy hiểm khi phiên bản duplicate bị lệch khỏi bản gốc, vì lúc đó UI có hai "sự thật" cạnh tranh nhau. Ứng dụng càng có nhiều transition, async update, và nhiều view phụ thuộc lẫn nhau thì derived state càng dễ bị stale.

Derived state không phải lúc nào cũng sai, nhưng nó đắt. Một khi đã tạo nó, bạn cũng gánh luôn chi phí đồng bộ hóa đi kèm.
