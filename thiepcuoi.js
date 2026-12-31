// ===== SỬA THÔNG TIN Ở ĐÂY =====
const CONFIG = {
    cover: 'https://i.postimg.cc/WpY5wfMt/1798375373562-5200958182338483049-5200958182338483049-56cad4ebd37d42d899e9799052e60fd9.jpg',           // ảnh bìa trong phong bì, ví dụ 'anh/bia.jpg'
    photos: [
        'https://i.postimg.cc/6QSdGDsW/1798375559618-5200958182338483049-5200958182338483049-153bad1c52fd9df369e39120bbdf2fd7.jpg',
        'https://i.postimg.cc/GtPYVt42/1798375580896-5200958182338483049-5200958182338483049-6ed9edabf79945921e1a1b22383780c0.jpg',
        'https://i.postimg.cc/L695VN3N/1798374956549-5200958182338483049-5200958182338483049-8cf60ba258cbfa400db544b0fd9efe97.jpg',
        'https://cdn.phototourl.com/anon/2026-12-30-d7758169-cfce-4a53-9764-0cd556e75d67.jpg',
        'https://cdn.phototourl.com/anon/2026-12-30-6e252bdc-10ee-4231-a762-2b597fde50a4.jpg',
        'https://cdn.phototourl.com/anon/2026-12-30-cd5bca2d-a51d-468d-9478-3a1dfa920f3d.jpg',
        'https://cdn.phototourl.com/anon/2026-12-30-43381dff-4445-4e46-877e-eff585b08cfa.jpg',
        'https://cdn.phototourl.com/anon/2026-12-30-7f1a6d6a-74a1-49cb-a081-99f8283a7256.jpg'
    ],          // ví dụ ['anh/1.jpg','anh/2.jpg']
    music: 'nhac.mp3',           // ví dụ 'nhac.mp3'
    sheetUrl: 'https://script.google.com/macros/s/AKfycbyoRQe_rMhX8EBQpiYw63LPqyOCTDVNMp_K850T-MLL0bzhlkt_LCPLsknwwyygHCCjFw/exec',        // link Web App Google Apps Script
    gifts: [  // thay số mẫu bằng số thật, qr ví dụ 'anh/qr1.png'
        { who: 'Cô dâu Hải Sen', account: '0865064883', qr: 'qr.png' },
        { who: 'Chú rể Tiến Dũng', account: '', qr: '' }
    ]
};
// ===============================
const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const guest = (params.get('name') || '').trim();
if (guest) {
    document.querySelectorAll('.guest').forEach((e) => { e.textContent = guest; });
    $('#rsvp').elements.name.value = guest;
}

$('#openBtn').onclick = () => {
    $('#cover').classList.add('open');
    document.body.classList.add('on');
    setTimeout(() => { $('#cover').hidden = true; }, 1200);
    if (CONFIG.music) $('#audio').play().catch(() => { });
};
if (CONFIG.music) {
    $('#audio').src = CONFIG.music; $('#music').hidden = false;
    $('#audio').onplay = () => { $('#music').textContent = 'Tắt nhạc'; };
    $('#audio').onpause = () => { $('#music').textContent = 'Bật nhạc'; };
    $('#music').onclick = () => { const a = $('#audio'); if (a.paused) a.play(); else a.pause(); };
}

function tick() {
    const ms = new Date('2027-01-14T17:00:00+07:00') - Date.now();
    $('#count').innerHTML = ms > 0
        ? [[ms / 864e5, 'ngày'], [(ms / 36e5) % 24, 'giờ'], [(ms / 6e4) % 60, 'phút'], [(ms / 1e3) % 60, 'giây']]
            .map(([v, l]) => `<span><b>${Math.floor(v)}</b>${l}</span>`).join('')
        : 'Cảm ơn bạn đã chung vui cùng chúng tôi';
}
tick(); setInterval(tick, 1000);

