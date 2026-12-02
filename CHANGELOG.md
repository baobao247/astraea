# Changelog — Astraea

## v1.0.0 (2026-12-02)
- **Phát hành chính thức dưới tên Astraea** (`https://baobao247.github.io/astraea/`), loại bỏ nhãn Beta, bổ sung `.nojekyll`, `README.md`, `LICENSE`, OpenGraph/Twitter/JSON-LD SEO và đồng bộ liên kết `← in4` giữa local và GitHub Pages.
- **Sửa triệt để các lỗi ẩn sau kiểm tra toàn dự án**:
  - Sửa lỗi mất ghi chú khi bấm `Hủy` trong trình sửa ghi chú Nhật Ký.
  - Giữ nguyên thứ tự bộ bài đã xào nhiều nhịp & cắt vật lý (`preserveOrder`) khi trải quạt 78 lá hoặc chia 3 tụ.
  - Ngăn việc dựng lại DOM khi thêm `+1 Clarifier` hoặc `Lá Đáy Bộ Bài`, đồng thời hủy timer lật bài khi `Trải ván mới`.
  - Sửa nhịp chuyển động vòng thở 4–4–6 để CSS transition chạy mượt không bị reset mỗi giây và tự dừng khi ẩn tab.
  - Mở rộng khung xuất ảnh Keepsake PNG (`1080×1680`) tránh chồng chữ ở chân thẻ khi có đủ Ý niệm + Clarifier + Shadow Card.
  - Loại bỏ toàn bộ `style` inline khỏi `index.html`.
- **Nâng cấp trải nghiệm đọc & chiêm nghiệm**:
  - Hiển thị trực tiếp **Pha Mặt Trăng hôm nay** trên thanh tiêu đề và bổ sung nút **Cỡ chữ: Vừa / Lớn** lưu theo tùy chọn người dùng.
  - Bổ sung thanh **tìm kiếm Nhật Ký**, tính năng **Xem lại tổng luận** cho từng bản ghi đã lưu, và hỗ trợ **Web Share API**.

## v0.2.0-beta (2026-12-01)
- Sửa warm-cache Service Worker cho 78 lá, thêm `createResilientCardImg`, sửa lỗi lật 3D và giữ vị trí cuộn quạt bài, bổ sung cắt bộ bài, Lá Đáy Bộ Bài, giải nghĩa đa ngữ cảnh 78 lá, 4 Lăng Kính Lá Ngược, Cẩm nang Tarot `<details>` accordion và CSP.

## v0.1.0-beta (2026-12-01)
- Khởi tạo bản Beta cục bộ với trọn bộ 78 tranh gốc Rider-Waite-Smith 1909, 2 chế độ chọn bài, +1 Clarifier, tiện ích vũ trụ và Nhật Ký cục bộ.
