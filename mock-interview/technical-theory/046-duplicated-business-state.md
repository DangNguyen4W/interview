# Question

What happens when you duplicate the same business state in multiple places?

# English

You increase synchronization cost and multiply the number of failure paths. Each copy needs to stay consistent with the others, and one missed or delayed update can make the UI contradictory. Over time, this also makes debugging slower because the team loses certainty about which copy is authoritative.

# Tiếng Việt

Bạn làm tăng chi phí đồng bộ và nhân số lượng failure path lên. Mỗi bản sao đều cần giữ nhất quán với các bản còn lại, và chỉ một update bị lỡ hoặc bị trễ cũng đủ làm UI trở nên mâu thuẫn. Về lâu dài, điều này còn làm debug chậm hơn vì team mất đi sự chắc chắn về việc bản nào mới là authoritative.
