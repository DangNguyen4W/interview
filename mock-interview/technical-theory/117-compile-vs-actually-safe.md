# Question

What is the difference between making TypeScript code compile and making the model actually safe?

# English

Making code compile only proves that the type checker accepted the annotations. Making the model actually safe means the type model reflects real business constraints and prevents invalid states from being represented easily. A compiling model can still be weak if it uses broad types, too many optionals, or any-casts.

# Tiếng Việt

Làm cho code compile chỉ chứng minh rằng type checker đã chấp nhận annotation. Làm cho model thật sự an toàn nghĩa là type model phản ánh đúng business constraint và ngăn invalid state được biểu diễn một cách dễ dàng. Một model compile được vẫn có thể yếu nếu nó dùng broad type, quá nhiều optional, hoặc any-cast.
