// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
if (navToggle && navMenu){
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// Contact form validation (basic client-side)
const form = document.getElementById('contact-form');
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    const statusEl = form.querySelector('.form-status');

    let valid = true;

    const setError = (field, msg) => {
      const err = field.parentElement.querySelector('.error');
      err.textContent = msg || '';
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };

    if (!name.value.trim()) { valid = false; setError(name, 'Please enter your name.'); } else setError(name, '');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    if (!emailOk) { valid = false; setError(email, 'Enter a valid email.'); } else setError(email, '');
    if (!message.value.trim()) { valid = false; setError(message, 'Please enter a message.'); } else setError(message, '');

    if (!valid){
      statusEl.textContent = 'Please fix the errors above.';
      return;
    }

    statusEl.textContent = 'Thanks! Your message has been received.';
    form.reset();
  });
}
