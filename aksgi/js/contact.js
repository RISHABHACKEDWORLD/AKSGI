// Handle contact form submission via AJAX
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('contact-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const body = await res.json();
      if (res.ok && body.ok) {
        status.textContent = 'Thanks — your message has been received.';
        status.style.color = '#0a7e07';
        form.reset();
      } else {
        status.textContent = 'Sorry — there was a problem submitting the form.';
        status.style.color = '#a70000';
      }
    } catch (err) {
      console.warn('Contact submit failed', err);
      status.textContent = 'Network error — please try again later.';
      status.style.color = '#a70000';
    }
  });
});
