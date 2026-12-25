const homePromos = [
  null,
  ['PasarGames', 'Top up game favorit', 'Cari game dan bandingkan paket yang tersedia.', '?screen=pasargames', 'Buka PasarGames'],
  ['Discover the Ecosystem', 'Hiburan dan gaming', 'Temukan benefit dan penawaran untuk pelanggan CBN.', '../cbn-editable/discovery.html', 'Lihat ekosistem'],
  ['DramaHits', 'Drama pilihan untukmu', 'Cek benefit VIP dan lanjut ke koleksi drama.', '?screen=dramahits', 'Lihat benefit'],
  ['PasarGames', 'Weekly Diamond Pass', 'Lihat paket Mobile Legends dan bonus diamond harian.', '?screen=pasargames&game=mlbb', 'Lihat paket']
];

const gamePromos = [
  null,
  ['PasarGames', 'Weekly Diamond Pass', 'Bonus diamond harian untuk Mobile Legends.', 'mlbb', 'Lihat paket'],
  ['PasarGames', 'Cari voucher game', 'Pilih game atau cari paket yang kamu butuhkan.', 'all', 'Cari voucher']
];

const descriptions = {
  'Keuntungan ekosistem': ['Benefit ekosistem CBN', 'Cek akses DramaHits VIP melalui paket yang memenuhi syarat, atau pilih PasarGames untuk lihat produk gaming.'],
  'Akses multi-device': ['Akses multi-device', 'Gunakan akun DramaHits yang sama pada perangkat yang didukung.']
};

function createSheet(screen) {
  const dialog = document.createElement('dialog');
  dialog.className = 'cbn-sheet';
  dialog.setAttribute('aria-label', 'Detail');
  dialog.innerHTML = '<form method="dialog"><button class="sheet-close" aria-label="Tutup"><span class="cbn-close-symbol" aria-hidden="true"></span></button></form><h2></h2><p></p><div class="sheet-actions"></div>';
  screen.append(dialog);
  return (title, body, label, action) => {
    dialog.setAttribute('aria-label', title);
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('p').textContent = body;
    const actions = dialog.querySelector('.sheet-actions');
    actions.replaceChildren();
    if (label) {
      const link = document.createElement(typeof action === 'string' ? 'a' : 'button');
      link.textContent = label;
      if (typeof action === 'string') {
        link.href = action;
        if (action.includes('dramahits-ui')) {
          link.target = '_blank';
          link.rel = 'noopener';
        }
      } else link.addEventListener('click', action);
      actions.append(link);
    }
    if (!dialog.open) dialog.showModal();
  };
}

function allowMouseDrag(tabs) {
  let drag;
  let moved = false;
  tabs.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button === 0) {
      moved = false;
      drag = { x: event.clientX, scroll: tabs.scrollLeft };
    }
  });
  tabs.addEventListener('pointermove', event => {
    if (!drag) return;
    const distance = event.clientX - drag.x;
    if (!moved && Math.abs(distance) < 5) return;
    moved = true;
    tabs.setPointerCapture(event.pointerId);
    tabs.scrollLeft = drag.scroll - distance * tabs.offsetWidth / tabs.getBoundingClientRect().width;
  });
  for (const event of ['pointerup', 'pointercancel', 'pointerleave']) {
    tabs.addEventListener(event, () => { drag = null; });
  }
  tabs.addEventListener('click', event => {
    if (moved) {
      event.stopPropagation();
      event.preventDefault();
      moved = false;
    }
  }, true);
}

