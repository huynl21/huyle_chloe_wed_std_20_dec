/* ── Vẽ thiệp chính (bản trắng) ra ảnh PNG / PDF — dùng chung cho index & tao-thiep ── */
window.Invite = (() => {
  const W = 1200, H = 1800, INK = '#2A2928', MUTE = '#7D7A72', SOFT = '#55534E';
  const SERIF = '"EB Garamond", Georgia, serif', NAMES = '"Monsieur La Doulaise", cursive', SCRIPT = '"Pinyon Script", cursive', THIN = '"Cormorant Garamond", Georgia, serif',
        HAN = '"Noto Serif SC","Songti SC","SimSun",serif';

  const ready = () => Promise.all([
    document.fonts.load(`500 30px ${SERIF}`, 'CÙNG GIA ĐÌNH TRÂN TRỌNG'),
    document.fonts.load(`600 30px ${SERIF}`, 'HẢI ĐĂNG'),
    document.fonts.load(`italic 400 30px ${SERIF}`, 'Together Sunday'),
    document.fonts.load(`120px ${NAMES}`, 'Huy Le Thuy Hang &'),
    document.fonts.load(`300 30px ${THIN}`, 'CHLOÉ'),
    document.fonts.load(`70px ${SCRIPT}`, 'Anh Chị Ơi Hằng Đức'),
  ]).catch(() => {});

  // chữ căn giữa tại x, có giãn chữ (track) và tự thu nhỏ cho vừa
  function t(c, s, y, o = {}) {
    const { size = 22, weight = 500, italic = false, family = SERIF, color = INK, track = 0, x = W / 2, maxW = W - 360 } = o;
    s = s.normalize('NFC'); const chars = Array.from(s); let sz = size, tr;
    const set = () => { c.font = `${italic ? 'italic ' : ''}${weight} ${sz}px ${family}`; tr = track * sz / size; };
    const width = () => tr ? chars.reduce((a, ch) => a + c.measureText(ch).width, 0) + tr * (chars.length - 1) : c.measureText(s).width;
    set(); while (width() > maxW && sz > 8) { sz--; set(); }
    c.fillStyle = color; c.textBaseline = 'alphabetic';
    if (!tr) { c.textAlign = 'center'; c.fillText(s, x, y); return; }
    c.textAlign = 'left'; let cx = x - width() / 2;
    for (const ch of chars) { c.fillText(ch, cx, y); cx += c.measureText(ch).width + tr; }
  }

  async function draw(canvas, { guest = '', scale = 1 } = {}) {
    await ready();
    canvas.width = W * scale; canvas.height = H * scale;
    const c = canvas.getContext('2d'); c.setTransform(scale, 0, 0, scale, 0, 0);
    c.fillStyle = '#FFFFFD'; c.fillRect(0, 0, W, H);
    const frame = (i, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.strokeRect(i, i, W - 2 * i, H - 2 * i); };
    frame(52, 'rgba(0,0,0,.10)', 1.6); frame(54.5, 'rgba(0,0,0,.03)', 1.2); frame(66, 'rgba(0,0,0,.045)', 1);

    c.font = `68px ${HAN}`; c.textAlign = 'center';
    c.fillStyle = 'rgba(0,0,0,.10)'; c.fillText('囍', W / 2 - 1.5, 258.5);
    c.fillStyle = '#F3F2EE'; c.fillText('囍', W / 2, 260);

    t(c, 'CÙNG GIA ĐÌNH HAI BÊN', 382, { track: 6 });
    t(c, 'Together with their families', 424, { size: 30, italic: true, weight: 400, color: MUTE });

    t(c, 'Huy Le', 556, { size: 112, family: NAMES, weight: 400 });
    t(c, '&', 648, { size: 54, family: NAMES, weight: 400, color: MUTE });
    t(c, 'Thuy Hang', 772, { size: 112, family: NAMES, weight: 400 });
    // tên tây căn phải theo mép chữ "Thuy Hang", nép sát bên dưới
    c.font = `400 112px ${NAMES}`; const right = W / 2 + c.measureText('Thuy Hang').width / 2;
    c.font = `300 30px ${THIN}`; const alias = 'CHLOÉ', aw = Array.from(alias).reduce((a, ch) => a + c.measureText(ch).width, 0) + 10 * (alias.length - 1);
    t(c, alias, 846, { size: 30, family: THIN, weight: 300, track: 10, color: SOFT, x: right - aw / 2 });

    t(c, 'TRÂN TRỌNG KÍNH MỜI', 956, { track: 6 });
    if (guest.trim()) t(c, guest.trim(), 1046, { size: 78, family: SCRIPT, weight: 400, maxW: 760 });
    else { c.fillStyle = 'rgba(0,0,0,.3)'; for (let x = 420; x < 780; x += 9) c.fillRect(x, 1040, 3, 2); }
    t(c, 'TỚI DỰ TIỆC MỪNG LỄ THÀNH HÔN', 1124, { track: 6 });
    t(c, 'request the pleasure of your company at their wedding celebration', 1166, { size: 30, italic: true, weight: 400, color: MUTE });

    t(c, 'CHỦ NHẬT · 11 GIỜ 00', 1300, { track: 6 });
    t(c, '20 · 12 · 2026', 1362, { size: 42, track: 12 });
    t(c, 'Sunday, the twentieth of December', 1410, { size: 29, italic: true, weight: 400, color: MUTE });

    t(c, 'TRUNG TÂM TIỆC CƯỚI HẢI ĐĂNG PLAZA', 1538, { size: 24, weight: 600, track: 5 });
    t(c, 'CUNG SAPPHIRE · TOÀ NHÀ DIAMOND · HẢI PHÒNG', 1580, { size: 19, track: 4, color: SOFT });
    return canvas;
  }

  const slug = s => (s || 'khach').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'khach';
  const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

  // tải thẳng file PNG; opts.blobOnly → chỉ trả blob (để trang tự hiển thị ảnh trong trình duyệt của Zalo/Messenger)
  async function savePNG(opts = {}) {
    const cv = await draw(document.createElement('canvas'), { ...opts, scale: 1.5 });
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    if (!opts.blobOnly) download(blob, `thiep-cuoi-huy-hang-${slug(opts.guest)}.png`);
    return blob;
  }

  let jsPDFp;
  const loadPDF = () => jsPDFp ||= new Promise((ok, err) => { const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload = () => ok(window.jspdf.jsPDF); s.onerror = err; document.head.appendChild(s); });

  // list: [{guest}, ...] → mỗi khách 1 trang (4 × 6 inch)
  async function savePDF(list, name) {
    const JsPDF = await loadPDF(), doc = new JsPDF({ unit: 'mm', format: [101.6, 152.4] }), cv = document.createElement('canvas');
    for (let i = 0; i < list.length; i++) {
      await draw(cv, { ...list[i], scale: 1.25 });
      if (i) doc.addPage([101.6, 152.4]);
      doc.addImage(cv.toDataURL('image/jpeg', .93), 'JPEG', 0, 0, 101.6, 152.4);
    }
    download(doc.output('blob'), name || `thiep-cuoi-huy-hang-${list.length > 1 ? list.length + '-khach' : slug(list[0]?.guest)}.pdf`);
  }

  return { W, H, draw, savePNG, savePDF, slug };
})();
