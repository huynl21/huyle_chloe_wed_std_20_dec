# Thiệp cưới online — Huy & Hằng

**Câu hỏi:** Thiệp online (xem ~100% trên điện thoại) nên trông/tương tác thế nào?

## Files gửi khách / dùng
| File | Dành cho | Trải nghiệm |
|---|---|---|
| `thiep-cuoi-A-phong-bi.html` | Khách | Phong bì + nơ → chạm mở → cuộn dọc 1 cột: thiệp · đếm ngược · thời gian & bản đồ · hồi âm. Thanh điều hướng nổi dưới đáy (vừa ngón cái). |
| `thiep-cuoi-B-luot-thiep.html` | Khách | Bìa gấp đôi (logo tách qua nếp gấp) → 4 trang toàn màn hình vuốt ngang kiểu Stories: thiệp mời · tiệc cưới · hồi âm · hẹn gặp. |
| `tao-thiep.html` | Cô dâu chú rể | Điền tên khách → xem trước → Lưu ảnh PNG / Tải PDF / Gửi link riêng. Nhiều khách: mỗi dòng 1 tên → 1 file PDF nhiều trang + danh sách link. |

Thiệp theo mẫu letterpress song ngữ (ảnh tham chiếu 2 & 3): EB Garamond chữ in hoa giãn chữ + Pinyon Script cho tên cô dâu chú rể, chữ 囍 dập chìm, viền khung kép.

**Link cá nhân:** `...html?to=Anh%20Minh&xh=cháu` (`xh` thay chữ "con" trong "lễ thành hôn của … chúng tôi").

## Sửa nội dung
- Chữ trên thiệp (online): `src/card-top.html`, `src/card-bottom.html`
- Chữ trên ảnh/PDF: `src/render.js` (vẽ canvas — sửa song song với 2 file trên)
- Sau khi sửa: `python build.py` → sinh lại 3 file HTML (logo, CSS, JS nhúng sẵn).

## Trước khi gửi thật
- Đăng cả 3 file lên **cùng một thư mục** trên web (GitHub Pages / Netlify…) thì link cá nhân mới chạy.
- Hồi âm hiện chỉ lưu trong trình duyệt của khách → cần nối Google Form/Sheet nếu muốn nhận.
- `logo.png` lấy từ ảnh preview trong EPS (774px) — xuất SVG từ Illustrator nếu cần nét hơn.

**Kết luận:** _(chọn A hay B — điền sau)_
