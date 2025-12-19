const CC_KEY = 'mdm_cookie_ok_v1';
      const ccBanner = document.getElementById('cookie-banner');
      const ccAccept = document.getElementById('cc-accept');
      const ccReject = document.getElementById('cc-reject');

      function showCC(){ ccBanner.classList.remove('hidden'); }
      function hideCC(){ ccBanner.classList.add('hidden'); }

      function applyConsent(){
        const v = localStorage.getItem(CC_KEY);
        if (!v) { showCC(); return; }
        hideCC();
        if (v === 'true') {
          // Load analytics here if you use them (e.g., Plausible/GA4)
          // const s = document.createElement('script');
          // s.defer = true; s.src = 'https://plausible.io/js/script.js';
          // s.setAttribute('data-domain', 'yourdomain.tld');
          // document.head.appendChild(s);
        }
      }

      ccAccept?.addEventListener('click', () => { localStorage.setItem(CC_KEY, 'true'); applyConsent(); });
      ccReject?.addEventListener('click', () => { localStorage.setItem(CC_KEY, 'false'); applyConsent(); });

      applyConsent();