# Question

What problems happen when you mutate state instead of replacing it immutably?

# English

Mutation can break change detection, leak updates into places that still expect the old value, and make state transitions harder to reason about over time. In React it often means the UI fails to rerender correctly or memoization becomes invalid because the reference did not change.

Immutable replacement keeps old and new snapshots distinct. That makes transitions easier to reason about and gives React a clearer signal about what actually changed.

# Tiếng Việt

Mutation có thể phá change detection, làm update rò rỉ vào những nơi vẫn đang kỳ vọng giá trị cũ, và làm state transition khó suy luận hơn theo thời gian. Trong React, điều đó thường dẫn tới việc UI không rerender đúng hoặc memoization mất hiệu lực vì reference không đổi.

Immutable replacement giữ snapshot cũ và mới tách biệt. Cách này giúp việc suy luận về transition rõ ràng hơn và cho React một tín hiệu rõ ràng hơn về phần nào thật sự đã đổi.
