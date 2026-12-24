# Bài tập Bootstrap - Bài 25: CSE.TLU Travel

## Mô tả

Trang giới thiệu các điểm du lịch Việt Nam (CSE.TLU Travel) sử dụng Bootstrap Navbar, Drawer menu và hệ thống lưới Grid 12 cột.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dialog>`.
- **Bootstrap Navbar & Drawer**: Thanh điều hướng đáp ứng (`.navbar`, `.lg:navbar-expand`) kết hợp `<dialog class="drawer drawer-end">` cho menu trên màn hình nhỏ.
- **Bootstrap Grid 12 cột**: Bố cục thẻ điểm đến bằng `.row` và `.md:col-4` với khoảng cách `.g-7`.
- **Bootstrap Card & Utilities**: Thẻ `.card` với `.h-100`, `.shadow-sm`, `.rounded-5`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).