function initializeGaming(screen, sheet) {
  const tabs = screen.querySelector('.tabs');
  if (!tabs) return null;
  const search = screen.querySelector('.search input');
  const products = [...screen.querySelectorAll('[data-product]')];
  const empty = document.createElement('p');
  empty.className = 'gaming-empty';
  empty.setAttribute('role', 'status');
  empty.textContent = 'Tidak ada paket yang cocok.';
  screen.querySelector('.products').append(empty);
  let category = 'all';

  function filter() {
    const query = search.value.trim().toLowerCase();
    for (const product of products) {
      product.hidden = (category !== 'all' && product.dataset.product !== category) ||
        !product.textContent.toLowerCase().includes(query);
    }
    empty.hidden = products.some(product => !product.hidden);
  }

  function select(value) {
    category = value;
    for (const tab of tabs.querySelectorAll('button')) {
      const selected = tab.dataset.category === value;
      tab.classList.toggle('selected', selected);
      tab.setAttribute('aria-pressed', String(selected));
      if (selected) {
        const offset = tab.getBoundingClientRect().left - tabs.getBoundingClientRect().left;
        tabs.scrollLeft += offset * tabs.offsetWidth / tabs.getBoundingClientRect().width;
      }
    }
    filter();
  }

  for (const tab of tabs.querySelectorAll('button')) {
    tab.addEventListener('click', () => select(tab.dataset.category));
  }
  search.addEventListener('input', filter);
  allowMouseDrag(tabs);
  for (const product of products) {
    if (product.matches('a[href]')) continue;
    product.addEventListener('click', () => {
      const heading = product.querySelector('h3').innerText.replace(/\s+/g, ' ');
      const description = product.querySelector('.product-info p').textContent;
      const price = product.querySelector('.price').textContent.trim();
      sheet(heading, description + ' · ' + price, 'Lihat ringkasan top up', () => {
        sheet('Ringkasan top up', heading + ' · ' + price + '. Ini pratinjau paket, tanpa pemesanan atau pembayaran.');
      });
    });
  }
  const initial = new URLSearchParams(location.search).get('game');
  select([...tabs.querySelectorAll('button')].some(tab => tab.dataset.category === initial) ? initial : 'all');
  return { select, search };
}

function initializePromos(screen, gaming) {
  const hero = screen.querySelector('.home-hero, .gaming-hero');
  if (!hero) return;
  const dots = [...hero.nextElementSibling.querySelectorAll('button')];
  const slide = document.createElement('div');
  slide.className = 'cbn-promo-slide';
  slide.hidden = true;
  hero.append(slide);
  slide.innerHTML = '<span></span><h2></h2><p></p><a></a><button type="button"></button>';
  const [brand, title, text, link, action] = slide.children;
  const slides = gaming ? gamePromos : homePromos;
  function show(index) {
    const promo = slides[index];
    slide.hidden = !promo;
    hero.classList.toggle('promo-open', Boolean(promo));
    dots.forEach((dot, position) => {
      dot.classList.toggle('selected', position === index);
      dot.setAttribute('aria-pressed', String(position === index));
    });
    if (!promo) return;

    const target = promo[3];
    [brand.textContent, title.textContent, text.textContent] = promo;
    link.hidden = Boolean(gaming);
    action.hidden = !gaming;
    if (gaming) {
      action.textContent = promo[4];
      action.onclick = () => {
        gaming.select(target);
        if (target === 'all') gaming.search.focus();
      };
    } else {
      link.textContent = promo[4];
      link.href = target;
      link.target = target.includes('dramahits-ui') ? '_blank' : '_self';
      link.rel = 'noopener';
    }
  }
  dots.forEach((dot, index) => dot.addEventListener('click', () => show(index)));
  show(0);
}

export function initializeScreen(screen, route) {
  const sheet = createSheet(screen);
  const gaming = initializeGaming(screen, sheet);
  initializePromos(screen, gaming);
  for (const button of screen.querySelectorAll('[data-toast]:not([data-product])')) {
    const key = button.dataset.toast;
    if (!descriptions[key] && !['Beranda', 'DramaHits VIP aktif (simulasi)', 'Buka DramaHits (simulasi)'].includes(key)) {
      button.disabled = true;
      continue;
    }
    button.addEventListener('click', () => {
      if (key === 'Beranda') {
        if (route !== 'home') location.href = '?screen=home';
        return;
      }
      if (key === 'DramaHits VIP aktif (simulasi)') {
        sheet('Aktifkan DramaHits VIP', 'Gunakan benefit DramaHits dari paket CBN Fiber.', 'Aktifkan', () => {
          button.querySelector('h3').textContent = 'VIP aktif';
          sheet('DramaHits VIP aktif', 'Aktivasi berhasil di simulasi ini.', 'Buka DramaHits', '../DramaHits-two-screen-source/dramahits-ui/index.html?view=home');
        });
        return;
      }
      if (key === 'Buka DramaHits (simulasi)') {
        window.open('../DramaHits-two-screen-source/dramahits-ui/index.html?view=home', '_blank', 'noopener');
        return;
      }
      if (descriptions[key]) sheet(...descriptions[key]);
    });
  }
}
