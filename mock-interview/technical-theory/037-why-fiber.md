# Question

Why did React move to Fiber?

# English

The older reconciler processed rendering in a deep synchronous stack. That meant long renders were hard to interrupt, which made it difficult to keep the UI responsive under heavier workloads. Fiber was introduced so React could break work into units, prioritize urgent updates, pause lower-priority rendering, and resume later.

So the reason was not "React wanted to be fancy." The reason was scheduling control and responsiveness under real application load.

# Tiếng Việt

Reconciler cũ xử lý rendering theo một stack đồng bộ sâu. Điều đó khiến các render dài rất khó bị ngắt quãng, và vì vậy khó giữ UI responsive khi workload nặng hơn. Fiber được đưa vào để React có thể chia work thành các đơn vị nhỏ, ưu tiên update khẩn cấp, tạm dừng render ưu tiên thấp, rồi tiếp tục sau.

Vì vậy lý do không phải là "React muốn phức tạp hơn". Lý do thật là cần kiểm soát scheduling và giữ responsiveness khi ứng dụng chịu tải thực tế.
