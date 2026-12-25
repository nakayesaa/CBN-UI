// Panduan cara pakai. Isi tiap layar ada di PAGES, dan `next` menyambungkan panduan ke layar berikutnya.
// Langkah yang elemennya tidak tampil dilewati otomatis.
const root = new URL('../', import.meta.url);
const ecosystem = 'cbn-ecosystem/index.html?screen=';
const CONNECT = 'LOOP Connect';
const PLAY = 'LOOP Play';
const WATCH = 'LOOP Watch';

const PAGES = {
  home: {
    name: 'Beranda diCBN',
    next: ['Discover the Ecosystem', 'cbn-editable/discovery.html'],
    steps: [
      { title: 'Selamat datang di VALUELOOP', text: 'Solusi ini menghubungkan hiburan dan gaming ke aplikasi diCBN. LOOP Connect menjadi pintu masuknya, LOOP Watch untuk DramaHits, dan LOOP Play untuk PasarGames.', how: 'Tekan Lanjut untuk mengikuti alurnya dari Beranda sampai pesanan selesai.' },
      { at: '.home-hero', loop: WATCH, title: 'Aktifkan DramaHits VIP', text: 'Benefit VIP dari paket Fiber langsung terlihat di Beranda, jadi pelanggan tahu haknya.', how: 'Ketuk Aktifkan Sekarang untuk membuka halaman benefit.' },
      { at: '.ecosystem', loop: CONNECT, title: 'Semua layanan di satu tempat', text: 'PasarGames dan DramaHits bisa ditemukan dari aplikasi yang sudah dipakai pelanggan CBN.', how: 'Ketuk salah satu kartu untuk melihat pilihan layanan.' },
      { at: ['.offer-heading', '.offer', '.journey-demo'], loop: CONNECT, title: 'Penawaran ikut perilaku', text: 'Isinya mengikuti aktivitas terakhir pelanggan. Kalau ada pesanan bermasalah, promo ditahan dulu.', how: 'Setelah panduan, ketuk kondisi lain dan lihat penawarannya berubah.' }
    ]
  },
  discovery: {
    name: 'Discover the Ecosystem',
    next: ['DramaHits Access', ecosystem + 'dramahits'],
    steps: [
      { at: '.offer.drama', loop: WATCH, title: 'Pilihan hiburan', text: 'Ringkasan benefit DramaHits VIP yang sudah termasuk dalam paket Fiber.', how: 'Ketuk Aktifkan Sekarang untuk mulai aktivasi.' },
      { at: '.offer.games', loop: PLAY, title: 'Pilihan gaming', text: 'Akses ke PasarGames untuk top up game favorit.', how: 'Ketuk Beli Sekarang untuk melihat produknya.' }
    ]
  },
  dramahits: {
    name: 'DramaHits Access',
    next: ['Konfirmasi aktivasi', ecosystem + 'activate'],
    steps: [
      { at: '.drama-verified', loop: CONNECT, title: 'Cek hak VIP', text: 'Status ini menunjukkan bahwa VIP tersedia untuk paket Fiber pelanggan.', how: 'Pastikan ada tanda Terverifikasi.' },
      { at: '.drama-action:not(.secondary)', loop: WATCH, title: 'Mulai aktivasi', text: 'Tombol ini membuka halaman konfirmasi. Setelah VIP aktif, tulisannya berubah menjadi VIP Aktif.', how: 'Ketuk Aktifkan Sekarang.' },
      { at: '.drama-action.secondary', loop: WATCH, title: 'Sudah aktif?', text: 'Pelanggan yang sudah punya VIP tidak perlu mengulang aktivasi.', how: 'Ketuk Buka DramaHits untuk langsung menonton.' }
    ]
  },
  activate: {
    name: 'Konfirmasi aktivasi',
    next: ['Masuk DramaHits', 'DramaHits-two-screen-source/dramahits-ui/index.html?view=login'],
    steps: [
      { at: '#vip-confirm .group', loop: CONNECT, title: 'Periksa akun dan biaya', text: 'Data pelanggan sudah terisi, dan biaya tambahannya Rp0.', how: 'Cek ID pelanggan dan status benefit.' },
      { at: '#vip-confirm .actions', loop: WATCH, title: 'Aktifkan, lalu menonton', text: 'Setelah aktivasi, tombol yang sama berubah menjadi Lanjut menonton.', how: 'Ketuk Aktifkan VIP, lalu Lanjut menonton.' }
    ]
  },
  login: {
    name: 'Masuk DramaHits',
    next: ['Aplikasi DramaHits', 'DramaHits-two-screen-source/dramahits-ui/index.html?view=home'],
    steps: [
      { at: '#login .social.cbn', loop: CONNECT, title: 'Masuk dengan akun CBN', text: 'Pelanggan Fiber memakai akun CBN yang sudah ada, tanpa membuat akun baru.', how: 'Ketuk Masuk dengan CBN.' },
      { at: '#login .benefit', loop: WATCH, title: 'Benefit Fiber saat masuk', text: 'Akses VIP juga ditawarkan di halaman masuk, sesuai paket Fiber pelanggan.', how: 'Ketuk Aktifkan Benefit CBN Fiber.' }
    ]
  },
  drama: {
    name: 'Aplikasi DramaHits',
    next: ['Gaming PasarGames', ecosystem + 'pasargames'],
    steps: [
      { at: '#home .resume', loop: WATCH, title: 'Lanjutkan menonton', text: 'Episode terakhir disimpan di bagian atas, lengkap dengan menit terakhirnya.', how: 'Ketuk tombol putar untuk melanjutkan.' },
      { at: '#home .recommended', loop: WATCH, title: 'Rekomendasi sesuai tontonan', text: 'Judul berikutnya dipilih berdasarkan drama yang sudah ditonton.', how: 'Geser deretan poster, lalu ketuk judul yang menarik.' },
      { at: '#home .collection', loop: WATCH, title: 'Koleksi Drama Indonesia', text: 'Drama lokal dikumpulkan di satu tempat supaya mudah ditemukan.', how: 'Ketuk Jelajahi Koleksi.' },
      { at: '#login .social.cbn', loop: CONNECT, title: 'Masuk dengan akun CBN', text: 'Pelanggan Fiber memakai akun CBN yang sudah ada, tanpa membuat akun baru.', how: 'Ketuk Masuk dengan CBN.' },
      { at: '#login .benefit', loop: WATCH, title: 'Benefit Fiber saat masuk', text: 'Akses VIP juga ditawarkan di halaman masuk, sesuai paket Fiber pelanggan.', how: 'Ketuk Aktifkan Benefit CBN Fiber.' }
    ]
  },
  pasargames: {
    name: 'Gaming PasarGames',
    next: ['Checkout', ecosystem + 'checkout&product=mlbb'],
    steps: [
      { at: '.gaming-content .search', loop: PLAY, title: 'Cari produk', text: 'Daftar produk langsung tersaring saat pelanggan mengetik.', how: 'Ketik nama game atau paket, misalnya Diamond.' },
      { at: '.gaming-content .tabs', loop: PLAY, title: 'Pilih game', text: 'Kategori membantu pelanggan melihat paket untuk satu game saja.', how: 'Geser deretan ini, lalu ketuk nama game.' },
      { at: '.gaming-content .products', loop: PLAY, title: 'Bandingkan paket', text: 'Isi paket dan harga terlihat sebelum masuk ke checkout.', how: 'Ketuk paket yang mau dibeli.' },
      { at: '.community', loop: PLAY, title: 'Komunitas dan reward', text: 'Pintu ke situs PasarGames: turnamen CGC, Beli Lagi, dan Cybro Rewards.', how: 'Ketuk kartu ini untuk membuka situsnya.' }
    ]
  },
  checkout: {
    name: 'Checkout PasarGames',
    next: ['Status pesanan', ecosystem + 'order'],
    steps: [
      { at: '#gaming-checkout .cart-item', loop: PLAY, title: 'Atur jumlah paket', text: 'Total pesanan ikut berubah saat jumlahnya diganti.', how: 'Ketuk tanda + atau − untuk mengatur jumlah.' },
      { at: '#gaming-checkout .account-fields', loop: PLAY, title: 'Cek nama akun', text: 'Nama akun muncul sebelum bayar, jadi top up tidak salah tujuan. ID yang tidak ditemukan tidak bisa lanjut.', how: 'Isi ID minimal 6 angka dan Zone ID, lalu cocokkan namanya.' },
      { at: '#gaming-checkout .methods', loop: PLAY, title: 'Pilih pembayaran', text: 'Tersedia QRIS, dompet digital, dan Virtual Account.', how: 'Pilih QRIS, atau buka grup lain untuk melihat pilihannya.' },
      { at: '#gaming-checkout .checkout-footer', loop: PLAY, title: 'Periksa pesanan', text: 'Ringkasan menampilkan paket, nama akun, dan total. Pembayarannya hanya simulasi.', how: 'Ketuk Periksa pesanan, lalu Bayar sekarang.' }
    ]
  },
  order: {
    name: 'Status pesanan',
    next: ['Situs PasarGames', 'pasargames-laptop/index.html'],
    steps: [
      { at: '#order-card', loop: PLAY, title: 'Lacak pesanan', text: 'Pembayaran dan pengiriman dipisah, jadi pelanggan tahu pesanannya sampai di mana.', how: 'Lihat tahap yang sedang diproses.' },
      { at: '.order-buttons', loop: PLAY, title: 'Bantuan kalau ada kendala', text: 'Nomor pesanan ikut terkirim ke tim bantuan, dan pelanggan diberi tahu supaya tidak membayar dua kali.', how: 'Ketuk Lihat contoh pesanan tertunda, lalu Butuh bantuan.' }
    ]
  },
  laptop: {
    name: 'Situs PasarGames',
    steps: [
      { at: '.laptop .hero', loop: PLAY, title: 'Turnamen komunitas', text: 'Turnamen CGC MLBB tampil paling atas untuk mengajak komunitas gaming ke PasarGames.', how: 'Klik panah atau titik untuk mengganti pilihan banner.' },
      { at: ['.store .search', '.store .categories'], loop: PLAY, title: 'Cari dan saring game', text: 'Pencarian dan kategori mempersempit daftar game.', how: 'Ketik nama game, atau klik Promo Pilihan.' },
      { at: '.store .games', loop: PLAY, title: 'Pilih game', text: 'Game yang tersedia tampil sebagai kartu besar.', how: 'Klik kartu game yang mau di-top up.' },
      { at: '.store .rebuy', loop: PLAY, title: 'Beli lagi', text: 'Pembelian terakhir disimpan, jadi pelanggan tidak perlu mencari paket yang sama.', how: 'Klik Beli Lagi. Akun game terakhir langsung terisi di checkout.' },
      { at: '.store .offers', loop: PLAY, title: 'Bandingkan paket', text: 'Jumlah diamond, harga, dan potongan terlihat berdampingan.', how: 'Klik paket yang paling cocok. Panduan selesai, silakan coba sendiri.' }
    ]
  }
};

