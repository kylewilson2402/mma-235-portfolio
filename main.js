// Simple image viewer: click an image to see it large, arrows to move within a project.
const viewer = document.querySelector('.viewer');
const big = viewer.querySelector('img');
let set = [];
let i = 0;
let lastFocus = null;

function show(n) {
  i = (n + set.length) % set.length;
  big.src = set[i].dataset.full;
  big.alt = set[i].alt;
  const many = set.length > 1;
  viewer.querySelector('.viewer__prev').hidden = !many;
  viewer.querySelector('.viewer__next').hidden = !many;
}

function open(img) {
  set = [...img.closest('section').querySelectorAll('[data-full]')];
  lastFocus = img;
  show(set.indexOf(img));
  viewer.hidden = false;
  document.body.style.overflow = 'hidden';
  viewer.querySelector('.viewer__close').focus();
}

function close() {
  viewer.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

document.querySelectorAll('[data-full]').forEach((img) => {
  img.tabIndex = 0;
  img.addEventListener('click', () => open(img));
  img.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') open(img);
  });
});

viewer.querySelector('.viewer__close').addEventListener('click', close);
viewer.querySelector('.viewer__prev').addEventListener('click', () => show(i - 1));
viewer.querySelector('.viewer__next').addEventListener('click', () => show(i + 1));
viewer.addEventListener('click', (e) => { if (e.target === viewer) close(); });

document.addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowRight') show(i + 1);
  if (e.key === 'ArrowLeft') show(i - 1);
});
