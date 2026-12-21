const CLIENT = 'ca-pub-8570354149283385';
const DASHBOARD_SLOT = '2621366810';
const JOURNAL_SLOT = '3777546131';

async function activate() {
 if (location.origin !== 'https://papaninteraktif.com') return;
 const dashboard = ['/', '/en/'].includes(location.pathname);
  const journal = /^\/(?:jurnal-guru|en\/journal)\/[a-z0-9-]+\/?$/.test(location.pathname);

  if (!dashboard && !journal) return;

  const SLOT = dashboard ? DASHBOARD_SLOT : JOURNAL_SLOT;

 const trusted = document.querySelector(
  'script[src="/mandai-ad-production.mjs"]'
 );

 if (!trusted?.nonce) return;

 const template = document.querySelector(
  '#mandai-r10-ad-contract'
 );

 const mount = document.querySelector(
  '[data-mandai-ad-mount]'
 );

 if (!template || !mount) return;

 const contract = JSON.parse(template.content.textContent);

 if (contract.client !== CLIENT ||
     contract.slot !== SLOT ||
     mount.dataset.slot !== SLOT) return;

 if (mount.dataset.adState === 'production') return;

 if (document.querySelector(
  'script[src*="pagead/js/adsbygoogle.js"]'
 )) return;

 const ins = document.createElement('ins');

 ins.className = 'adsbygoogle mandai-production-slot';
 ins.dataset.adClient = CLIENT;
 ins.dataset.adSlot = SLOT;
 ins.dataset.adFormat = 'auto';
 ins.dataset.fullWidthResponsive = 'true';
 ins.setAttribute('data-tag-for-age-treatment', '1');

 mount.replaceChildren(ins);
 mount.dataset.adState = 'production';
 mount.hidden = false;

 if (journal) {
  ins.style.display = 'block';
  ins.style.width = '100%';

  if (mount.getBoundingClientRect().width <= 0) {
   mount.hidden = true;
   mount.dataset.adState = 'failed';
   return;
  }
 }

 const script = document.createElement('script');

 script.async = true;
 script.crossOrigin = 'anonymous';
 script.nonce = trusted.nonce;
 script.src =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='
  + CLIENT;

 script.onerror = () => {
  mount.hidden = true;
  mount.dataset.adState = 'failed';
 };

 document.head.append(script);

 try {
  (window.adsbygoogle = window.adsbygoogle || []).push({});
 } catch {
  mount.hidden = true;
  mount.dataset.adState = 'failed';
 }
}

// GR11B: yield initial rendering before starting the existing ad lifecycle.
function scheduleActivation() {
  const run = () => activate().catch(console.error);
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    setTimeout(run, 0);
  }
}
if (document.readyState === 'complete') scheduleActivation();
else window.addEventListener('load', scheduleActivation, { once: true });
