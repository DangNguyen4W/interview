# Question

How do race conditions happen in JavaScript async flows even in a single-threaded environment?

# English

Single-threaded execution does not prevent races because the race is about ordering of completion, not parallel CPU execution. Multiple async operations can start from different user intents and resolve later in an unexpected sequence. If the code assumes completion order equals start order, stale work can still win.

# Tiếng Việt

Single-threaded execution không ngăn được race vì race ở đây là câu chuyện về thứ tự hoàn thành, không phải về việc nhiều CPU thread chạy song song. Nhiều async operation có thể bắt đầu từ các user intent khác nhau và resolve sau đó theo một sequence bất ngờ. Nếu code giả định thứ tự hoàn thành sẽ giống thứ tự bắt đầu, stale work vẫn có thể thắng.
