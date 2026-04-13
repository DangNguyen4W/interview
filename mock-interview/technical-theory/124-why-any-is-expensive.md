# Question

Why is "just use any" expensive in a long-lived frontend codebase?

# English

Any removes the type system exactly where the codebase most needs help: boundaries, data models, and refactors. It lets invalid assumptions spread silently and makes future changes riskier because the compiler can no longer point to broken paths.

The cost usually appears later, not immediately. You pay through weaker refactors, lower confidence, and more runtime bugs in places the team thought were already "typed."

# Tiếng Việt

Any loại bỏ type system đúng ở những nơi codebase cần được bảo vệ nhất: boundary, data model, và refactor. Nó để các giả định sai lan truyền trong im lặng và làm các thay đổi về sau rủi ro hơn vì compiler không còn chỉ ra broken path.

Chi phí thường xuất hiện muộn chứ không hiện ra ngay. Bạn sẽ trả bằng refactor yếu hơn, confidence thấp hơn, và nhiều runtime bug hơn ở những nơi team tưởng là đã "có type rồi".
