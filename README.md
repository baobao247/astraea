# Astraea — Không Gian Tarot 78 Lá Cổ Điển

**Astraea** là ứng dụng web tĩnh client-first xem và chiêm nghiệm bài Tarot theo chuẩn **Rider-Waite-Smith 1909**, thiết kế theo phong cách bản đồ sao thiên văn cổ điển — tập trung vào trải nghiệm cảm xúc, kiến thức Tarot truyền thống và quyền riêng tư 100% cục bộ.

* **Live Demo (GitHub Pages)**: `https://baobao247.github.io/astraea/`
* **Portfolio Hub**: [`in4`](https://baobao247.github.io/in4/)

---

## Điểm Nổi Bật

* **Trọn bộ 78 tranh gốc Rider-Waite-Smith 1909** (Public Domain, lưu cục bộ kèm Service Worker offline-first) & mặt sau thiên cầu đối xứng 180°.
* **2 nghi thức rút bài tự nhiên**:
  * **Cách 1 — Xào bài, Cắt bài & Tự bốc 3 lá** trên quạt 78 lá (Fisher-Yates chuẩn ngẫu nhiên `crypto.getRandomValues`).
  * **Cách 2 — Chia 3 tụ bài & Chọn 1 tụ** (*Sao Bắc Đẩu · Trăng Non · Tinh Vân Cổ*).
* **Mở rộng tầng sâu tùy chọn**:
  * **+1 Lá Bổ Sung (Clarifier)** tuân thủ *One-Card Limit* (cho cả trải bài hoặc làm rõ riêng từng lá).
  * **Lá Đáy Bộ Bài (Shadow Card)** soi dòng chảy nền ẩn dưới trải bài.
* **Giải nghĩa đa ngữ cảnh & Tổng luận Tarot thực thụ**:
  * Đủ 78 lá với góc nhìn **Tổng quan · Tình cảm · Công việc · Nội tâm** + **4 Lăng Kính Lá Ngược**.
  * Tổng luận 3 lá dựa trên **Hành trình Kẻ Khờ**, **Elemental Dignities (Tứ Nguyên Tố)**, **Số học** và **Lá Hoàng Gia**.
* **Tiện ích vũ trụ đi kèm**:
  * **Lá Bài Hôm Nay**, **Chu Kỳ Mặt Trăng thiên văn thực tế**, **Lá Bản Mệnh & Năm Cá Nhân**, **Nhịp Thở Ánh Trăng 4–4–6**, **Thông Điệp Nhanh 1 Lá**, **Thư Viện 78 Lá + Cẩm Nang Tarot**, **Nhật Ký cục bộ** (tìm kiếm, sửa ghi chú, xem lại tổng luận, xuất/nhập JSON), **Chia sẻ / Sao chép tóm tắt**, và **Xuất Thẻ Thông Điệp PNG**.

---

## Chạy Cục Bộ & Kiểm Thử

```powershell
# Khởi chạy local server tại thư mục dự án
python -m http.server 8799 --bind 127.0.0.1

# Chạy toàn bộ test tự động (Node 20+)
node --test tests/*.test.mjs

# Kiểm tra toàn vẹn 78 ảnh gốc
python scripts/fetch-rws-cards.py --verify
```

---

## Bản Quyền & Nguồn Tranh

* Mã nguồn phát hành theo giấy phép [MIT License](LICENSE).
* Bộ tranh **Rider-Waite-Smith (1909)** minh họa bởi Pamela Colman Smith thuộc **Phạm vi Công cộng (Public Domain)**, nguồn scan lịch sử từ Wikimedia Commons.
