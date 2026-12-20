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
