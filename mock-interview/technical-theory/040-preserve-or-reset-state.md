# Question

How does React decide whether to preserve or reset component state?

# English

React preserves state when it sees the same component identity in the same position in the tree, or when keys intentionally preserve that identity. It resets state when identity changes, such as different component types or different keys.

The important mental model is that state is attached to element identity in the tree, not to the variable names in your source code. That is why keys and tree position directly affect state retention.

# Tiếng Việt

React giữ state khi nó thấy cùng một component identity ở cùng vị trí trong tree, hoặc khi key được dùng để cố ý giữ identity đó. Nó reset state khi identity thay đổi, ví dụ component type khác hoặc key khác.

Mental model quan trọng là: state gắn với element identity trong tree, chứ không gắn với tên biến trong source code. Đó là lý do key và vị trí trong tree ảnh hưởng trực tiếp tới việc state có được giữ lại hay không.
