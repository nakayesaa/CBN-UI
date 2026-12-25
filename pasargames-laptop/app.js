const search = document.querySelector('.search');
const query = search.querySelector('input');
const categories = [...document.querySelectorAll('.categories button')];
const games = document.querySelectorAll('[data-game]');
const empty = document.querySelector('.empty');
let category = 'popular';

function filterGames() {
  const term = query.value.trim().toLowerCase();
  let results = 0;
  for (const game of games) {
    const inCategory = category === 'popular' || game.dataset.tags.split(' ').includes(category);
    game.hidden = !inCategory || !game.dataset.game.toLowerCase().includes(term);
    if (!game.hidden) results++;
  }
  empty.hidden = results > 0;
}

search.addEventListener('submit', event => {
  event.preventDefault();
  filterGames();
});
query.addEventListener('input', filterGames);
for (const button of document.querySelectorAll('[data-focus-search]')) {
  button.addEventListener('click', () => query.focus());
}
for (const button of document.querySelectorAll('[data-category]')) {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    for (const option of categories) {
      option.setAttribute('aria-pressed', String(option.dataset.category === category));
    }
    filterGames();
  });
}

const dots = [...document.querySelectorAll('.dots button')];
let selectedDot = 0;
function selectDot(index) {
  selectedDot = (index + dots.length) % dots.length;
  dots.forEach((dot, position) => dot.setAttribute('aria-pressed', String(position === selectedDot)));
}
dots.forEach((dot, index) => dot.addEventListener('click', () => selectDot(index)));
document.querySelector('.prev').addEventListener('click', () => selectDot(selectedDot - 1));
document.querySelector('.next').addEventListener('click', () => selectDot(selectedDot + 1));

const toast = document.querySelector('.toast');
let toastTimer;
for (const button of document.querySelectorAll('[data-demo]')) {
  button.addEventListener('click', () => {
    toast.textContent = button.dataset.demo + ' · Preview';
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
  });
}

// Paket dan Beli Lagi memakai checkout yang sama dengan diCBN.
for (const button of document.querySelectorAll('[data-checkout]')) {
  button.addEventListener('click', () => {
    location.href = '../cbn-ecosystem/index.html?screen=checkout&product=' + button.dataset.checkout;
  });
}
