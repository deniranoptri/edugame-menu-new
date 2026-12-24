'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const origin = 'https://papaninteraktif.com';
const file = path.join(__dirname, '../netlify/edge-functions/mandai-ad-security.ts');
const modulePromise = import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(file)).toString('base64'));
const strip = s => s.replace(/(<script\b[^>]*?)\s+nonce=(?:"[^"]*"|'[^']*')(?=[\s>])/gi,'$1');
const tags = '<script type="module" src="/mandai-analytics.mjs"></script><script type="module" src="/mandai-ad-production.mjs"></script><script src="/untrusted.js"></script><script type="application/ld+json">{}</script>';
const page = (route, marker = '<article class="r7-reading" data-mandai-creator-detail></article>', canonical = route) => '<!doctype html><html><head><link rel="canonical" href="'+origin+canonical+'"></head><body>'+marker+tags+'</body></html>';
async function call(route, body, options = {}) {
  const {default:handler} = await modulePromise;
  const request = new Request((options.origin || origin)+route,{method:options.method || 'GET'});
  let calls = 0;
  const result = await handler(request,{next:async opts => {
    calls++; assert.equal(opts.sendConditionalRequest,false);
    return new Response(body,{status:options.status||200,headers:{'content-type':options.type||'text/html','cache-control':'public, max-age=60','etag':'"old"','x-fixture':'keep'}});
  }});
  return {result,calls,html:result?await result.text():null};
}
function expectNonce({result,html}) {
  const nonce=html.match(/<script nonce="([^"]+)"[^>]*src="\/mandai-ad-production\.mjs"/)?.[1];
  assert.ok(nonce); assert.equal(Buffer.from(nonce,'base64').length,24);
  assert.ok(result.headers.get('content-security-policy').includes("'nonce-"+nonce+"'"));
  assert.ok(result.headers.get('content-security-policy').includes("'strict-dynamic'"));
  assert.equal(result.headers.get('cache-control'),'private, no-store');
  assert.equal(result.headers.get('netlify-cdn-cache-control'),'no-store');
  assert.equal(result.headers.get('x-mandai-edge'),'strict-csp-v1');
  assert.equal(result.headers.get('etag'),null);
  assert.equal(result.headers.get('x-fixture'),'keep');
  assert.ok(html.includes('<script src="/untrusted.js">'));
  assert.ok(html.includes('<script type="application/ld+json">'));
  assert.ok(html.includes('<script nonce="'+nonce+'" type="module" src="/mandai-analytics.mjs">'));
  return nonce;
}
for (const locale of ['', '/en']) for (const category of ['game','learning','tool']) {
  const route=locale+'/'+category+'/sample-resource';
  test('creator detail '+route+' nonce-only byte parity',async()=>{
    const body=page(route), a=await call(route,body), b=await call(route,body);
    assert.notEqual(expectNonce(a),expectNonce(b));
    assert.equal(strip(a.html),body);
    assert.equal(strip(b.html),body);
    assert.ok(!a.html.includes('/mandai-product-ad.mjs'));
  });
  test('ordinary, wrong canonical and nested '+route+' untouched',async()=>{
    for (const [r,b] of [[route,page(route,'<article>plain</article>')],[route,page(route,undefined,'/wrong')],[route+'/nested',page(route+'/nested')]]) {
      const x=await call(r,b);
      assert.equal(x.html,b);assert.equal(x.result.headers.get('content-security-policy'),null);
    }
  });
}
for (const route of ['/game/legacy','/en/game/legacy','/learning/legacy','/en/learning/legacy']) test('legacy product '+route,async()=>{
  const body=page(route,'<meta name="mandai-product-detail" content="'+route+'">');
  const x=await call(route,body);expectNonce(x);
  assert.equal(strip(x.html),body.replace('</head>','<link rel="stylesheet" href="/mandai-ad-production.css">\n</head>').replace('</body>','<script type="module" src="/mandai-product-ad.mjs"></script>\n</body>'));
});
for(const route of ['/','/en/','/jurnal-guru/sample','/en/journal/sample']) test('existing '+route,async()=>{
  const body=page(route,'<article>existing</article>'),x=await call(route,body);expectNonce(x);assert.equal(strip(x.html),body);
});
test('preview origin and non-GET ignored',async()=>{
  const route='/learning/sample';
  assert.equal((await call(route,page(route),{origin:'https://preview.netlify.app'})).calls,0);
  assert.equal((await call(route,page(route),{method:'HEAD'})).calls,0);
});
test('404 and non-HTML unchanged',async()=>{
  const route='/learning/sample',body=page(route);
  for(const options of [{status:404},{type:'application/json'}]) {
    const x=await call(route,body,options);assert.equal(x.html,body);assert.equal(x.result.headers.get('content-security-policy'),null);
  }
});
test('edge scope contains both tool routes and all previous routes',async()=>{
  const {config}=await modulePromise;
  assert.deepEqual(config.path,['/','/en/','/jurnal-guru/*','/en/journal/*','/game/*','/en/game/*','/learning/*','/en/learning/*','/tool/*','/en/tool/*']);
  assert.equal(config.method,'GET');assert.equal(config.onError,'bypass');
});
