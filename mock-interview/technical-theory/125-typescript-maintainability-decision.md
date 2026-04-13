# Question

What is one TypeScript decision that improves maintainability in a real product?

# English

One strong decision is to model business states explicitly instead of hiding them behind optional fields and loose objects. When the type model matches the real state machine, UI code becomes clearer, refactors become safer, and invalid states become much harder to ship.

# Tiếng Việt

Một quyết định TypeScript rất mạnh là model business state một cách explicit thay vì che chúng phía sau optional field và object lỏng lẻo. Khi type model khớp với state machine thật, UI code rõ ràng hơn, refactor an toàn hơn, và invalid state trở nên khó bị ship hơn rất nhiều.
