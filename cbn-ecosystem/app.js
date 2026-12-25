import { initializeScreen } from './screen-interactions.js?v=journey';
import { initializeCheckout } from './checkout.js?v=journey';
import { initializeJourney } from './journey.js';
import { initializeOrder } from './order.js';

const route = document.documentElement.dataset.screen;

if (route) {
  const phone = document.querySelector({
    home: '.phone:first-child',
    pasargames: '.phone:nth-child(2)',
    dramahits: '.phone:nth-child(3)',
    activate: '#vip-confirm',
    checkout: '#gaming-checkout',
    order: '#order-status'
  }[route]);
  const screen = phone.querySelector('.screen');
  const homePath = '?screen=home&preview=home';
  const dramaPath = '?screen=dramahits';
  const discoveryPath = '../cbn-editable/discovery.html';

  function linkTo(button, url) {
    const link = document.createElement('a');
    for (const attr of button.attributes) {
      if (attr.name === 'class' || attr.name === 'aria-label') {
        link.setAttribute(attr.name, attr.value);
      }
    }
    link.href = url;
    link.append(...button.childNodes);
    button.replaceWith(link);
    return link;
  }

  const home = screen.querySelector('.nav-item.selected');
  if (route === 'home') {
    home.setAttribute('aria-current', 'page');
  } else {
    const homeLink = linkTo(home, homePath);
    homeLink.classList.remove('selected');
    const back = screen.querySelector('[data-target="0"]');
    const confirming = route === 'activate';
    const checkout = route === 'checkout' || route === 'order';
    linkTo(back, checkout ? '?screen=pasargames' : confirming ? dramaPath : discoveryPath)
      .setAttribute('aria-label', checkout ? 'Kembali ke Gaming PasarGames' : confirming ? 'Kembali ke DramaHits Access' : 'Kembali ke Discover the Ecosystem');
  }

  if (route === 'home') {
    const discovery = screen.querySelector('.ecosystem');
    const heading = discovery.querySelector('h2');
    const entry = document.createElement('a');
    entry.href = discoveryPath;
    entry.textContent = heading.textContent;
    entry.className = 'discovery-entry';
    heading.replaceChildren(entry);
    for (const card of discovery.querySelectorAll('.eco-card')) linkTo(card, discoveryPath);
    linkTo(screen.querySelector('.hero-cta'), dramaPath);
    for (const button of screen.querySelectorAll('.see-all, .panel.offer')) {
      linkTo(button, '?screen=pasargames');
    }

    initializeJourney(screen);

    const adKey = 'cbn-vip-ad-seen';
    const preview = new URLSearchParams(location.search).get('preview');
    const showAd = preview === 'ad' || (!preview && !sessionStorage.getItem(adKey));
    if (showAd) {
      const ad = document.querySelector('#cbn-home-ad').content.firstElementChild.cloneNode(true);
      const content = [...screen.children];
      content.forEach(element => { element.inert = true; });
      screen.append(ad);

      const start = ad.querySelector('.cbn-ad-start');
      const close = ad.querySelector('.cbn-ad-close');
      const rememberAd = () => sessionStorage.setItem(adKey, 'yes');
      start.addEventListener('click', rememberAd);
      close.addEventListener('click', rememberAd);
      ad.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          close.click();
        } else if (event.key === 'Tab') {
          event.preventDefault();
          const active = document.activeElement;
          const next = active === ad ? (event.shiftKey ? start : close) : (active === start ? close : start);
          next.focus();
        }
      });
      if (!preview) ad.focus({ preventScroll: true });
    }
  }

  const activationKey = 'cbn-drama-vip-activated';
  if (route === 'dramahits') {
    const action = screen.querySelector('.drama-action:not(.secondary)');
    const activation = linkTo(action, '?screen=activate');
    if (sessionStorage.getItem(activationKey)) {
      activation.querySelector('h3').textContent = 'VIP Aktif';
      activation.querySelector('p').textContent = 'Lihat status benefit DramaHits.';
    }
  } else if (route === 'activate') {
    const activate = screen.querySelector('#activate-vip');
    const watch = screen.querySelector('#open-activated-vip');
    function showActivated() {
      screen.querySelector('#activation-status').textContent = 'VIP Aktif';
      activate.hidden = true;
      watch.hidden = false;
    }
    if (sessionStorage.getItem(activationKey)) showActivated();
    activate.addEventListener('click', () => {
      sessionStorage.setItem(activationKey, 'yes');
      showActivated();
      watch.focus({ preventScroll: true });
    });
  }

  if (route === 'pasargames') {
    for (const button of screen.querySelectorAll('[data-product]')) {
      const product = button.dataset.product;
      linkTo(button, '?screen=checkout&product=' + product).dataset.product = product;
    }
  } else if (route === 'checkout') {
    initializeCheckout(screen);
  }

  const sheet = initializeScreen(screen, route);
  if (route === 'order') initializeOrder(screen, sheet);
} else {
  const phones = document.querySelectorAll('.phone');
  for (const button of document.querySelectorAll('[data-target]')) {
    button.addEventListener('click', () => {
      phones[Number(button.dataset.target)].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  }
  for (const screen of document.querySelectorAll('.screen')) {
    initializeScreen(screen, 'gallery');
  }
}
