# CSE122 — Phát triển ứng dụng Web cơ bản

Kho lưu trữ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU). Mỗi bài tập nằm trong một thư mục riêng và có tệp `README.md` độc lập.

## Mô tả

30 bài tập được xây dựng theo lộ trình từ cơ bản đến nâng cao: bố cục văn bản và hình ảnh tĩnh, danh sách, bảng dữ liệu, điều hướng neo nội bộ, Flexbox, CSS Grid, biểu mẫu HTML5, thẻ `figure`, xử lý sự kiện DOM bằng JavaScript và giao diện Bootstrap 6.

Quy chuẩn chung áp dụng cho từng thư mục bài tập:

- Mỗi bài một thư mục: `exNN/index.html`, `exNN/css/style.css`, `exNN/js/script.js` (nếu có tương tác), `exNN/images/`.
- Sử dụng đầy đủ thẻ ngữ nghĩa HTML5 (`main`, `header`, `nav`, `section`, `article`, `footer`).
- Khai báo biến màu sắc trong `:root` và tái sử dụng qua `var()`.
- Có `@media` responsive giúp hiển thị tốt trên cả máy tính và điện thoại.
- Có tệp `README.md` gồm các mục: Mô tả, Cài đặt & Chạy, Hướng dẫn sử dụng, Ảnh chụp màn hình và Tác giả & Liên hệ.
- Có tệp `.gitignore` loại bỏ tệp rác của hệ điều hành và trình soạn thảo.

## Cài đặt & Chạy

```bash
git clone https://github.com/nguyen26073luong-prog/cse122-2551261061.git
cd cse122-2551261061
```

Mở trực tiếp tệp `exNN/index.html` bằng trình duyệt Chrome hoặc Edge, hoặc chạy qua **Live Server** trên VS Code.

## Hướng dẫn sử dụng

| Bài tập | Chủ đề |
|---|---|
| [ex01](ex01/) | Trang thơ “Bốn mùa” (`<br>`, `<hr>`) |
| [ex02](ex02/) | Quảng cáo tour du lịch “Hành trình Trung Hoa” |
| [ex03](ex03/) | Trang giới thiệu Di sản Vịnh Hạ Long (Drop Cap, `float`) |
| [ex04](ex04/) | Trang giới thiệu Đà Nẵng (`<span>`, `<strong>`, `transform`) |
| [ex05](ex05/) | Trang giới thiệu Công ty Hoa tươi Nhân Ái (Grid 2 cột) |
| [ex06](ex06/) | Bảng danh sách “Các món ngon Hà Nội” |
| [ex07](ex07/) | Trang khuyến mãi dầu gội Double Rich |
| [ex08](ex08/) | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” |
| [ex09](ex09/) | Hồ sơ cá nhân trực tuyến (CV Online) |
| [ex10](ex10/) | Biểu mẫu liên hệ khách hàng (HTML5 Form) |
| [ex11](ex11/) | Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) |
| [ex12](ex12/) | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm |
| [ex13](ex13/) | Đồng hồ số điện tử thời gian thực (`setInterval`) |
| [ex14](ex14/) | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” |
| [ex15](ex15/) | Ứng dụng Máy tính bỏ túi đơn giản |
| [ex16](ex16/) | Ứng dụng Quản lý danh sách việc cần làm (To-do List) |
| [ex17](ex17/) | Kiểm tra dữ liệu biểu mẫu bằng JavaScript |
| [ex18](ex18/) | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột |
| [ex19](ex19/) | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” |
| [ex20](ex20/) | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter |
| [ex21](ex21/) | Bố cục cổng thông tin 4 vùng (`grid-template-areas`) |
| [ex22](ex22/) | Chuyển đổi giao diện Sáng / Tối (CSS Variables & JS) |
| [ex23](ex23/) | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom |
| [ex24](ex24/) | Bảng giá dịch vụ 3 gói chuyên nghiệp |
| [ex25](ex25/) | Trang du lịch với Navbar Drawer & Grid (Bootstrap 6) |
| [ex26](ex26/) | Form đăng ký CLB Lập trình Web (Bootstrap 6 + JS) |
| [ex27](ex27/) | Trang sản phẩm du lịch Card, Dialog & Accordion (Bootstrap 6) |
| [ex28](ex28/) | Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) |
| [ex29](ex29/) | Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) |
| [ex30](ex30/) | Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) |

## Cấu trúc thư mục

```text
cse122-2551261061/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── ket-qua.png
├── ex02/
│   └── ...
├── ex12/
│   ├── index.html
│   ├── README.md
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── Nen.gif
│       └── ket-qua.png
└── ex30/
    └── ...
```

## Tác giả & Liên hệ

- **Họ và tên:** Lương Vũ Đức Nguyên
- **Mã sinh viên:** 2551261061
- **Email:** nguyen26073luong@gmail.com
- **Trường:** Trường Đại học Thủy lợi (TLU)
- **Học phần:** CSE122 — Phát triển ứng dụng Web cơ bản
- **GitHub:** https://github.com/nguyen26073luong-prog
