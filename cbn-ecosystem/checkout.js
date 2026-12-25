import { lastAccount, packs, save } from './catalog.js';

const games = {
  mlbb: { name: 'Mobile Legends', label: 'User ID', hint: 'User ID dan Zone ID ada di bawah nama pada profil Mobile Legends.', numeric: true },
  ff: { name: 'Free Fire', label: 'Player ID', hint: 'Salin Player ID dari profil Free Fire.', numeric: true },
  val: { name: 'Valorant', label: 'Riot ID', hint: 'Tulis Riot ID lengkap, termasuk tagline setelah tanda #.', numeric: false }
};
const rupiah = new Intl.NumberFormat('id-ID');

export function initializeCheckout(screen) {
  const query = new URLSearchParams(location.search);
  const product = query.get('product');
  const game = games[product];
  if (!Object.hasOwn(games, product)) {
    location.replace('?screen=pasargames');
    return;
  }
  const source = document.querySelector('[data-product="' + product + '"]');
  const packId = Object.hasOwn(packs[product] || {}, query.get('pack')) ? query.get('pack') : '';
  const pack = packId && packs[product][packId];
  const unitPrice = pack ? pack.price : Number(source.querySelector('.price').textContent.replace(/\D/g, ''));
  const title = source.querySelector('h3').cloneNode(true);
  title.querySelectorAll('br').forEach(space => space.replaceWith(' '));
  const name = pack ? pack.name : title.textContent.trim();
  const get = id => screen.querySelector('#' + id);
  const form = get('checkout-form');
  const player = form.elements.player;
  const zone = form.elements.zone;
  const review = get('checkout-review');
  const edit = get('edit-checkout');
  const close = get('close-checkout-review');
  const scrim = get('review-scrim');
  const background = [...screen.children].filter(node => node !== review && node !== scrim);
  const providers = [...form.querySelectorAll('[data-provider]')];
  const providerCaptions = providers.map(node => node.textContent);
  const submit = form.querySelector('[type="submit"]');
  const minus = form.querySelector('[data-adjust="-1"]');
  const plus = form.querySelector('[data-adjust="1"]');
  const check = get('account-check');
  const pay = get('pay-order');
  let quantity = 1;
  let account = { state: 'idle' };
  let checkTimer;

  const format = number => 'Rp ' + rupiah.format(number);
  get('cart-image').src = source.querySelector('img').src;
  get('cart-name').textContent = name;
  get('cart-game').textContent = game.name;
  get('cart-price').textContent = format(unitPrice);
  get('player-label').textContent = game.label;
  get('player-hint').textContent = game.hint;
  player.inputMode = game.numeric ? 'numeric' : 'text';
  player.pattern = game.numeric ? '[0-9]+' : '[^# ]+[^#]*#[^# ]+';
  player.placeholder = game.numeric ? 'Contoh 12345678' : 'Contoh Player#ID1';
  zone.disabled = product !== 'mlbb';
  get('zone-field').hidden = zone.disabled;

  function updateTotal() {
    get('cart-quantity').textContent = quantity;
    get('checkout-total').textContent = format(unitPrice * quantity);
    minus.disabled = quantity === 1;
    plus.disabled = quantity === 9;
  }
  minus.addEventListener('click', () => { quantity--; updateTotal(); });
  plus.addEventListener('click', () => { quantity++; updateTotal(); });
  updateTotal();

  form.addEventListener('change', event => {
    const payment = event.target;
    if (payment.name !== 'payment') return;
    providers.forEach((node, index) => {
      node.textContent = node.dataset.provider === payment.dataset.group ? payment.value : providerCaptions[index];
    });
  });

  // Simulasi cek akun ke penyedia game. ID yang terlalu pendek dianggap tidak ditemukan.
  function setAccount(state, text, nickname = '') {
    account = { state, nickname };
    check.dataset.state = state;
    check.textContent = text;
  }
  function lookup() {
    const id = player.value.trim();
    if (!game.numeric) {
      const nickname = id.split('#')[0].trim();
      setAccount('found', 'Riot ID atas nama ' + nickname + '. Pastikan sudah benar.', nickname);
    } else if (id.length < 6 || (!zone.disabled && zone.value.length < 3)) {
      setAccount('missing', 'Akun tidak ditemukan. Cek lagi ID di profil game.');
    } else {
      setAccount('found', 'Akun ditemukan: NusaPlayer', 'NusaPlayer');
    }
  }
  function checkAccount() {
    clearTimeout(checkTimer);
    if (!player.value || !player.validity.valid || (!zone.disabled && !zone.validity.valid)) {
      setAccount('idle', zone.disabled ? 'Isi ID untuk melihat nama akun.' : 'Isi User ID dan Zone ID untuk melihat nama akun.');
      return;
    }
    setAccount('checking', 'Mengecek akun...');
    checkTimer = setTimeout(lookup, 700);
  }
  for (const field of [player, zone]) {
    field.addEventListener('input', () => {
      save('cbn-checkout', { product, pack: packId, name });
      checkAccount();
    });
  }
  if (query.has('ulang')) [player.value, zone.value] = lastAccount[product];
  checkAccount();

  function showReview() {
    scrim.hidden = false;
    background.forEach(node => { node.inert = true; });
    review.show();
    get('checkout-review-title').focus({ preventScroll: true });
  }

  function closeReview() {
    review.close();
  }

  review.addEventListener('close', () => {
    scrim.hidden = true;
    background.forEach(node => { node.inert = false; });
    submit.focus({ preventScroll: true });
  });

  review.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeReview();
    if (event.key === 'Tab') {
      event.preventDefault();
      const buttons = [close, pay, edit];
      const step = event.shiftKey ? -1 : 1;
      const index = buttons.indexOf(document.activeElement);
      buttons[(index < 0 ? (step > 0 ? 0 : 2) : index + step + 3) % 3].focus();
    }
  });
  pay.addEventListener('click', () => {
    save('cbn-order', {
      id: 'PG-' + String(Date.now()).slice(-6), product, pack: packId, name, quantity,
      total: format(unitPrice * quantity), account: get('review-player').textContent,
      nickname: account.nickname, method: form.elements.payment.value, status: 'created'
    });
    sessionStorage.removeItem('cbn-checkout');
    location.href = '?screen=order';
  });
  close.addEventListener('click', closeReview);
  edit.addEventListener('click', closeReview);
  scrim.addEventListener('click', closeReview);

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (account.state === 'checking') {
      clearTimeout(checkTimer);
      lookup();
    }
    if (account.state !== 'found') {
      player.focus();
      return;
    }
    get('review-nickname').textContent = account.nickname;
    get('review-product').textContent = name + ' × ' + quantity;
    get('review-player').textContent = player.value.trim() + (zone.disabled ? '' : ' (' + zone.value + ')');
    get('review-method').textContent = form.elements.payment.value;
    get('review-total').textContent = format(unitPrice * quantity);
    showReview();
  });
}
