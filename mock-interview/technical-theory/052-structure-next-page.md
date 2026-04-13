# Question

How would you structure a Next.js page with server data and interactive client UI?

# English

I would keep the page shell and initial server-owned data on the server side, then isolate only the interactive islands that truly need client runtime. The server component should establish the initial data boundary, and the client components should take over only for interaction, local state, subscriptions, or browser APIs.

This structure keeps bundle size smaller, limits hydration scope, and makes ownership clearer. The server should prepare the initial read model; the client should own the interaction that cannot exist without the browser.

# Tiếng Việt

Tôi sẽ giữ page shell và server-owned data ban đầu ở phía server, sau đó chỉ tách ra những interactive islands thật sự cần client runtime. Server component nên thiết lập initial data boundary, còn client component chỉ takeover cho interaction, local state, subscriptions, hoặc browser APIs.

Cấu trúc này giúp giữ bundle nhỏ hơn, giới hạn hydration scope, và làm ownership rõ hơn. Server nên chuẩn bị initial read model; client nên own phần tương tác không thể tồn tại nếu thiếu browser.
