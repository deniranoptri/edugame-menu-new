// MANDAI R10-D2C — preview-only engine; no external requests.
const client='ca-pub-8570354149283385';
const slots=new Set(['2621366810','9796198733','3777546131']);
const t=document.querySelector('template#mandai-r10-ad-contract');
if(t){try{const c=JSON.parse(t.content.textContent);if(c.client===client&&slots.has(c.slot)&&c.state==='disabled'){
 const mount=document.querySelector('[data-mandai-ad-mount]');
 if(mount){mount.dataset.adState='disabled';mount.hidden=true;
 // Local visual simulation requires explicit opt-in and loopback.
 if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('mandaiAdPreview')==='1'){
 mount.hidden=false;mount.dataset.adState='simulation';
 const label=document.createElement('span');label.textContent=document.documentElement.lang==='en'?'Advertisement preview — no live ads':'Pratinjau iklan — tanpa iklan aktif';mount.append(label);
 }
 }
}}catch(e){console.warn('MANDAI ad contract rejected');}}

// Creator detail visual simulation: no remote requests or real ad markup.
(() => {
  const previewHost = /^(?:deploy-preview-[0-9]+--denigames\.netlify\.app)$/.test(location.hostname)
    || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  if (!previewHost || new URLSearchParams(location.search).get('adpreview') !== '1') return;
  if (!matchMedia('(min-width:1100px)').matches || document.getElementById('mandai-product-ad')) return;
  const anchor = document.querySelector('main.creator-detail-layout > article[data-mandai-creator-detail]');
  if (!anchor) return;
  const en = document.documentElement.lang === 'en';
  const aside = document.createElement('aside');
  aside.id = 'mandai-product-ad';
  aside.className = 'mandai-product-ad creator-detail-ad creator-detail-ad-simulation';
  aside.setAttribute('aria-label', en ? 'Advertisement preview' : 'Pratinjau iklan');
  aside.dataset.adState = 'simulation';
  const label = document.createElement('p');
  label.className = 'creator-detail-ad-label';
  label.textContent = en ? 'Advertisement preview' : 'Pratinjau iklan';
  const placeholder = document.createElement('div');
  placeholder.className = 'creator-detail-ad-placeholder';
  placeholder.textContent = en ? '300 × 250 · No live ads' : '300 × 250 · Tanpa iklan aktif';
  aside.append(label, placeholder);
  anchor.after(aside);
})();
