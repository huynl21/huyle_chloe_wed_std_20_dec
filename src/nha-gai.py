# Thiệp nhà gái 25.12.2026 = thiệp 20.12 + các thay đổi dưới đây. Mỗi cặp: (chữ cũ, chữ mới)
V = [('Trung tâm tiệc cưới<br>Hải Đăng Plaza', 'Công viên<br>Mương Đan Hoài'),
     ('Cung Sapphire · Toà nhà Diamond<br>Hải Phòng', 'Ô Diên · Hà Nội'),
     ('<h3>Trung tâm tiệc cưới Hải Đăng Plaza</h3>', '<h3>Công viên Mương Đan Hoài</h3>'),
     ('Toà nhà Diamond · Cung Sapphire<br>19 Trần Khánh Dư, P. Ngô Quyền, TP. Hải Phòng', 'Đường Mương Đan Hoài, thôn Trung<br>Ô Diên, Hà Nội'),
     ('Trung tâm tiệc cưới Hải Đăng Plaza<br>19 Trần Khánh Dư, P. Ngô Quyền, TP. Hải Phòng', 'Công viên Mương Đan Hoài<br>Thôn Trung, Ô Diên, Hà Nội'),
     ('Trung tâm tiệc cưới Hải Đăng Plaza, Toà nhà Diamond, Cung Sapphire, 19 Trần Khánh Dư, phường Ngô Quyền, TP. Hải Phòng', 'Công viên Mương Đan Hoài, đường Mương Đan Hoài, thôn Trung, Ô Diên, Hà Nội'),
     ('Trung tâm tiệc cưới Hải Đăng Plaza, 19 Trần Khánh Dư, Hải Phòng', 'Công Viên Mương Đan Hoài, Ô Diên, Hà Nội'),
     ('Hải Đăng Plaza, Hải Phòng', 'Công viên Mương Đan Hoài, Ô Diên, Hà Nội'),
     ('Bản đồ Hải Đăng Plaza', 'Bản đồ Công viên Mương Đan Hoài'), ('— Hải Phòng', '— Hà Nội')]
D = [('vào trưa Chủ nhật, 20.12.', 'vào sáng thứ Sáu, 25.12.'), ('Chủ nhật', 'Thứ Sáu'),
     ('Sunday, the twentieth of December', 'Friday, the twenty-fifth of December'),
     ('11 giờ 00', '10 giờ 00'), ('<div class="v">11:00</div>', '<div class="v">10:00</div>'),
     ('Ngày 20 tháng 12', 'Ngày 25 tháng 12'), (', 20 tháng 12', ', 25 tháng 12'), ('ngày 12 tháng 11', 'ngày 17 tháng 11'),
     ('20 · 12 · 2026', '25 · 12 · 2026'), ('20.12.2026', '25.12.2026'), ('2026-12-20T11:00', '2026-12-25T10:00'),
     ('20261220T040000Z', '20261225T030000Z'), ('20261220T080000Z', '20261225T070000Z'), ('huy-hang-20261220', 'huy-hang-20261225'),
     ('huy-hang-20-12-2026', 'huy-hang-25-12-2026'), ("'rsvp-huy-hang'", "'rsvp-huy-hang-25-12'"),
     ("card: '20.12'", "card: '25.12'"),
     ('huyle_chloe_wed_std_20_dec/', 'huyle_chloe_wed_std_20_dec/25-dec/'), ('og.jpg?v=2', 'og.jpg')]
R = [("'CHỦ NHẬT · 11 GIỜ 00'", "'THỨ SÁU · 10 GIỜ 00'"), ('TRUNG TÂM TIỆC CƯỚI HẢI ĐĂNG PLAZA', 'CÔNG VIÊN MƯƠNG ĐAN HOÀI'),
     ('CUNG SAPPHIRE · TOÀ NHÀ DIAMOND · HẢI PHÒNG', 'Ô DIÊN · HÀ NỘI'), ("600 30px ${SERIF}`, 'HẢI ĐĂNG'", "600 30px ${SERIF}`, 'MƯƠNG ĐAN HOÀI'"),
     ('`thiep-cuoi-huy-hang-', '`thiep-cuoi-huy-hang-25-12-')]

def make(html, page):
    for a, b in V + D + R:
        if page == 'a.html': assert a in html, a
        html = html.replace(a, b)
    return html
