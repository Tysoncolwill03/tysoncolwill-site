const typeSelect = document.getElementById('insurance-type');
const quoteForm = document.getElementById('quote-form');
const presetType = new URLSearchParams(location.search).get('type');
if (presetType && [...typeSelect.options].some(option => option.value === presetType)) {
  typeSelect.value = presetType;
}
const submitButton = quoteForm.querySelector('button[type="submit"]');
const formStatus = document.getElementById('form-status');

// Service links open the questionnaire with the relevant insurance selected.
document.querySelectorAll('[data-type]').forEach(link => {
  link.addEventListener('click', () => {
    typeSelect.value = link.dataset.type;
  });
});

document.querySelector('a[href="#information-privacy"]').addEventListener('click', () => {
  document.getElementById('information-privacy').open = true;
});

// Submit without navigating away; preserve entered details on failure.
quoteForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitButton.disabled) return;
  const data = new FormData(quoteForm);
  if (data.get('botcheck')) return;
  if (!String(data.get('name') || '').trim() ||
      (!String(data.get('email') || '').trim() && !String(data.get('phone') || '').trim())) {
    formStatus.textContent = 'Please enter your name and either your email address or phone number.';
    return;
  }
  submitButton.disabled = true;
  submitButton.textContent = 'Submitting…';
  formStatus.textContent = 'Sending your request…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(quoteForm.action, {
      method: 'POST', headers: { Accept: 'application/json' },
      body: data, signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
    quoteForm.reset();
    formStatus.textContent = 'Thank you! Your quote request has been submitted. I will be in touch soon.';
  } catch (error) {
    formStatus.textContent = 'We could not confirm your submission. Your details are still here. Please try again or call 705-715-6109.';
  } finally {
    clearTimeout(timeout);
    submitButton.disabled = false;
    submitButton.textContent = 'Submit';
  }
});
