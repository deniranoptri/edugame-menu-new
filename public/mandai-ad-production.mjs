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


// MANDAI_DETAIL_AD_INLINE_V1
function mandaiMountDetailAd() {
  if(location.origin!=='https://papaninteraktif.com') return;

  const trusted=document.querySelector(
    'script[src="/mandai-ad-production.mjs"]'
  );

  if(!trusted?.nonce) return;

  const dialog=document.getElementById('detailDialog');
  const hero=dialog?.querySelector('.mandai-detail-hero');

  if(!dialog?.open || !hero) return;
  if(!matchMedia('(min-width:900px)').matches) return;

  if(hero.querySelector('[data-mandai-detail-ad]')) return;
  if(hero.getBoundingClientRect().width<250) return;

  const mount=document.createElement('aside');

  mount.className='mandai-detail-ad-rail';
  mount.dataset.mandaiDetailAd='true';
  mount.dataset.adState='requested';
  mount.setAttribute('aria-label',
    document.documentElement.lang==='en'?'Advertisements':'Iklan');

  const label=document.createElement('div');
  label.className='mandai-detail-ad-label';
  label.textContent=document.documentElement.lang==='en'
    ? 'Advertisements':'Iklan';

  const ins=document.createElement('ins');

  ins.className='adsbygoogle mandai-production-slot';
  ins.dataset.adClient=CLIENT;
  ins.dataset.adSlot='2478875867';
  ins.dataset.adFormat='auto';
  ins.dataset.fullWidthResponsive='true';
  ins.setAttribute('data-tag-for-age-treatment','1');

  mount.append(label,ins);
  hero.appendChild(mount);

  if(typeof MutationObserver==='function'){
    const observer=new MutationObserver(()=>{
      const status=ins.getAttribute('data-ad-status');

      if(status==='filled'||status==='unfilled'){
        mount.dataset.adState=status;
        observer.disconnect();
      }
    });

    observer.observe(ins,{
      attributes:true,
      attributeFilter:['data-ad-status']
    });
  }

  let loader=document.querySelector(
    'script[src*="pagead/js/adsbygoogle.js"]'
  );

  if(!loader){
    loader=document.createElement('script');
    loader.async=true;
    loader.crossOrigin='anonymous';
    loader.nonce=trusted.nonce;
    loader.src=
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+CLIENT;

    loader.onerror=()=>{
      mount.dataset.adState='failed';
    };

    document.head.appendChild(loader);
  }

  try{
    (window.adsbygoogle=window.adsbygoogle||[]).push({});
  }catch{
    mount.dataset.adState='failed';
  }
}

document.addEventListener('mandai:detail-ad-open',()=>{
  requestAnimationFrame(mandaiMountDetailAd);
});
