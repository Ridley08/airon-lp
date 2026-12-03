const menuButton = document.querySelector('.burger');
const navigation = document.querySelector('.nav-links');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'メニューを開く');
}

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
});
navigation.addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(max-width: 880px)').addEventListener('change', closeMenu);

const picker = document.querySelector('.screen-picker');
const compact = window.matchMedia('(max-width: 600px)');
let selectedScreen = 'screen-1';
function showScreen() {
  picker.hidden = !compact.matches;
  for (const button of picker.querySelectorAll('button')) {
    const id = button.getAttribute('aria-controls');
    const selected = id === selectedScreen;
    button.setAttribute('aria-pressed', String(selected));
    document.getElementById(id).hidden = compact.matches && !selected;
  }
}
picker.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) {
    selectedScreen = button.getAttribute('aria-controls');
    showScreen();
  }
});
compact.addEventListener('change', showScreen);
showScreen();

for (const button of document.querySelectorAll('.faq-q')) {
  button.addEventListener('click', () => {
    const open = button.closest('.faq-item').classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
}

const dialog = document.getElementById('plan-detail');
for (const button of document.querySelectorAll('.plan-choice')) {
  button.addEventListener('click', () => {
    const card = button.closest('.price-card');
    dialog.querySelector('h2').textContent = button.dataset.plan + 'プラン';
    dialog.querySelector('.plan-price').textContent = card.querySelector('.price-val').textContent;
    dialog.querySelector('.plan-list').replaceChildren(
      ...Array.from(card.querySelectorAll('.price-feats li'), item => item.cloneNode(true))
    );
    dialog.showModal();
  });
}
dialog.querySelector('a').addEventListener('click', () => dialog.close());
