# ex12 — Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Mô tả

- Tờ lịch bloc 4 dòng (`#ket-qua` có `aria-live="polite"`), lời chào theo giờ và form tra cứu không tải lại trang.
- `js/script.js` xử lý `submit` bằng `event.preventDefault()`, tính thứ tiếng Việt qua `Intl.DateTimeFormat('vi-VN')` và báo lỗi inline trong `#thong-bao-loi`.
- Biến `:root` và `@media (max-width: 480px)`.

## Cài đặt & Chạy

```bash
git clone https://github.com/nguyen26073luong-prog/cse122-2551261061.git
cd cse122-2551261061/ex12
```

Mở tệp `index.html` bằng trình duyệt Chrome hoặc Edge. Không cần cài đặt thêm thư viện ngoài.

## Hướng dẫn sử dụng

1. Mở `index.html` để xem ngày hiện tại và lời chào theo khung giờ.
2. Nhập Ngày, Tháng, Năm hợp lệ rồi bấm *In lịch* để cập nhật tờ lịch ngay lập tức.
3. Thử nhập ngày không hợp lệ (vd `30/02/2026`) để kiểm tra thông báo lỗi inline.

## Ảnh chụp màn hình

![Kết quả ex12](images/ket-qua.png)

*Hình minh họa: giao diện ex12 hiển thị trên trình duyệt máy tính.*

## Tác giả & Liên hệ

- **Họ và tên:** Lương Vũ Đức Nguyên
- **Mã sinh viên:** 2551261061
- **Email:** nguyen26073luong@gmail.com
- **Học phần:** CSE122 — Phát triển ứng dụng Web cơ bản
- **GitHub:** https://github.com/nguyen26073luong-prog
