// ─── Current Year in Footer ───────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Smooth Scroll for Nav Anchor Links ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const headerHeight = document.querySelector('.site-header').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── Contact Form Submission ───────────────────────────────────────────────────
const form       = document.getElementById('contact-form');
const submitBtn  = document.getElementById('submit-btn');
const btnText    = submitBtn.querySelector('.btn-text');
const btnLoading = submitBtn.querySelector('.btn-loading');
const status     = document.getElementById('form-status');

form.addEventListener('submit', async e => {
  e.preventDefault();

  // Loading state
  btnText.hidden    = true;
  btnLoading.hidden = false;
  submitBtn.disabled = true;
  status.hidden     = true;
  status.className  = 'form-status';

  try {
    const data = new FormData(form);
    const res  = await fetch(form.action, {
      method:  'POST',
      body:    data,
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      status.textContent = 'Thank you! Your message was sent. We\'ll be in touch within one business day.';
      status.classList.add('success');
      form.reset();
    } else {
      const json = await res.json().catch(() => ({}));
      const msg  = json?.errors?.map(err => err.message).join(', ')
                ?? 'Something went wrong. Please try again or email us directly.';
      status.textContent = msg;
      status.classList.add('error');
    }
  } catch {
    status.textContent = 'Network error. Please check your connection and try again.';
    status.classList.add('error');
  }

  // Restore button
  btnText.hidden     = false;
  btnLoading.hidden  = true;
  submitBtn.disabled = false;
  status.hidden      = false;
});

// ─── Header Shadow on Scroll ──────────────────────────────────────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 20px rgba(0,0,0,0.4)'
    : 'none';
}, { passive: true });
