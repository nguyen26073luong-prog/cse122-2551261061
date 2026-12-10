# CSE122 - Lập trình Web (`cse122-2551261061`)

Repository lưu trữ bài tập thực hành môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Cấu trúc thư mục

Mỗi bài tập được tổ chức trong một thư mục riêng (`ex01/` – `ex30/`) theo quy chuẩn:

```text
cse122-2551261061/
├── .gitignore
├── README.md
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
├── ex02/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
└── ...
```

## Danh sách bài tập (Phần 1: Bài 01 – Bài 11)

| Thư mục | Tên bài tập | Kỹ thuật chính |
|---|---|---|
| `ex01/` | Trang thơ “Bốn mùa” | HTML5 cơ bản, CSS Box Model, căn giữa, đường kẻ `<hr>` |
| `ex02/` | Quảng cáo tour du lịch “Hành trình Trung Hoa” | Gradient nền, `float: right`, `text-shadow`, responsive |
| `ex03/` | Trang giới thiệu Di sản Vịnh Hạ Long | Thẻ ngữ nghĩa `<article>`, Drop Cap `::first-letter`, `float` |
| `ex04/` | Trang giới thiệu thành phố Đà Nẵng | Tiêu đề 2 dòng `<span>`, `object-fit: cover`, Drop Cap, `transform` |
| `ex05/` | Trang giới thiệu Công ty Hoa tươi Nhân Ái | CSS Grid 2 cột, `list-style-type: square` & `circle` |
| `ex06/` | Bảng danh sách “Các món ngon Hà Nội” | Bảng ngữ nghĩa `<table>`, `border-collapse`, `:nth-child(even)` |
| `ex07/` | Chương trình khuyến mãi Double Rich | Dải tiêu đề kép, Grid 2 cột có vạch phân cách dọc |
| `ex08/` | Cổng thông tin “Ai? Cái gì? Ở đâu?” | Sidebar menu cố định, liên kết neo nội bộ, `scroll-behavior: smooth` |
| `ex09/` | Hồ sơ cá nhân trực tuyến (CV Online) | Grid 2 cột, avatar chữ tròn bằng CSS, thẻ kỹ năng viên thuốc |
| `ex10/` | Biểu mẫu liên hệ khách hàng | HTML5 Form (`text`, `email`, `tel`, `select`, `textarea`, `checkbox`) |
| `ex11/` | Thư viện ảnh danh thắng Việt Nam | `<figure>` / `<figcaption>`, Grid 3 cột trên nền tối |

## Công nghệ sử dụng

- **HTML5** ngữ nghĩa (`<header>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<figure>`, `<footer>`)
- **CSS3** (CSS Variables `:root`, Flexbox, CSS Grid, `@media` Responsive, `transform` & `transition`)
- **JavaScript (ES6+)** & **Bootstrap 5.3** (cho các bài từ Bài 12 – Bài 30)

## Hướng dẫn xem bài

1. Clone repository về máy:
   ```bash
   git clone https://github.com/nguyen26073luong-prog/cse122-2551261061.git
   ```
2. Mở tệp `index.html` trong từng thư mục `exNN/` bằng trình duyệt (Chrome/Edge) hoặc dùng **Live Server** trong VS Code.
