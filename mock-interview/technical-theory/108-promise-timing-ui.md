# Question

How can Promise timing affect UI behavior in frontend applications?

# English

Promise callbacks run as microtasks, so they often execute sooner than developers intuitively expect compared with timers or later browser work. That can change the order in which state updates, cleanup, and transitions happen. If code assumes a simpler linear timeline, Promise timing can create subtle UI bugs.

# Tiếng Việt

Promise callback chạy dưới dạng microtask, nên chúng thường execute sớm hơn trực giác của nhiều người so với timer hoặc các browser work diễn ra sau đó. Điều này có thể làm đổi thứ tự state update, cleanup, và transition. Nếu code giả định một timeline đơn giản hơn thực tế, Promise timing sẽ tạo ra các bug UI khá tinh vi.
