// ─── Current Year in Footer ───────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Tab Navigation ───────────────────────────────────────────────────────────
function navigateTo(pageId) {
  const current = document.querySelector('.page.active');
  const target  = document.getElementById('page-' + pageId);
  if (!target || target === current) return;

  const doSwitch = () => {
    if (current) current.classList.remove('active');
    target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === pageId);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Fade out current page, then swap
  if (current) {
    current.style.transition = 'opacity 0.2s ease';
    current.style.opacity = '0';
    setTimeout(() => {
      current.style.transition = '';
      current.style.opacity = '';
      doSwitch();
    }, 200);
  } else {
    doSwitch();
  }

  // Close mobile nav
  const nav = document.getElementById('main-nav');
  const toggle = document.querySelector('.nav-toggle');
  nav.classList.remove('nav-open');
  toggle.setAttribute('aria-expanded', 'false');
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

// ─── Contact Form (Formspree, no redirect) ────────────────────────────────────
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        contactForm.innerHTML = '<p class="form-success">Thank you! Your message has been received. We\'ll be in touch shortly.</p>';
      } else {
        btn.disabled = false;
        btn.textContent = 'Send Message';
        alert('Something went wrong. Please try again or email us directly.');
      }
    } catch {
      btn.disabled = false;
      btn.textContent = 'Send Message';
      alert('Something went wrong. Please try again or email us directly.');
    }
  });
}

// ─── Header Shadow on Scroll ──────────────────────────────────────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 20px rgba(0,0,0,0.4)'
    : 'none';
}, { passive: true });
