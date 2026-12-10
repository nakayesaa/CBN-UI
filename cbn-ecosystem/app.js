document.querySelectorAll('[data-toast]').forEach(b=>b.addEventListener('click',()=>{const t=b.closest('.screen').querySelector('.toast');t.textContent=b.dataset.toast;t.hidden=false;clearTimeout(t._timer);t._timer=setTimeout(()=>t.hidden=true,2200)}));const screenRoute = document.documentElement.dataset.screen;
const discoveryPath = '../cbn-editable/discovery.html';
const phoneScreens = document.querySelectorAll('.phone');
for (const button of document.querySelectorAll('[data-target]')) {
  button.addEventListener('click', () => {
    const target = button.dataset.target;
    if (screenRoute) {
      if (screenRoute === 'home' && button.closest('.ecosystem')) openDiscovery();
      else if (target === '0') location.href = discoveryPath;
      else location.href = '?screen=' + (target === '1' ? 'pasargames' : 'dramahits');
      return;
    }
    phoneScreens[Number(target)].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
}

const tourKey = 'cbn-discovery-tour-complete';

function openDiscovery() {
  sessionStorage.setItem(tourKey, 'yes');
  location.href = discoveryPath;
}

if (screenRoute === 'home') {
  const home = phoneScreens[0].querySelector('.screen');
  const discovery = home.querySelector('.ecosystem');
  const title = discovery.querySelector('h2');
  const headingLink = document.createElement('a');
  headingLink.href = discoveryPath;
  headingLink.textContent = title.textContent;
  headingLink.addEventListener('click', event => {
    event.preventDefault();
    openDiscovery();
  });
  title.replaceChildren(headingLink);
  discovery.addEventListener('click', event => {
    if (!event.target.closest('a, button')) openDiscovery();
  });

  const ad = document.querySelector('#cbn-home-ad').content.firstElementChild.cloneNode(true);
  const start = ad.querySelector('.cbn-ad-start');
  const next = ad.querySelector('.cbn-ad-next');
  const underlying = [...home.children];
  home.append(ad);
  const complete = () => sessionStorage.getItem(tourKey) === 'yes';

  function showAd() {
    ad.hidden = false;
    underlying.forEach(element => { element.inert = true; });
    start.classList.toggle('cbn-ring', !complete());
    discovery.classList.remove('cbn-ring');
  }

  next.addEventListener('click', () => {
    ad.hidden = true;
    start.classList.remove('cbn-ring');
    underlying.forEach(element => { element.inert = false; });
    discovery.classList.toggle('cbn-ring', !complete());
    headingLink.focus({ preventScroll: true });
  });
  start.addEventListener('click', () => sessionStorage.setItem(tourKey, 'yes'));
  ad.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    event.preventDefault();
    (document.activeElement === start ? next : start).focus();
  });
  showAd();
  window.addEventListener('pageshow', event => {
    if (event.persisted && complete()) showAd();
  });
}

document.querySelectorAll('.dots button').forEach(b=>b.addEventListener('click',()=>{b.parentElement.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')}));let cat='all';const search=document.querySelector('.search input');function filter(){const q=search.value.toLowerCase();document.querySelectorAll('[data-product]').forEach(p=>p.hidden=(cat!=='all'&&p.dataset.product!==cat)||!p.textContent.toLowerCase().includes(q))}document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.category;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('selected',x===b));filter()}));search.addEventListener('input',filter);