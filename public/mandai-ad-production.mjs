// Production adapter: deliberately locked until separate policy certification.
const RELEASE_AUTHORIZED = false;
const CLIENT = 'ca-pub-8570354149283385';
const SLOTS = new Set(['2621366810','9796198733','3777546131']);
let loader;
const initialized = new WeakSet();
function loadOnce(){
 if(loader)return loader;
 loader=new Promise((resolve,reject)=>{
  if(document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')){reject(new Error('Existing loader'));return;}
  const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  const trustedScript = document.querySelector(
    'script[src="/mandai-ad-production.mjs"]'
   );
   if (!trustedScript?.nonce) {
    reject(new Error('Missing CSP nonce'));
    return;
   }
   s.nonce = trustedScript.nonce;
   s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+CLIENT;
  s.onload=resolve;s.onerror=reject;document.head.append(s);
 });return loader;
}
function authorized(){return RELEASE_AUTHORIZED && location.origin==='https://papaninteraktif.com';}
// Policy integration is intentionally absent. No consent is inferred.
function policyAllowsRequest(){return false;}
async function activate(){
 if(!authorized()||!policyAllowsRequest())return;
 const t=document.querySelector('template#mandai-r10-ad-contract');
 const mount=document.querySelector('[data-mandai-ad-mount]');
 if(!t||!mount||initialized.has(mount))return;
 const c=JSON.parse(t.content.textContent);
 if(c.client!==CLIENT||!SLOTS.has(c.slot)||mount.dataset.slot!==c.slot)return;
 initialized.add(mount);
 mount.hidden=false;mount.dataset.adState='production';
 const observer=new IntersectionObserver(async entries=>{
  if(!entries.some(e=>e.isIntersecting)||mount.clientWidth<=0)return;
  observer.disconnect();
  try{
   await loadOnce();
   if(!authorized()||!policyAllowsRequest())return;
   const ins=document.createElement('ins');ins.className='adsbygoogle mandai-production-slot';
   ins.dataset.adClient=CLIENT;ins.dataset.adSlot=c.slot;ins.dataset.adFormat='auto';ins.dataset.fullWidthResponsive='true';
   ins.setAttribute('data-tag-for-age-treatment','1');
   mount.replaceChildren(ins);(window.adsbygoogle=window.adsbygoogle||[]).push({});
  }catch(e){mount.hidden=true;mount.dataset.adState='failed';}
 });observer.observe(mount);
}
activate().catch(()=>{});


// Google CMP bootstrap, dashboard only.
// Manual ad slots remain locked.
const CMP_BOOTSTRAP_AUTHORIZED = true;

async function bootstrapGoogleCMP() {
 if (!CMP_BOOTSTRAP_AUTHORIZED) return;
 if (location.origin !== 'https://papaninteraktif.com') return;
 if (!['/', '/en/'].includes(location.pathname)) return;

 const script = document.querySelector(
  'script[src="/mandai-ad-production.mjs"]'
 );

 if (!script?.nonce) return;

 try {
  await loadOnce();
  document.documentElement.dataset.mandaiCmpLoader = 'loaded';
 } catch {
  document.documentElement.dataset.mandaiCmpLoader = 'failed';
 }
}

bootstrapGoogleCMP();