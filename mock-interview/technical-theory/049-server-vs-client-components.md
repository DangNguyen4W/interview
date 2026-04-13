# Question

When would you choose server components vs client components?

# English

I keep a component on the server when it mainly reads data, formats output, and does not need browser-only interactivity. I move it to the client when it needs hooks such as useState or useEffect, browser APIs, event handlers, subscriptions, or rich interaction.

The main trade-off is bundle and hydration cost versus interactivity. Server components help reduce client-side JavaScript and move more work out of the browser. Client components are necessary when the component must participate in runtime interaction.

# Tiếng Việt

Tôi giữ component ở server khi nó chủ yếu đọc dữ liệu, format output, và không cần browser-only interactivity. Tôi chuyển nó sang client khi nó cần các hook như useState hoặc useEffect, browser APIs, event handlers, subscriptions, hoặc rich interaction.

Trade-off chính là bundle và hydration cost đổi lấy interactivity. Server component giúp giảm JavaScript phía client và đẩy nhiều work ra khỏi browser. Client component là bắt buộc khi component phải tham gia vào tương tác runtime.
