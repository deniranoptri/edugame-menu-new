import { JSDOM } from 'jsdom';
import { applySEOMetadata, clearEngineSEOMetadata, SEOMetadata } from '../seo.js';

// Setup JSDOM environment
const dom = new JSDOM(`<!DOCTYPE html><html lang="id"><head><title>Initial</title></head><body></body></html>`, {
  url: 'https://papaninteraktif.com/',
});

// Set global DOM variables
(global as any).window = dom.window;
(global as any).document = dom.window.document;

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASS: ${message}`);
}

console.log('==================================================');
console.log('RUNNING SEO ENGINE FOUNDATION UNIT & INTEGRATION TESTS');
console.log('==================================================\n');

// ----------------------------------------------------
// TEST 1: Full Payload Application
// ----------------------------------------------------
console.log('--- TEST 1: Full Payload Application ---');
const payloadA: SEOMetadata = {
  lang: 'id',
  title: 'Judul Utama - Papan Interaktif',
  description: 'Deskripsi game edukasi interaktif untuk siswa SD dan SMP.',
  canonical: 'https://papaninteraktif.com/game/matematika',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/game/matematika' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/game/matematika' },
    { lang: 'x-default', href: 'https://papaninteraktif.com/game/matematika' }
  ],
  openGraph: {
    title: 'Judul OG Game Matematika',
    description: 'Deskripsi OG Game',
    type: 'article',
    url: 'https://papaninteraktif.com/game/matematika',
    image: 'https://papaninteraktif.com/og-math.png',
    siteName: 'Papan Interaktif',
    locale: 'id_ID'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Judul Twitter Game',
    description: 'Deskripsi Twitter Game',
    image: 'https://papaninteraktif.com/twitter-math.png'
  },
  robots: 'index, follow',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: 'Game Matematika'
  }
};

applySEOMetadata(payloadA);

assert(document.documentElement.lang === 'id', 'HTML lang is "id"');
assert(document.title === 'Judul Utama - Papan Interaktif', 'Document title set correctly');

const descMetaA = document.querySelector('meta[name="description"]');
assert(descMetaA?.getAttribute('content') === 'Deskripsi game edukasi interaktif untuk siswa SD dan SMP.', 'Meta description set correctly');
assert(descMetaA?.getAttribute('data-seo-engine') === 'description', 'Meta description tagged with data-seo-engine');

const canonicalA = document.querySelector('link[rel="canonical"]');
assert(canonicalA?.getAttribute('href') === 'https://papaninteraktif.com/game/matematika', 'Canonical link set correctly');

const hreflangsA = document.querySelectorAll('link[rel="alternate"][hreflang]');
assert(hreflangsA.length === 3, 'Exactly 3 hreflang tags created');
assert(document.querySelector('link[hreflang="en"]')?.getAttribute('href') === 'https://papaninteraktif.com/en/game/matematika', 'English hreflang href correct');

const ogTitleA = document.querySelector('meta[property="og:title"]');
assert(ogTitleA?.getAttribute('content') === 'Judul OG Game Matematika', 'OG title set correctly');

const twCardA = document.querySelector('meta[name="twitter:card"]');
assert(twCardA?.getAttribute('content') === 'summary_large_image', 'Twitter card set correctly');

const jsonLdA = document.querySelector('script[type="application/ld+json"][data-seo-engine="jsonld"]');
assert(jsonLdA !== null, 'JSON-LD script injected');
assert(jsonLdA?.textContent?.includes('LearningResource') === true, 'JSON-LD content correct');

console.log('');

// ----------------------------------------------------
// TEST 2: Transition from Payload A -> Payload B (Different Full Payload)
// ----------------------------------------------------
console.log('--- TEST 2: Transition Payload A -> Payload B ---');
const payloadB: SEOMetadata = {
  lang: 'en',
  title: 'Journal Hub - Interactive Board',
  description: 'Teacher journal and educational research articles in English.',
  canonical: 'https://papaninteraktif.com/en/journal',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/jurnal-guru' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/journal' }
  ],
  openGraph: {
    title: 'Journal Hub English',
    description: 'Educational research articles',
    type: 'website',
    url: 'https://papaninteraktif.com/en/journal',
    image: 'https://papaninteraktif.com/og-journal.png',
    siteName: 'Interactive Board',
    locale: 'en_US'
  },
  twitter: {
    card: 'summary',
    title: 'Journal Hub Twitter',
    description: 'Research articles',
    image: 'https://papaninteraktif.com/tw-journal.png'
  },
  robots: { noindex: false, nofollow: false },
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'English Journal'
  }
};

applySEOMetadata(payloadB);

assert(document.documentElement.lang === 'en', 'HTML lang updated to "en"');
assert(document.title === 'Journal Hub - Interactive Board', 'Document title updated');

const canonicalB = document.querySelector('link[rel="canonical"]');
assert(canonicalB?.getAttribute('href') === 'https://papaninteraktif.com/en/journal', 'Canonical updated to /en/journal');

const hreflangsB = document.querySelectorAll('link[rel="alternate"][hreflang]');
assert(hreflangsB.length === 2, 'Hreflang count updated from 3 to 2 (x-default purged)');
assert(document.querySelector('link[hreflang="x-default"]') === null, 'Stale x-default hreflang purged');

const ogLocaleB = document.querySelector('meta[property="og:locale"]');
assert(ogLocaleB?.getAttribute('content') === 'en_US', 'OG locale updated to en_US');

console.log('');

// ----------------------------------------------------
// TEST 3: Minimal Payload Transition (Payload B -> Minimal Payload C)
// ----------------------------------------------------
console.log('--- TEST 3: Minimal Payload Transition (B -> C) ---');
const payloadC: SEOMetadata = {
  lang: 'id',
  title: 'Monolingual Page'
  // hreflangs, openGraph, twitter, jsonLd, canonical, description, robots omitted!
};

applySEOMetadata(payloadC);

assert(document.documentElement.lang === 'id', 'HTML lang reset to default "id"');
assert(document.title === 'Monolingual Page', 'Title updated');

const hreflangsC = document.querySelectorAll('link[rel="alternate"][hreflang]');
assert(hreflangsC.length === 0, 'ALL hreflang tags completely purged when omitted');

const ogTagsC = document.querySelectorAll('meta[data-seo-engine="og"]');
assert(ogTagsC.length === 0, 'ALL engine OpenGraph tags completely purged when omitted');

const twTagsC = document.querySelectorAll('meta[data-seo-engine="twitter"]');
assert(twTagsC.length === 0, 'ALL engine Twitter tags completely purged when omitted');

const jsonLdC = document.querySelectorAll('script[data-seo-engine="jsonld"]');
assert(jsonLdC.length === 0, 'ALL engine JSON-LD scripts completely purged when omitted');

const descMetaC = document.querySelector('meta[data-seo-engine="description"]');
assert(descMetaC === null, 'Engine description meta removed when omitted');

const canonicalC = document.querySelector('link[data-seo-engine="canonical"]');
assert(canonicalC === null, 'Engine canonical link removed when omitted');

console.log('');

// ----------------------------------------------------
// TEST 4: Partial Payload Application with Robots Object
// ----------------------------------------------------
console.log('--- TEST 4: Partial Payload with Robots Object ---');
const payloadD: SEOMetadata = {
  robots: { noindex: true, nofollow: true, noarchive: true }
};

applySEOMetadata(payloadD);

const robotsD = document.querySelector('meta[name="robots"]');
assert(robotsD?.getAttribute('content') === 'noindex, nofollow, noarchive', 'Robots object correctly converted to string "noindex, nofollow, noarchive"');

console.log('');

// ----------------------------------------------------
// TEST 5: Clear Engine Metadata Helper
// ----------------------------------------------------
console.log('--- TEST 5: Clear Engine Metadata Helper ---');
clearEngineSEOMetadata();

const allEngineManaged = document.querySelectorAll('[data-seo-engine]');
assert(allEngineManaged.length === 0, 'All [data-seo-engine] elements purged');
assert(document.documentElement.lang === 'id', 'HTML lang reset to "id"');

console.log('');

// ----------------------------------------------------
// TEST 6: Phase 53.14 Target Route Verification
// ----------------------------------------------------
console.log('--- TEST 6: Phase 53.14 Target Route Verification ---');

// Route 1: Homepage ID (/)
applySEOMetadata({
  lang: 'id',
  title: 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif',
  description: 'Papan Interaktif menyediakan game edukasi dan media pembelajaran interaktif untuk anak, siswa, dan guru. Belajar sambil bermain dengan berbagai pilihan game.',
  canonical: 'https://papaninteraktif.com/',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/' },
    { lang: 'x-default', href: 'https://papaninteraktif.com/' }
  ]
});
assert(document.documentElement.lang === 'id', 'Home ID lang is "id"');
assert(document.title === 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif', 'Home ID title correct');
assert(document.querySelector('meta[name="description"]')?.getAttribute('content') === 'Papan Interaktif menyediakan game edukasi dan media pembelajaran interaktif untuk anak, siswa, dan guru. Belajar sambil bermain dengan berbagai pilihan game.', 'Home ID description correct');
assert(document.querySelector('link[rel="canonical"]')?.getAttribute('href') === 'https://papaninteraktif.com/', 'Home ID canonical correct');
assert(document.querySelectorAll('link[rel="alternate"][hreflang]').length === 3, 'Home ID has 3 hreflang tags');

// Route 2: Homepage EN (/en/)
applySEOMetadata({
  lang: 'en',
  title: 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif',
  description: 'Papan Interaktif menyediakan game edukasi dan media pembelajaran interaktif untuk anak, siswa, dan guru. Belajar sambil bermain dengan berbagai pilihan game.',
  canonical: 'https://papaninteraktif.com/en/',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/' },
    { lang: 'x-default', href: 'https://papaninteraktif.com/' }
  ]
});
assert(document.documentElement.lang === 'en', 'Home EN lang is "en"');
assert(document.querySelector('link[rel="canonical"]')?.getAttribute('href') === 'https://papaninteraktif.com/en/', 'Home EN canonical correct');

// Route 3: Journal Hub ID (/jurnal-guru)
applySEOMetadata({
  lang: 'id',
  title: 'Pusat Pengetahuan Pedagogis IFP | Jurnal Guru Papan Interaktif',
  description: 'Jurnal Guru: Pusat panduan pedagogis dan strategi pembelajaran interaktif menggunakan Interactive Flat Panel (IFP) untuk guru PAUD, SD, dan SMP.',
  canonical: 'https://papaninteraktif.com/jurnal-guru',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/jurnal-guru' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/journal' },
    { lang: 'x-default', href: 'https://papaninteraktif.com/jurnal-guru' }
  ]
});
assert(document.documentElement.lang === 'id', 'Journal Hub ID lang is "id"');
assert(document.title === 'Pusat Pengetahuan Pedagogis IFP | Jurnal Guru Papan Interaktif', 'Journal Hub ID title correct');
assert(document.querySelector('link[rel="canonical"]')?.getAttribute('href') === 'https://papaninteraktif.com/jurnal-guru', 'Journal Hub ID canonical correct');
assert(document.querySelector('link[hreflang="en"]')?.getAttribute('href') === 'https://papaninteraktif.com/en/journal', 'Journal Hub ID hreflang en correct');

// Route 4: Journal Hub EN (/en/journal)
applySEOMetadata({
  lang: 'en',
  title: 'IFP Pedagogical Knowledge Center | Papan Interaktif Journal',
  description: 'Journal: Pedagogical guides and interactive learning strategies using Interactive Flat Panels (IFP) for teachers.',
  canonical: 'https://papaninteraktif.com/en/journal',
  hreflangs: [
    { lang: 'id', href: 'https://papaninteraktif.com/jurnal-guru' },
    { lang: 'en', href: 'https://papaninteraktif.com/en/journal' },
    { lang: 'x-default', href: 'https://papaninteraktif.com/jurnal-guru' }
  ]
});
assert(document.documentElement.lang === 'en', 'Journal Hub EN lang is "en"');
assert(document.title === 'IFP Pedagogical Knowledge Center | Papan Interaktif Journal', 'Journal Hub EN title correct');
assert(document.querySelector('link[rel="canonical"]')?.getAttribute('href') === 'https://papaninteraktif.com/en/journal', 'Journal Hub EN canonical correct');
assert(document.querySelector('link[hreflang="id"]')?.getAttribute('href') === 'https://papaninteraktif.com/jurnal-guru', 'Journal Hub EN hreflang id correct');

console.log('\n==================================================');
console.log('ALL SEO ENGINE TESTS PASSED SUCCESSFULLY! 🎉');
console.log('==================================================');
