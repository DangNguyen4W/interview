# Question

2.4 When is prototypal inheritance an appropriate choice?

# English

There is more than one type of prototypal inheritance:
- Delegation (i.e., the prototype chain).
- Concatenative (i.e. mixins, `Object.assign()`).
- Functional (Not to be confused with functional programming. A function used to create a closure for private state/encapsulation).

Each type of prototypal inheritance has its own set of use-cases, but all of them are equally useful in their ability to enable composition, which creates has-a or uses-a or can-do relationships as opposed to the is-a relationship created with class inheritance.

# Tiếng Việt

Có nhiều hơn một kiểu kế thừa dựa trên prototype:
- Delegation (tức là prototype chain).
- Concatenative (ví dụ mixin, `Object.assign()`).
- Functional (không nên nhầm với functional programming. Đây là cách dùng function để tạo closure cho private state hoặc encapsulation).

Mỗi kiểu kế thừa dựa trên prototype có nhóm use case riêng, nhưng tất cả đều hữu ích ở khả năng hỗ trợ composition, tức là tạo ra các quan hệ kiểu has-a, uses-a, hoặc can-do, thay vì quan hệ is-a như trong kế thừa class.
