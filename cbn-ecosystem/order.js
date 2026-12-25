import { checkoutUrl, read, sampleOrder, save } from './catalog.js';

const stages = ['created', 'paid', 'sending', 'delivered'];
const messages = {
  created: ['Menunggu pembayaran', 'Status berubah otomatis setelah pembayaran terkonfirmasi.'],
  paid: ['Pembayaran diterima', 'Pesanan sedang diteruskan ke PasarGames.'],
  sending: ['Sedang dikirim', 'Item sedang masuk ke akun game.'],
  delivered: ['Pesanan selesai', 'Item sudah masuk ke akun game. Cek kotak masuk di dalam game.'],
  held: ['Pengiriman tertunda', 'Pembayaranmu sudah diterima dan pengiriman sedang dicek. Kamu tidak perlu membayar lagi.']
};

export function initializeOrder(screen, sheet) {
  const order = read('cbn-order') || { ...sampleOrder };
  const get = id => screen.querySelector('#order-' + id);
  if (new URLSearchParams(location.search).get('contoh') === 'tertunda') order.status = 'held';
  let timer;
  get('id').textContent = order.id;
  get('product').textContent = order.name + ' × ' + order.quantity;
  get('account').textContent = [order.nickname, order.account].filter(Boolean).join(' · ');
  get('method').textContent = order.method;
  get('total').textContent = order.total;
  get('again').href = checkoutUrl(order, true);

  function render() {
    const held = order.status === 'held';
    const reached = held ? 2 : stages.indexOf(order.status);
    [get('title').textContent, get('message').textContent] = messages[order.status];
    get('card').dataset.status = order.status;
    [...get('steps').children].forEach((step, index) => {
      const state = index < reached || order.status === 'delivered' ? 'done' : index === reached ? (held ? 'held' : 'current') : 'waiting';
      step.dataset.state = state;
      step.querySelector('small').textContent = { done: 'Selesai', current: 'Diproses', held: 'Sedang dicek', waiting: 'Menunggu' }[state];
    });
    get('again').hidden = order.status !== 'delivered';
    get('help').classList.toggle('strong', held);
    get('scenario').textContent = held ? 'Lihat contoh pesanan selesai' : 'Lihat contoh pesanan tertunda';
  }
  function move(status) {
    order.status = status;
    save('cbn-order', order);
    render();
  }
  function advance() {
    const index = stages.indexOf(order.status);
    if (index < 0 || index === stages.length - 1) return;
    timer = setTimeout(() => { move(stages[index + 1]); advance(); }, 1400);
  }

  get('scenario').addEventListener('click', () => {
    clearTimeout(timer);
    move(order.status === 'held' ? 'delivered' : 'held');
  });
  get('help').addEventListener('click', () => {
    sheet('Bantuan pesanan', 'Nomor ' + order.id + ' dan status terakhirnya ikut dikirim, jadi kamu tidak perlu menjelaskan dari awal.', 'Kirim ke tim bantuan', () => {
      sheet('Laporan terkirim', 'Ini simulasi. Tim bantuan PasarGames akan mengecek pembayaran dan pengiriman pesanan ' + order.id + '.');
    });
  });
  render();
  advance();
}
