# Question

What is the difference between synchronous code, macrotasks, and microtasks in JavaScript?

# English

Synchronous code runs immediately on the current call stack. Macrotasks are larger scheduled tasks such as timers, DOM events, or message callbacks. Microtasks, such as Promise reactions, run after the current synchronous work finishes but before the browser moves on to the next macrotask and often before paint.

This ordering matters because it changes when UI updates, cleanup work, and follow-up callbacks actually happen.

# Tiếng Việt

Synchronous code chạy ngay lập tức trên call stack hiện tại. Macrotask là các task được schedule ở cấp lớn hơn như timer, DOM event, hoặc message callback. Microtask, ví dụ Promise reaction, chạy sau khi synchronous work hiện tại kết thúc nhưng trước khi browser chuyển sang macrotask tiếp theo và thường trước cả paint.

Thứ tự này quan trọng vì nó ảnh hưởng trực tiếp tới thời điểm UI update, cleanup work, và các callback tiếp theo thật sự xảy ra.
