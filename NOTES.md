# Thiệp cưới online — Huy & Hằng · 20.12.2026

Link: https://huynl21.github.io/huyle_chloe_wed_std_20_dec/

Thiệp nhà gái 25.12.2026: https://huynl21.github.io/huyle_chloe_wed_std_20_dec/25-dec/ (phần khác biệt nằm trong `src/nha-gai.py`)

## Cách dùng
- **Gửi chung 1 link cho mọi người.** Khi mở, khách tự điền tên/nickname → tên được "viết" lên bìa → chạm để bìa gấp đôi mở ra 2 bên → thiệp, báo hỷ, ảnh tải về đều mang tên họ. Trình duyệt nhớ tên cho lần mở sau (có nút "Đổi tên").
- **Hoặc link điền sẵn tên:** `.../?to=Anh%20Minh` (thêm `&xh=cháu` để đổi chữ "con" trong thiệp báo hỷ). Tạo hàng loạt ở `tao-thiep.html`.
- Cuối trang: **Tải ảnh thiệp** → PNG đúng mẫu thiệp trắng, có tên khách (điện thoại: mở bảng chia sẻ → "Lưu hình ảnh").

## Files
| File | Nội dung |
|---|---|
| `index.html` | Thiệp gửi khách (đã ghép sẵn, chạy độc lập) |
| `tao-thiep.html` | Cho cô dâu chú rể: ảnh/PDF theo tên (cả danh sách), link riêng |
| `src/` | Nguồn: `a.html` (trang), `card.css` (thiệp), `render.js` (vẽ ảnh PNG/PDF), `base.css` |
| `og.jpg` | Ảnh xem trước khi gửi link qua Zalo/Messenger |

## Sửa nội dung
Sửa trong `src/` → chạy `python build.py` → commit & push. Chữ trên thiệp web nằm trong `src/a.html`; chữ trên ảnh tải về nằm trong `src/render.js` (sửa cả hai cho khớp).

Font: tên cô dâu chú rể = *Monsieur La Doulaise* (gần giống Juliette Script, không dấu); tên khách = *Pinyon Script* (có dấu); chữ in = *EB Garamond*.

## Thông báo
Khách mở thiệp / gửi hồi âm → Apps Script (URL trong `src/a.html`) → Google Sheet + mail. Mã nguồn script: `Desktop/wedding-thong-bao/`.
