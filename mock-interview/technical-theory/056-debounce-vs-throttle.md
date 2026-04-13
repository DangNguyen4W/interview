# Question

What is the difference between debounce and throttle, and when would you use each?

# English

Debounce waits until activity stops before running the work, so it is useful when only the final value matters, such as search input. Throttle limits how often work can run during a stream of events, so it fits scroll, resize, and pointer movement better.

Debounce is about collapsing bursts into one final action. Throttle is about controlling rate while the stream is still active.

# Tiếng Việt

Debounce đợi cho activity dừng lại rồi mới chạy công việc, nên phù hợp khi chỉ giá trị cuối cùng mới quan trọng, ví dụ search input. Throttle giới hạn tần suất công việc được chạy trong một luồng event liên tục, nên hợp hơn với scroll, resize, và pointer movement.

Debounce là để gom burst thành một hành động cuối cùng. Throttle là để kiểm soát tốc độ khi luồng event vẫn đang tiếp tục.
