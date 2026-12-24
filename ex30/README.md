# Bài tập Bootstrap - Bài 30: CSE.TLU Admin

## Mô tả

Trang bảng điều khiển quản trị học phần Web (CSE.TLU Admin) gồm thanh điều hướng bên (Sidebar), thẻ thống kê và thanh tiến trình (Progress Bar) bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`.
- **Bố cục Admin (Sidebar + Main)**: Kết hợp `.container-fluid`, `.row.g-0.min-vh-100.layout`, thanh bên `.sidebar.bg-inverse` và vùng nội dung `.col`.
- **Bootstrap Nav dọc**: Menu điều hướng `.nav.flex-column` với trạng thái `.active.bg-primary`.
- **Bootstrap Card & Progress Bar**: Thẻ thống kê `.card.shadow-sm.border-0` kết hợp `.progress` và `.progress-bar.theme-primary`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).
