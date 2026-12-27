// GR14: one detail ad; no popup, no refresh.
const CLIENT = 'ca-pub-8570354149283385';
const SLOT = '2478875867';
function activate() {
  if (location.origin !== 'https://papaninteraktif.com') return;
  const trusted = document.querySelector('script[src="/mandai-product-ad.mjs"]');
  if (!trusted?.nonce || document.getElementById('mandai-product-ad')) return;
  const game = document.querySelector('#mandaiSeoRoute > .r5-education') || document.querySelector('#mandaiSeoRoute > .r4-hero');
  const media = document.querySelector('main.container > .ml-detail-panel:last-of-type');
  const creator = document.querySelector('main.creator-detail-layout > article[data-mandai-creator-detail]');
  // Creator detail uses the same production-only nonce and approved product unit.
  if (creator && !matchMedia('(min-width:1100px)').matches) return;
  const anchor = game || media || creator;
  const mediaMain = media?.closest('main.container');
  const sideMedia = Boolean(
    mediaMain && anchor === media &&
    matchMedia('(min-width:1100px)').matches
  );
  if (!anchor || document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')) return;
  const mount = document.createElement('aside');
  mount.id = 'mandai-product-ad';
  mount.className = 'mandai-product-ad';
  if (creator && anchor === creator) {
    mount.classList.add('creator-detail-ad');
    const label = document.createElement('div');
    label.className = 'creator-detail-ad-label';
    label.textContent = document.documentElement.lang === 'en' ? 'Advertisements' : 'Iklan';
    mount.append(label);
  }
  mount.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Advertisements' : 'Iklan');
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle mandai-production-slot';
  ins.dataset.adClient = CLIENT;
  ins.dataset.adSlot = SLOT;
  ins.dataset.adFormat = 'auto';
  ins.dataset.fullWidthResponsive = 'true';
  ins.setAttribute('data-tag-for-age-treatment', '1');
  mount.append(ins);
  if (sideMedia) {
    mount.classList.add('mandai-media-side-ad');

    const label=document.createElement('div');
    label.className='mandai-media-ad-label';
    label.textContent=document.documentElement.lang==='en'
      ? 'Advertisements' : 'Iklan';

    mount.prepend(label);
    mediaMain.classList.add('mandai-media-ad-layout');
  }

  const cleanup=()=>{
    mount.remove();
    if(sideMedia)
      mediaMain.classList.remove('mandai-media-ad-layout');
  };

  anchor.after(mount);
  if (mount.getBoundingClientRect().width <= 0) { cleanup(); return; }
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.nonce = trusted.nonce;
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
  script.onerror = cleanup;
  document.head.append(script);
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
  catch { cleanup(); }
}
function schedule() {
  if ('requestIdleCallback' in window) window.requestIdleCallback(activate, {timeout:1200});
  else setTimeout(activate,0);
}
if (document.readyState === 'complete') schedule();
else window.addEventListener('load',schedule,{once:true});
