# Question

What kinds of bugs happen because of undefined or partially loaded data in React apps?

# English

You get crashes, inconsistent fallbacks, flickering states, invalid assumptions in derived logic, and effects running with incomplete input. Partial data bugs are dangerous because the UI can look mostly correct while one missing field quietly breaks a later path.

# Tiếng Việt

Bạn sẽ gặp crash, fallback không nhất quán, state nhấp nháy, giả định sai trong derived logic, và effect chạy với input chưa đầy đủ. Bug kiểu partial data rất nguy hiểm vì UI có thể nhìn gần như đúng, trong khi chỉ một field bị thiếu cũng đủ phá một flow ở bước sau.
