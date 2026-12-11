/**
 * Lead forms (`form[data-lead-form]`).
 *
 * If PUBLIC_FORM_ENDPOINT is set (see .env.example) the form is POSTed there with fetch
 * (works with Formspree, Basin, Getform or a custom API that accepts multipart/form-data).
 * Otherwise we open the visitor's mail client with a pre-filled message to the firm inbox,
 * so the forms are never dead.
 */
const ENDPOINT = import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined;
const INBOX = 'info@trustnexsolutions.com';

function setStatus(form: HTMLFormElement, state: 'pending' | 'success' | 'error' | null, message = '') {
  const el = form.querySelector<HTMLElement>('[data-form-status]');
  if (!el) return;
  if (!state) { el.removeAttribute('data-state'); el.textContent = ''; return; }
  el.dataset.state = state;
  el.textContent = message;
}

function toMailto(form: HTMLFormElement, data: FormData) {
  const subject = form.dataset.subject || 'Website enquiry';
  const lines: string[] = [];
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[name]').forEach((field) => {
    if (field.name.startsWith('_')) return;
    const label = field.dataset.label || field.closest('.field')?.querySelector('label')?.textContent?.replace('*', '').trim() || field.name;
    let value: string;
    if (field instanceof HTMLInputElement && field.type === 'checkbox') value = field.checked ? 'Yes' : 'No';
    else value = String(data.get(field.name) ?? '').trim();
    if (value) lines.push(`${label}: ${value}`);
  });
  return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

document.querySelectorAll<HTMLFormElement>('form[data-lead-form]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const data = new FormData(form);
    if ((data.get('_gotcha') as string)?.length) return; // honeypot

    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');

    if (!ENDPOINT) {
      window.location.href = toMailto(form, data);
      setStatus(form, 'success', 'Your email app should now open with your request pre-filled. If it does not, please email ' + INBOX + '.');
      return;
    }

    button?.setAttribute('disabled', '');
    setStatus(form, 'pending', 'Sending your request securely…');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus(form, 'success', 'Thank you — your request has been received. A Trustnex specialist will contact you shortly.');
    } catch {
      setStatus(form, 'error', `We could not send your request. Please try again or email ${INBOX}.`);
    } finally {
      button?.removeAttribute('disabled');
    }
  });
});