let current = 0;
const show = (i) => { current = (i + CONFIG.photos.length) % CONFIG.photos.length; $('#zoom img').src = CONFIG.photos[current]; };
CONFIG.photos.forEach((src, i) => {
    const img = new Image(); img.src = src; img.alt = 'Ảnh cưới';
    img.onclick = () => { show(i); $('#zoom').showModal(); };
    $('#album').appendChild(img);
});
if (CONFIG.cover) $('#pic').style.backgroundImage = `url("${CONFIG.cover}")`;
if (!CONFIG.photos.length) [1, 2, 3].forEach((n) => $('#album').appendChild(Object.assign(document.createElement('div'), { textContent: 'Ảnh cưới ' + n })));
const al = $('#album');
setInterval(() => {
    const step = al.firstElementChild.offsetWidth + 12;
    al.scrollTo({ left: al.scrollLeft + al.clientWidth >= al.scrollWidth - 5 ? 0 : al.scrollLeft + step, behavior: 'smooth' });
}, 3500);
['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN', '', '', '', '',...Array.from({ length: 31 }, (_, i) => i + 1)].forEach((v) =>
    $('#cal').appendChild(Object.assign(document.createElement('i'), { textContent: v, className: v === 14 ? 'd' : '' })));
$('#lixi').onclick = () => { $('#lixi').hidden = true; $('#gifts').hidden = false; };
for (let i = 0; i < 9; i++) {
    const x = document.createElement('span'); x.className = 'petal';
    x.style.cssText = `left:${Math.random() * 100}%;animation-duration:${8 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
    document.body.appendChild(x);
}
$('#prev').onclick = () => show(current - 1);
$('#next').onclick = () => show(current + 1);
$('#close').onclick = () => $('#zoom').close();

CONFIG.gifts.filter((g) => g.account).forEach((g) => {
    const box = document.createElement('div');
    box.append(Object.assign(document.createElement('p'), { textContent: g.who }),
        Object.assign(document.createElement('p'), { textContent: g.account, className: 'serif' }));
    if (g.qr) box.append(Object.assign(document.createElement('img'), { src: g.qr, className: 'qr', alt: 'Mã VietQR' }));
    const btn = Object.assign(document.createElement('button'), { textContent: 'Sao chép số' });
    btn.onclick = async () => {
        try { await navigator.clipboard.writeText(g.account); btn.textContent = 'Đã sao chép'; }
        catch (e) { prompt('Sao chép số tài khoản:', g.account); }
    };
    box.append(btn); $('#gifts').appendChild(box);
});

async function loadWishes() {
    if (!CONFIG.sheetUrl) return;
    try {
        const list = await (await fetch(CONFIG.sheetUrl)).json();
        $('#wishes').replaceChildren(...list.map((w) => {
            const d = document.createElement('div'); d.className = 'wish';
            const b = document.createElement('b'); b.textContent = w.name;
            d.append(b, document.createElement('br'), w.msg);
            return d;
        }));
    } catch (e) { }
}
loadWishes();

const f = $('#rsvp').elements;
f.status.onchange = () => { f.guests.hidden = f.guests.disabled = f.status.value !== 'Tham dự'; };

$('#rsvp').onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target, out = $('#status'), btn = form.querySelector('button');
    if (!CONFIG.sheetUrl) { out.textContent = 'Chưa gửi được vì thiệp chưa nối với Google Sheets.'; return; }
    btn.disabled = true; out.textContent = 'Đang gửi…';
    try {
        const res = await fetch(CONFIG.sheetUrl, { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
        if (!(await res.json()).ok) throw new Error();
        out.textContent = 'Đã gửi xác nhận. Cảm ơn bạn!';
        form.elements.msg.value = ''; loadWishes();
    } catch (err) { out.textContent = 'Gửi chưa được, bạn kiểm tra mạng rồi thử lại.'; }
    btn.disabled = false;
};

// hoa góc khung (tự vẽ)
const rose = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r / 2} ${y}a${r / 2} ${r / 2} 0 1 1 ${r / 2} ${r / 2}" fill="none" stroke="#f3d9c8" stroke-width="1.5"/>`;
const leaf = (x, y, a) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="7" fill="#8a8f5c" transform="rotate(${a} ${x} ${y})"/>`;
const bunch = `<svg viewBox="0 0 100 100">${leaf(30, 25, 20)}${leaf(75, 72, 70)}${leaf(35, 55, -35)}${rose(62, 36, 22, '#8e2f3c')}${rose(40, 34, 12, '#e6c3b4')}${rose(72, 62, 13, '#b5606a')}</svg>`;
document.querySelectorAll('.panel').forEach((el) => ['a', 'b'].forEach((k) =>
    el.insertAdjacentHTML('beforeend', `<div class="flower ${k}" aria-hidden="true">${bunch}</div>`)));

// tự cuộn: tự dừng khi khách chạm vào trang
let timer = null;
const stop = () => { clearInterval(timer); timer = null; $('#auto').textContent = 'Tự cuộn'; };
const start = () => {
    stop(); $('#auto').textContent = 'Dừng cuộn';
    timer = setInterval(() => {
        window.scrollBy({ top: 1, behavior: 'instant' });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) stop();
    }, 25);
};
$('#auto').onclick = () => (timer ? stop() : start());
['wheel', 'touchstart', 'mousedown', 'keydown'].forEach((ev) => addEventListener(ev, (e) => { if (e.target !== $('#auto')) stop(); }, { passive: true }));
$('#openBtn').addEventListener('click', () => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(start, 5500);
});

// chạm phong bì để đóng rồi mở lại
$('#env').onclick = () => {
    document.body.classList.remove('on');
    setTimeout(() => document.body.classList.add('on'), 600);
};

// hạc vàng (tự vẽ): đôi hạc ở bìa và đầu thiệp, hai cánh bay ngang
const crane = `<svg class="crane" viewBox="0 0 120 80" aria-hidden="true"><path class="w" d="M55 42C48 22 34 8 8 2c8 8 10 11 12 15-4-1-8-1-11 0 9 5 13 8 17 12-4 0-7 0-10 2 14 6 27 11 39 11z"/><path d="M40 45c12-8 28-9 36-4 8 4 11-1 15-11 4-9 11-12 17-9l11 2-12 2c-5 0-8 3-11 11-5 13-13 19-26 18-11 0-20-2-29-9z"/><path d="M45 47 4 62l24-5-18 15 38-20z"/></svg>`;
['#cover .card', 'header'].forEach((q) => $(q).insertAdjacentHTML('afterbegin', `<div class="pair">${crane}${crane}</div>`));
[[14, 0], [62, 11]].forEach(([top, delay]) => {
    const d = document.createElement('div'); d.className = 'fly'; d.innerHTML = crane;
    d.style.top = top + '%'; d.style.animationDelay = delay + 's'; document.body.appendChild(d);
});
$('.hy')?.remove();

// nhạc hộp tự tạo (theo vòng hợp âm Canon của Pachelbel), dùng khi chưa có file MP3
if (!CONFIG.music) {
    const chords = [[294, 370, 440, 587], [220, 277, 330, 440], [247, 294, 370, 494], [185, 220, 277, 370],
    [196, 247, 294, 392], [147, 185, 220, 294], [196, 247, 294, 392], [220, 277, 330, 440]];
    let ctx = null, loop = null, step = 0;
    const note = (f, len, vol) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len);
    };
    const tickNote = () => {
        const c = chords[Math.floor(step / 4) % 8], i = step++ % 4;
        if (i === 0) note(c[0] / 2, 2, 0.06);
        note(c[[0, 2, 3, 1][i]] * 2, 1.4, 0.07);
    };
    const music = (on) => {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = ctx || new AC();
        clearInterval(loop); loop = null;
        if (on) { ctx.resume(); loop = setInterval(tickNote, 420); }
        $('#music').textContent = on ? 'Tắt nhạc' : 'Bật nhạc';
    };
    $('#music').hidden = false;
    $('#music').onclick = () => music(!loop);
    $('#openBtn').addEventListener('click', () => music(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden && loop) music(false); });
}

if (params.has('admin')) {
    $('#admin').hidden = false; $('#cover').hidden = true;
    $('#gen').onclick = () => {
        const base = location.href.split(/[?#]/)[0];
        $('#links').value = $('#names').value.split('\n').map((n) => n.trim()).filter(Boolean)
            .map((n) => `Trân trọng kính mời ${n} dự tiệc cưới Hải Sen & Tiến Dũng:\n${base}?name=${encodeURIComponent(n)}`).join('\n\n');
    };
}