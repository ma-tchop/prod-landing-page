document.addEventListener('DOMContentLoaded', () => {
  const CC_KEY = 'mdm_cookie_ok_v1';
  const ccBanner = document.getElementById('cookie-banner');
  const ccAccept = document.getElementById('cc-accept');
  const ccReject = document.getElementById('cc-reject');

  if (!ccBanner) return; // nothing to do

  const showCC = () => ccBanner.classList.remove('hidden');
  const hideCC = () => ccBanner.classList.add('hidden');

  const getConsent = () => {
    try { return localStorage.getItem(CC_KEY); }
    catch { return null; }
  };
  const setConsent = (v) => {
    try { localStorage.setItem(CC_KEY, v); }
    catch { /* ignore quota/blocked */ }
  };

  function applyConsent() {
    const v = getConsent();
    if (!v) { showCC(); return; }
    hideCC();

    if (v === 'true') {
      // Load analytics here if you use them (e.g., Plausible/GA4)
      // const s = document.createElement('script');
      // s.defer = true;
      // s.src = 'https://plausible.io/js/script.js';
      // s.setAttribute('data-domain', 'yourdomain.tld');
      // document.head.appendChild(s);
    } else {
      // Optionally: disable/cleanup analytics here
    }
  }

  ccAccept?.addEventListener('click', () => { setConsent('true'); applyConsent(); });
  ccReject?.addEventListener('click', () => { setConsent('false'); applyConsent(); });

  applyConsent();
});
