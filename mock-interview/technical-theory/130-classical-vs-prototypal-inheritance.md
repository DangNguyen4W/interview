# Question

2.3 What is the difference between classical inheritance and prototypal inheritance?

# English

Classical inheritance means instances inherit from classes, like inheriting from a blueprint. It creates subclass relationships and hierarchical class taxonomies. Instances are usually created through constructor functions with the `new` keyword. This style may or may not use the `class` keyword from ES6.

Prototypal inheritance means instances inherit directly from other objects. Instances are usually created through factory functions or `Object.create()`. Objects can also be composed from multiple sources, which makes selective inheritance easier.

# Tiếng Việt

Kế thừa cổ điển có nghĩa là instance kế thừa từ class, giống như kế thừa từ một bản thiết kế. Nó tạo ra quan hệ subclass và hệ phân cấp class theo dạng phân tầng. Instance thường được tạo thông qua constructor function với từ khóa `new`. Cách này có thể dùng hoặc không dùng từ khóa `class` của ES6.

Kế thừa dựa trên prototype có nghĩa là instance kế thừa trực tiếp từ object khác. Instance thường được tạo bằng factory function hoặc `Object.create()`. Object cũng có thể được ghép từ nhiều nguồn khác nhau, giúp việc kế thừa có chọn lọc trở nên dễ hơn.
