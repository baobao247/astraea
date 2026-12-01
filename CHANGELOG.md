# Changelog — Astraea · Tarot (Local Beta)

## v0.2.0-beta (2026-12-01)
- **Sửa lỗi ảnh & Service Worker**: Cập nhật `sw.js` (`astraea-tarot-v2-beta`) tự động warm-cache toàn bộ 78 lá bài theo từng cụm nhỏ, kiểm tra đúng MIME ảnh trước khi lưu cache, tránh trả về `undefined` khi mạng nghẽn, và bổ sung `createResilientCardImg` tự thử tải lại khi gặp lỗi mạng tạm thời.
- **Sửa lỗi 3D lật bài & cuộn quạt bài**: Chuyển cơ chế lật sang bật lớp `.is-flipped` trực tiếp trên phần tử DOM hiện có để hiệu ứng xoay 3D mượt mà; giữ nguyên vị trí cuộn quạt bài và căn giữa 78 lá khi mới trải.
- **Chiều sâu Tarot tự nhiên hơn**:
  - Bổ sung nghi thức **Xào thêm nhịp** & **Cắt bộ bài (`cutDeck`)** trước khi trải quạt hoặc chia 3 tụ.
  - Bổ sung **Lá Đáy Bộ Bài (Shadow Card)** — dòng chảy nền ẩn dưới trải bài, song hành cùng **+1 Lá Bổ Sung (Clarifier)**.
  - Bổ sung giải nghĩa đa ngữ cảnh (**Tổng quan · Tình cảm · Công việc · Nội tâm**) và **4 Lăng Kính Lá Ngược** cho trọn bộ **78/78 lá bài**.
  - Nâng cấp Tổng Luận 3 Lá với **Hành trình Kẻ Khờ**, **Bộ bài chiếm ưu thế**, **Nhịp Số Học** và **Lá Hoàng Gia**.
  - Thêm 2 trải bài mới (*Chữa Lành* & *Quyết Định*), nút **Sao chép tóm tắt**, Cẩm nang Tarot dạng `<details>` accordion trong Thư Viện, và `<meta http-equiv="Content-Security-Policy">`.

## v0.1.0-beta (2026-12-01)
- Khởi tạo bản Beta cục bộ với trọn bộ 78 tranh gốc Rider-Waite-Smith 1909, 2 chế độ chọn bài, +1 Clarifier, tiện ích vũ trụ và Nhật Ký cục bộ.
