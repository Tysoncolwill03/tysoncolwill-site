const DEFAULT_SUCCESS = 'Thank you! Your quote request has been submitted. I will be in touch soon.';

// Homepage quote form and the renewal reminder page share this submit path.
function bindLeadForm(form) {
  if (!form) return;
  const submitButton = form.querySelector('button[type="submit"]');
  const formStatus = form.querySelector('[role="status"]');
  const submitLabel = submitButton.textContent;
  const successMessage = form.dataset.success || DEFAULT_SUCCESS;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;
    const data = new FormData(form);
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
      const response = await fetch(form.action, {
        method: 'POST', headers: { Accept: 'application/json' },
        body: data, signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission not confirmed');
      form.reset();
      formStatus.textContent = successMessage;
    } catch (error) {
      formStatus.textContent = 'We could not confirm your submission. Your details are still here. Please try again or call 705-715-6109.';
    } finally {
      clearTimeout(timeout);
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
    }
  });
}

const typeSelect = document.getElementById('insurance-type');
const quoteForm = document.getElementById('quote-form');
if (typeSelect) {
  const presetType = new URLSearchParams(location.search).get('type');
  if (presetType && [...typeSelect.options].some(option => option.value === presetType)) {
    typeSelect.value = presetType;
  }
  document.querySelectorAll('[data-type]').forEach(link => {
    link.addEventListener('click', () => {
      typeSelect.value = link.dataset.type;
    });
  });
}

const privacyLink = document.querySelector('a[href="#information-privacy"]');
if (privacyLink) {
  privacyLink.addEventListener('click', () => {
    const privacy = document.getElementById('information-privacy');
    if (privacy) privacy.open = true;
  });
}

bindLeadForm(quoteForm);
bindLeadForm(document.getElementById('renewal-reminder-form'));
