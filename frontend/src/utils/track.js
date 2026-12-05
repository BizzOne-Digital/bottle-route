// Pushes GA4-style events to the GTM dataLayer. Safe no-op when GTM is not installed.
export function track(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// Normalises any stored phone value to a tel: href, e.g. "+14165551234".
export function telHref(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

// Displays a 10-digit number as (416) 555-1234.
export function formatPhone(phone) {
  const d = String(phone || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : phone;
}
