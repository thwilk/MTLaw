// ─── Current Year in Footer ───────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Tab Navigation ───────────────────────────────────────────────────────────
function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Close mobile nav
  const nav = document.getElementById('main-nav');
  const toggle = document.querySelector('.nav-toggle');
  nav.classList.remove('nav-open');
  toggle.setAttribute('aria-expanded', 'false');

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Handle all [data-page] clicks (nav links, CTA buttons, etc.)
document.addEventListener('click', e => {
  const el = e.target.closest('[data-page]');
  if (!el) return;
  e.preventDefault();
  navigateTo(el.dataset.page);
});

// ─── Hamburger Menu ───────────────────────────────────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const mainNav   = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// ─── Header Shadow on Scroll ──────────────────────────────────────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 20px rgba(0,0,0,0.4)'
    : 'none';
}, { passive: true });