const has = selector => document.querySelector(selector);
const page = PAGES[document.documentElement.dataset.screen ||
  (has('.discovery-layout') ? 'discovery' : 'singleLogin' in document.documentElement.dataset ? 'login' : has('#home.screen') ? 'drama' : has('.laptop') ? 'laptop' : '')];

if (page) start(page);

function start({ name, steps: allSteps, next }) {
  const hand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12V5a2 2 0 0 1 4 0v6l5 1.2a2.4 2.4 0 0 1 1.8 2.8l-.7 3.4A4 4 0 0 1 15.200 21.500h-2.700a4 4 0 0 1-3.100-1.500L5 14.700a1.700 1.700 0 0 1 2.500-2.200L9 14"/></svg>';
  const fab = document.createElement('div');
  fab.className = 'guide-fab';
  fab.innerHTML = '<button type="button" class="guide-bubble"><b>Baru pertama buka?</b>Lihat cara pakainya</button>' +
    '<button type="button" class="guide-ball" aria-label="Buka panduan layar ini"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.500 9a3.500 3.500 0 1 1 5.400 3c-1.200.8-1.900 1.400-1.900 2.800M12 18.500v.01"/></svg><span>Panduan</span></button>' +
    '<button type="button" class="guide-hide" aria-label="Kecilkan tombol panduan">×</button>';

  const guide = document.createElement('div');
  guide.className = 'guide';
  guide.hidden = true;
  guide.innerHTML = '<div class="guide-spot none"></div>' +
    '<section class="guide-card" role="dialog" aria-modal="true" aria-labelledby="guide-title" aria-describedby="guide-text">' +
    '<div class="guide-meta"><span class="guide-count"></span><span class="guide-tag"></span></div>' +
    '<h2 id="guide-title"></h2><p class="guide-text" id="guide-text"></p>' +
    '<div class="guide-how">' + hand + '<span></span></div><div class="guide-dots" aria-hidden="true"></div>' +
    '<div class="guide-actions"><button type="button" class="guide-skip">Tutup</button><button type="button" class="guide-back">Kembali</button><button type="button" class="guide-next"></button></div></section>';
  document.body.append(fab, guide);

  const part = selector => guide.querySelector('.guide-' + selector);
  const spot = part('spot');
  const card = part('card');
  let steps = [];
  let current = 0;
  let inerted = [];

  function targets(step) {
    return [step.at].flat().map(selector => [...document.querySelectorAll(selector)]
      .find(element => element.getClientRects().length)).filter(Boolean);
  }

  function box(step) {
    const rects = targets(step).map(element => element.getBoundingClientRect());
    if (!rects.length) return null;
    const left = Math.min(...rects.map(rect => rect.left));
    const top = Math.min(...rects.map(rect => rect.top));
    return {
      left, top,
      width: Math.max(...rects.map(rect => rect.right)) - left,
      height: Math.max(...rects.map(rect => rect.bottom)) - top
    };
  }

  function position() {
    const area = steps[current].at && box(steps[current]);
    const height = card.offsetHeight;
    const width = card.offsetWidth;
    spot.classList.toggle('none', !area);
    if (!area) {
      spot.removeAttribute('style');
      card.style.left = (innerWidth - width) / 2 + 'px';
      card.style.top = Math.max(8, (innerHeight - height) / 2) + 'px';
      return;
    }
    const pad = 6;
    const left = Math.max(5, area.left - pad);
    const right = Math.min(document.documentElement.clientWidth - 5, area.left + area.width + pad);
    Object.assign(spot.style, {
      left: left + 'px', top: area.top - pad + 'px',
      width: right - left + 'px', height: area.height + pad * 2 + 'px'
    });
    const below = area.top + area.height + pad + 14;
    const above = area.top - pad - 14 - height;
    const top = below + height <= innerHeight - 8 ? below : above >= 8 ? above :
      area.top > innerHeight - below ? 8 : innerHeight - height - 10;
    const middle = area.left + area.width / 2 - width / 2;
    card.style.top = Math.max(8, top) + 'px';
    card.style.left = Math.min(Math.max(14, middle), Math.max(14, innerWidth - width - 14)) + 'px';
  }

  function show(index) {
    current = index;
    const step = steps[index];
    const last = index === steps.length - 1;
    guide.dataset.loop = step.loop || '';
    part('count').textContent = name + ' · ' + (index + 1) + ' dari ' + steps.length;
    part('tag').textContent = step.loop || 'VALUELOOP';
    guide.querySelector('h2').textContent = step.title;
    part('text').textContent = step.text;
    part('how').lastElementChild.textContent = step.how;
    [...part('dots').children].forEach((dot, dotIndex) => dot.classList.toggle('on', dotIndex === index));
    part('back').hidden = index === 0;
    part('next').textContent = !last ? 'Lanjut' : next ? 'Layar berikutnya ›' : 'Selesai';
    part('next').setAttribute('aria-label', last && next ? 'Lanjut ke ' + next[0] : part('next').textContent);

    const area = step.at && box(step);
    if (area) {
      // Sisakan ruang untuk kartu di bawah bagian yang disorot.
      const free = innerHeight - area.height - card.offsetHeight - 36;
      scrollTo({ top: scrollY + area.top - Math.max(14, free / 2), behavior: 'instant' });
    }
    position();
    part('next').focus({ preventScroll: true });
  }

  function open() {
    steps = allSteps.filter(step => !step.at || targets(step).length);
    if (!steps.length) return;
    part('dots').innerHTML = '<i></i>'.repeat(steps.length);
    inerted = [...document.body.children].filter(element => element !== guide && !element.inert);
    inerted.forEach(element => { element.inert = true; });
    guide.hidden = false;
    guide.classList.remove('moving');
    show(0);
    requestAnimationFrame(() => guide.classList.add('moving'));
  }

  function close() {
    guide.hidden = true;
    inerted.forEach(element => { element.inert = false; });
    shrink();
    fab.querySelector('.guide-ball').focus({ preventScroll: true });
  }

  function forward() {
    if (current < steps.length - 1) {
      show(current + 1);
    } else if (next) {
      const url = new URL(next[1], root);
      url.searchParams.set('panduan', '1');
      location.href = url;
    } else {
      close();
    }
  }

  function shrink() {
    fab.classList.add('small');
    sessionStorage.setItem('cbn-guide-small', 'yes');
    placeFab();
  }

  // Tombol tetap di atas menu bawah. Di layar lebar, tombol berada di samping tampilan ponsel.
  function placeFab() {
    const column = [...document.querySelectorAll('.stage > .phone, .discovery-layout')].filter(element => element.getClientRects().length).pop();
    const bar = [...document.querySelectorAll('.bottom-nav, .checkout-footer, .actions')].filter(element => element.getClientRects().length)
      .map(element => element.getBoundingClientRect().top - 12);
    const edge = column ? column.getBoundingClientRect().right : innerWidth;
    const beside = innerWidth - edge > 280;
    fab.style.right = (beside ? innerWidth - edge - 24 - fab.offsetWidth : Math.max(0, innerWidth - edge) + 16) + 'px';
    fab.style.bottom = (beside ? 28 : Math.max(16, innerHeight - Math.min(innerHeight, ...bar))) + 'px';
  }

  fab.querySelector('.guide-bubble').addEventListener('click', open);
  fab.querySelector('.guide-ball').addEventListener('click', open);
  fab.querySelector('.guide-hide').addEventListener('click', shrink);
  part('skip').addEventListener('click', close);
  part('back').addEventListener('click', () => show(current - 1));
  part('next').addEventListener('click', forward);
  document.addEventListener('keydown', event => {
    if (guide.hidden) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowRight' && current < steps.length - 1) show(current + 1);
    if (event.key === 'ArrowLeft' && current > 0) show(current - 1);
  });
  function refresh() {
    placeFab();
    if (!guide.hidden) position();
  }
  addEventListener('scroll', refresh, { passive: true });
  addEventListener('resize', refresh);
  new ResizeObserver(refresh).observe(document.body);

  if (sessionStorage.getItem('cbn-guide-small')) fab.classList.add('small');
  placeFab();
  // Di ponsel, tombol mengecil sendiri supaya tidak menutupi isi layar.
  setTimeout(() => {
    if (innerWidth < 768) fab.classList.add('small');
    placeFab();
  }, 5000);

  const url = new URL(location.href);
  if (url.searchParams.has('panduan')) {
    url.searchParams.delete('panduan');
    history.replaceState(null, '', url);
    const ready = () => document.fonts.ready.then(open);
    if (document.readyState === 'complete') ready();
    else addEventListener('load', ready, { once: true });
  }
}
