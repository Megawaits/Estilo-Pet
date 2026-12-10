const toggle = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function showMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const cards = document.querySelectorAll('[data-group]');
  filters.addEventListener('click', event => {
    const selected = event.target.closest('[data-filter]');
    if (!selected) return;
    const group = selected.dataset.filter;
    let visible = 0;
    for (const card of cards) {
      card.hidden = group !== 'Todos' && card.dataset.group !== group;
      if (!card.hidden) visible++;
    }
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    document.querySelector('#count').textContent = visible + ' itens exibidos.';
  });
}
