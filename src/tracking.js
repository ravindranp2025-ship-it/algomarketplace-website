// Keep both analytics entry points off until account and privacy approval.
const analyticsEnabled = false;

// Use an existing analytics installation only. Do not send form data or destination URLs.
function event(name, fields) {
  if (!analyticsEnabled) return;
  if (typeof window.gtag === 'function') window.gtag('event', name, fields);
  else window.dataLayer?.push({ event: name, ...fields });
}

export function trackWhatsApp(source) {
  event('whatsapp_click', { source, page_path: location.pathname });
}

export function trackEnquiries() {
  if (!analyticsEnabled) return;
  const host = document.referrer ? new URL(document.referrer).hostname : '';
  const source = new URLSearchParams(location.search).get('utm_source');
  const engine = ['chatgpt.com', 'chat.openai.com', 'gemini.google.com', 'perplexity.ai', 'copilot.microsoft.com']
    .find(domain => host === domain || host.endsWith('.' + domain) || source === domain);
  if (engine) event('ai_referral', { engine, landing_page: location.pathname });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="https://wa.me/"]');
    if (link) trackWhatsApp(link.closest('article')?.querySelector('h2')?.textContent || link.id || 'whatsapp_link');
  });
}
