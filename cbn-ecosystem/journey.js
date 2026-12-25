import { checkoutUrl, read, sampleOrder } from './catalog.js';

// LOOP Connect: satu tempat penawaran, isinya mengikuti sinyal terakhir pelanggan.
// Urutan prioritas: pesanan bermasalah, checkout yang belum selesai, lalu pembelian ulang.
export function initializeJourney(screen) {
  const offer = screen.querySelector('.panel.offer');
  const heading = screen.querySelector('.offer-heading h2');
  const order = read('cbn-order');
  const draft = read('cbn-checkout');
  const bought = order || sampleOrder;
  const started = draft || { product: 'mlbb', pack: '', name: 'Weekly Diamond Pass (MLBB)' };
  const signals = {
    new: {
      label: 'Baru', heading: 'Penawaran Khusus untuk Anda', title: 'Weekly Diamond Pass',
      text: 'Bonus diamond harian selama 7 hari untuk Mobile Legends.', action: 'Beli Sekarang', href: '?screen=pasargames&game=mlbb',
      reason: 'Belum ada riwayat, jadi yang tampil adalah paket terpopuler.'
    },
    draft: {
      label: 'Checkout belum selesai', heading: 'Lanjutkan pesananmu', title: started.name,
      text: 'Pilihanmu masih tersimpan. Tinggal cek akun dan bayar.', action: 'Lanjutkan', href: checkoutUrl(started),
      reason: 'Checkout terakhir belum dibayar.'
    },
    repeat: {
      label: 'Sudah pernah beli', heading: 'Beli lagi lebih cepat', title: bought.name,
      text: 'Akun game sebelumnya sudah terisi. Kamu tinggal mengeceknya.', action: 'Beli Lagi', href: checkoutUrl(bought, true),
      reason: 'Pesanan terakhir sudah selesai.'
    },
    held: {
      label: 'Pesanan tertunda', heading: 'Pesananmu sedang dicek', title: bought.name,
      text: 'Pembayaran sudah diterima. Kamu tidak perlu membayar lagi.', action: 'Lihat Status', href: '?screen=order&contoh=tertunda',
      reason: 'Promo ditahan dulu sampai pesanan ini beres.'
    }
  };

  const demo = document.createElement('div');
  demo.className = 'journey-demo';
  demo.innerHTML = '<p class="journey-reason" role="status"><b>Kenapa ini muncul?</b> <span></span></p>' +
    '<p class="journey-label" id="journey-label">Coba kondisi pelanggan lain</p><div class="journey-options" role="group" aria-labelledby="journey-label"></div>';
  offer.after(demo);
  const options = demo.querySelector('.journey-options');

  function show(key) {
    const signal = signals[key];
    heading.textContent = signal.heading;
    offer.href = signal.href;
    offer.dataset.signal = key;
    offer.querySelector('h3').textContent = signal.title;
    offer.querySelector('p').textContent = signal.text;
    offer.querySelector('.buy').firstChild.data = signal.action + ' ';
    demo.querySelector('span').textContent = signal.reason;
    for (const option of options.children) option.setAttribute('aria-pressed', String(option.dataset.signal === key));
  }
  for (const [key, signal] of Object.entries(signals)) {
    const option = document.createElement('button');
    option.type = 'button';
    option.dataset.signal = key;
    option.textContent = signal.label;
    option.addEventListener('click', () => show(key));
    options.append(option);
  }
  const pending = order && order.status !== 'delivered';
  show(order?.status === 'held' ? 'held' : draft ? 'draft' : order && !pending ? 'repeat' : 'new');
}
