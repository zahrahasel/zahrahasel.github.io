const $ = s => document.querySelector(s);
const menu = $('nav ul'), burger = $('.burger');

// Menu mobile
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));

// Garis bawah navbar mengikuti posisi scroll
const sections = [...document.querySelectorAll('section[id]')];
function spy() {
  if (!sections.length) return;
  const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 5;
  const current = atEnd ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top < 200).at(-1) || sections[0];
  menu.querySelectorAll(':scope > li > a').forEach(a =>
    a.classList.toggle('active', a.hash === '#' + current.id));
}
addEventListener('scroll', spy, { passive: true });
spy();

// Salin email
function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2000);
}
$('[data-copy]')?.addEventListener('click', async e => {
  const email = e.target.dataset.copy;
  try { await navigator.clipboard.writeText(email); toast('Email copied'); }
  catch { toast(email); }
});

// Klik gambar untuk memperbesar
const box = $('#lightbox');
document.querySelectorAll('.zoom').forEach(img => img.onclick = () => {
  box.querySelector('img').src = img.src;
  box.showModal();
});
box.onclick = () => box.close();
