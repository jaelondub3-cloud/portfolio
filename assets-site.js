/* Jaelon Williams | site.js | December 10, 2026 */
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.hidden = false;
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    navigation.classList.remove('is-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    if (!card.hidden) visible++;
  });
  document.querySelector('#filter-status').textContent = `${visible} projects shown.`;
}));
const pyramidForm = document.querySelector('#pyramid-form');
if (pyramidForm) pyramidForm.addEventListener('submit', event => {
  event.preventDefault();
  const levels = Number(document.querySelector('#levels').value);
  if (!Number.isInteger(levels) || levels < 1 || levels > 20) return;
  document.querySelector('#pyramid-output').textContent = Array.from({length: levels}, (_, i) => Array(i + 1).fill('*').join(' ')).join('\n');
});
