import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createRequire } from 'module';

const requireFromWorkspace = createRequire(import.meta.url);
const esbuild = requireFromWorkspace('esbuild');

const SITE_ORIGIN = 'https://papaninteraktif.com';
const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');
const GAMES_JSON_PATH = path.resolve('all_games.json');
const APP_TSX_PATH = path.resolve('App.tsx');
const PROFILES_TS_PATH = path.resolve('data/productProfiles.ts');
const BEFORE_MANIFEST_PATH = '/tmp/mandai_pr03e_p1_backup/PR03E_P1_BEFORE_MANIFEST.json';

const LEGACY_SPACE_IDS = [
  'Aksi Ambulans',
  'Gass Damkar',
  'Jalur Huruf',
  'Petualangan Satu Garis',
];

const OWNER_CONFIRMED_MODES = {
  'gabung-ceria': ['SOLO', 'DUEL', 'SQUAD'],
  'basket-angka-junior': ['SOLO', 'DUEL', 'TRIO', 'SQUAD'],
  'junior-race-academy': ['DUEL (2 Pemain)', 'SQUAD (4 Pemain)'],
  'gebuk-guling-matematika': ['DUEL (2 Pemain)'],
  'tarik-tambang': ['SOLO', 'DUEL (1v1)', 'SQUAD (2v2)'],
  'porogapit-arena': ['SOLO', 'DUEL', 'TRIO'],
  'math-domino-arena': ['SOLO', 'DUEL', 'SQUAD'],
  'jejak-angka': ['SOLO', 'DUEL', 'SQUAD'],
  helirescue: ['SOLO', 'DUEL', 'SQUAD'],
  'color-link-junior': ['SOLO', 'DUEL', 'SQUAD'],
  'water-hero-junior': ['SOLO', 'DUEL', 'TRIO', 'SQUAD', 'Gotong Royong', 'Mode Guru'],
  'chicken-race-junior': ['SOLO', 'DUEL', 'TRIO', 'SQUAD'],
  'bawal-junior': ['SOLO', 'DUEL', 'TRIO', 'SQUAD'],
};

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function loadCanonicalProfiles() {
  const out = esbuild.buildSync({
    entryPoints: [PROFILES_TS_PATH],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
  });
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', out.outputFiles[0].text)(mod.exports, requireFromWorkspace, mod);
  return mod.exports.PRODUCT_PROFILES_LIST;
}

function loadAppGames() {
  const lines = fs.readFileSync(APP_TSX_PATH, 'utf-8').split('\n');
  const startLine = lines.findIndex((l) => l.includes('const generalGames:'));
  const endLine = lines.findIndex((l, idx) => idx > startLine && l.includes('// KOMPONEN PENDUKUNG'));
  const snippet = lines.slice(startLine, endLine).join('\n') + '\nexport const ALL_APP_GAMES = [...generalGames, ...kidsGames];';
  const out = esbuild.buildSync({
    stdin: { contents: snippet, resolveDir: path.resolve('.'), loader: 'ts' },
    bundle: false,
    format: 'cjs',
    write: false,
  });
  const mod = { exports: {} };
  new Function('exports', 'require', 'module', out.outputFiles[0].text)(mod.exports, requireFromWorkspace, mod);
  return mod.exports.ALL_APP_GAMES;
}

function resolveDistFileForPath(routePath) {
  if (routePath === '/' || routePath === '') return path.join(DIST_DIR, 'index.html');
  const cleanRaw = routePath.replace(/^\//, '').replace(/\/$/, '');
  let decoded = cleanRaw;
  try {
    decoded = decodeURIComponent(cleanRaw);
  } catch {}
  return path.join(DIST_DIR, decoded, 'index.html');
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : '';
}

function extractStaticContentWords(html) {
  const startMarker = '<div class="static-seo-content">';
  const startIdx = html.indexOf(startMarker);
  if (startIdx === -1) return { words: 0, h1Count: 0, hrefs: [], body: '' };
  let cursor = startIdx + startMarker.length;
  let depth = 1;
  const tagRegex = /<\/?div\b[^>]*>/gi;
  tagRegex.lastIndex = cursor;
  let m;
  let endIdx = html.length;
  while ((m = tagRegex.exec(html)) !== null) {
    if (m[0].startsWith('</')) {
      depth--;
      if (depth === 0) {
        endIdx = m.index;
        break;
      }
    } else if (!m[0].endsWith('/>')) {
      depth++;
    }
  }
  const body = html.slice(cursor, endIdx);
  const h1Count = (body.match(/<h1\b/gi) || []).length;
  const hrefs = [...body.matchAll(/\bhref=["']([^"']+)["']/gi)].map((x) => x[1]);
  const text = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(/\s+/).length : 0;
  return { words, h1Count, hrefs, body };
}

function extractJsonLdBlocks(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  return blocks.map((b) => JSON.parse(b[1].trim()));
}

const results = [];
function recordGate(id, name, passed, details) {
  results.push({ id, name, passed, details });
  const icon = passed ? 'PASS' : 'FAIL';
  console.log(`[${icon}] Gate ${id}: ${name} — ${details}`);
}

const profiles = loadCanonicalProfiles();
const jsonGames = JSON.parse(fs.readFileSync(GAMES_JSON_PATH, 'utf-8'));
const appGames = loadAppGames();
const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
const sitemapPaths = sitemapUrls.map((u) => u.replace(SITE_ORIGIN, '') || '/');
const sitemapPathSet = new Set(sitemapPaths);

// Gate 1: Exactly 50 unique canonical product IDs synchronized across profiles, all_games.json, App.tsx
{
  const profileIds = new Set(profiles.map((p) => p.id));
  const jsonIds = new Set(jsonGames.map((g) => g.id));
  const appIds = new Set(appGames.map((g) => g.id));
  const allMatch =
    profiles.length === 50 &&
    profileIds.size === 50 &&
    jsonGames.length === 50 &&
    jsonIds.size === 50 &&
    appGames.length === 50 &&
    appIds.size === 50 &&
    [...profileIds].every((id) => jsonIds.has(id) && appIds.has(id));
  recordGate(
    1,
    'Exactly 50 unique canonical product IDs synchronized',
    allMatch,
    `profiles=${profileIds.size}, all_games.json=${jsonIds.size}, App.tsx=${appIds.size}`
  );
}

// Gate 2: Exactly 50 canonical ID product routes + 50 EN product routes in 179-URL sitemap & dist/
const idGamePaths = sitemapPaths.filter((p) => p.startsWith('/game/'));
const enGamePaths = sitemapPaths.filter((p) => p.startsWith('/en/game/'));
const allProductPaths = [...idGamePaths, ...enGamePaths];
{
  const missingDist = allProductPaths.filter((p) => !fs.existsSync(resolveDistFileForPath(p)));
  const passed =
    sitemapPaths.length === 179 &&
    idGamePaths.length === 50 &&
    enGamePaths.length === 50 &&
    missingDist.length === 0;
  recordGate(
    2,
    'Exactly 50 ID + 50 EN product routes in 179-URL sitemap & dist/',
    passed,
    `sitemap=${sitemapPaths.length}, idGames=${idGamePaths.length}, enGames=${enGamePaths.length}, missingDist=${missingDist.length}`
  );
}

// Gate 3: Zero broken legacy URLs (including 4 %20 space slugs in ID & EN, 50 EN routes & canonical URL integrity)
{
  const missingSpaceRoutes = [];
  for (const spaceId of LEGACY_SPACE_IDS) {
    for (const prefix of ['/game/', '/en/game/']) {
      const encodedPath = `${prefix}${encodeURIComponent(spaceId)}`;
      const distFile = resolveDistFileForPath(encodedPath);
      if (!sitemapPathSet.has(encodedPath) || !fs.existsSync(distFile)) {
        missingSpaceRoutes.push(encodedPath);
      }
    }
  }
  const missingEnRoutes = profiles.filter(
    (p) => !sitemapPathSet.has(`/en/game/${encodeURIComponent(p.id)}`)
  );
  const canonicalUrlMismatch = profiles.filter(
    (p) =>
      p.canonicalUrl !== `${SITE_ORIGIN}${p.slug}` ||
      p.enCanonicalUrl !== `${SITE_ORIGIN}/en/game/${encodeURIComponent(p.id)}`
  );
  const sitemapIndexedProfiles = profiles.filter((p) => sitemapPathSet.has(p.slug));
  const passed =
    missingSpaceRoutes.length === 0 &&
    missingEnRoutes.length === 0 &&
    canonicalUrlMismatch.length === 0 &&
    sitemapIndexedProfiles.length === 50;
  recordGate(
    3,
    'Zero broken legacy URLs (4 %20 slugs in ID & EN, 50/50 EN routes, 50/50 ID routes)',
    passed,
    `spaceSlugsOk=${8 - missingSpaceRoutes.length}/8, enRoutesOk=${50 - missingEnRoutes.length}/50, sitemapIdProfiles=${sitemapIndexedProfiles.length}/50, canonicalUrlMismatch=${canonicalUrlMismatch.length}`
  );
}

// Gate 4: Zero duplicate canonical URLs across all 179 routes in dist/
{
  const canonicals = new Map();
  const missingCanonical = [];
  const mismatchCanonical = [];
  for (const routePath of sitemapPaths) {
    const file = resolveDistFileForPath(routePath);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf-8');
    const can = extractTag(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    if (!can) {
      missingCanonical.push(routePath);
    } else {
      const expected = `${SITE_ORIGIN}${routePath}`;
      if (can !== expected) mismatchCanonical.push(`${routePath} -> ${can}`);
      canonicals.set(can, (canonicals.get(can) || 0) + 1);
    }
  }
  const dupes = [...canonicals.entries()].filter(([, count]) => count > 1);
  const passed = missingCanonical.length === 0 && mismatchCanonical.length === 0 && dupes.length === 0 && canonicals.size === 179;
  recordGate(
    4,
    'Zero duplicate or mismatched canonical URLs across 179 routes',
    passed,
    `uniqueCanonicals=${canonicals.size}/179, missing=${missingCanonical.length}, mismatched=${mismatchCanonical.length}, duplicates=${dupes.length}`
  );
}

// Gate 5: Zero empty verified subjects across profiles, all_games.json, App.tsx, and static JSON-LD about
{
  const emptyProfileSubj = profiles.filter((p) => !p.subject || !p.subject.trim());
  const emptyJsonSubj = jsonGames.filter((g) => !g.subject || !g.subject.trim());
  const emptyAppSubj = appGames.filter((g) => !g.subject || !g.subject.trim());
  const appJsonSubjDrift = appGames.filter((ag) => {
    const jg = jsonGames.find((x) => x.id === ag.id);
    return !jg || jg.subject !== ag.subject;
  });
  let missingSchemaAbout = [];
  for (const routePath of allProductPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    const blocks = extractJsonLdBlocks(html);
    const graphNodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
    const appNode = graphNodes.find((n) => typeof n['@id'] === 'string' && n['@id'].endsWith('#app'));
    if (!appNode || !appNode.about || !appNode.about.name || !String(appNode.about.name).trim()) {
      missingSchemaAbout.push(routePath);
    }
  }
  const passed =
    emptyProfileSubj.length === 0 &&
    emptyJsonSubj.length === 0 &&
    emptyAppSubj.length === 0 &&
    appJsonSubjDrift.length === 0 &&
    missingSchemaAbout.length === 0;
  recordGate(
    5,
    'Zero empty verified subjects across source & static JSON-LD about',
    passed,
    `emptyProfiles=${emptyProfileSubj.length}, emptyJson=${emptyJsonSubj.length}, emptyApp=${emptyAppSubj.length}, appJsonDrift=${appJsonSubjDrift.length}, missingSchemaAbout=${missingSchemaAbout.length}/${allProductPaths.length}`
  );
}

// Gate 6: Zero unsupported claims, zero fabricated ratings/reviews, zero governance leakage in UI
{
  let fabricatedRatingRoutes = [];
  let leakedGovRoutes = [];
  let blanketMultiTouchLeak = [];
  for (const routePath of allProductPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    const blocks = extractJsonLdBlocks(html);
    const serialized = JSON.stringify(blocks);
    if (/"aggregateRating"|"review"/i.test(serialized)) {
      fabricatedRatingRoutes.push(routePath);
    }
    const { body } = extractStaticContentWords(html);
    if (/PENDING_OWNER_CONFIRMATION|PARTIALLY_VERIFIED|unresolvedQuestions|evidenceReferences/i.test(body)) {
      leakedGovRoutes.push(routePath);
    }
    if (/Because it supports direct touch and multi-touch interactions/i.test(body)) {
      blanketMultiTouchLeak.push(routePath);
    }
  }
  const passed =
    fabricatedRatingRoutes.length === 0 &&
    leakedGovRoutes.length === 0 &&
    blanketMultiTouchLeak.length === 0;
  recordGate(
    6,
    'Zero fabricated ratings/reviews, zero blanket multi-touch claims, zero internal status leakage',
    passed,
    `fabricatedRatings=${fabricatedRatingRoutes.length}, govLeak=${leakedGovRoutes.length}, blanketMultiTouch=${blanketMultiTouchLeak.length}`
  );
}

// Gate 7: Zero fabricated gameplay modes & Phase 1A owner-confirmed facts (#37-#49 exact match)
{
  const modeErrors = [];
  const jra = profiles.find((p) => p.id === 'junior-race-academy');
  if (!jra || jra.gameModes.some((m) => /\bSOLO\b/i.test(m))) {
    modeErrors.push('junior-race-academy contains SOLO');
  }
  const dh = profiles.find((p) => p.id === 'dunia-hewan');
  if (!dh || dh.gameModes.length !== 0) {
    modeErrors.push(`dunia-hewan fabricated modes: ${JSON.stringify(dh?.gameModes)}`);
  }
  const pg = profiles.find((p) => p.id === 'porogapit-arena');
  if (!pg || pg.gradeRange !== 'SD, SMP, SMA') {
    modeErrors.push(`porogapit-arena gradeRange: ${pg?.gradeRange}`);
  }
  const md = profiles.find((p) => p.id === 'math-domino-arena');
  if (!md || md.gradeRange !== 'SD, SMP, SMA' || md.verificationStatus === 'PENDING_OWNER_CONFIRMATION') {
    modeErrors.push(`math-domino-arena reconciliation mismatch: grade=${md?.gradeRange}, status=${md?.verificationStatus}`);
  }
  for (const [id, expected] of Object.entries(OWNER_CONFIRMED_MODES)) {
    const p = profiles.find((x) => x.id === id);
    if (!p || JSON.stringify(p.gameModes) !== JSON.stringify(expected)) {
      modeErrors.push(`${id}: got ${JSON.stringify(p?.gameModes)} expected ${JSON.stringify(expected)}`);
    }
  }
  const passed = modeErrors.length === 0;
  recordGate(
    7,
    'Zero fabricated gameplay modes & Phase 1A owner-confirmed facts (#37-#49 exact match)',
    passed,
    `checked=${Object.keys(OWNER_CONFIRMED_MODES).length} confirmed-mode products + dunia-hewan empty-mode + #43/#44 grades, errors=${modeErrors.length}${modeErrors.length ? ' ' + modeErrors.join('; ') : ''}`
  );
}

// Gate 8: Zero duplicate SEO titles across all 100 product routes (and 179 total routes)
{
  const productTitles = new Map();
  const allTitles = new Map();
  for (const routePath of sitemapPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    const title = extractTag(html, /<title>([\s\S]*?)<\/title>/i);
    allTitles.set(title, [...(allTitles.get(title) || []), routePath]);
    if (routePath.startsWith('/game/') || routePath.startsWith('/en/game/')) {
      productTitles.set(title, [...(productTitles.get(title) || []), routePath]);
    }
  }
  const prodDupes = [...productTitles.entries()].filter(([, r]) => r.length > 1);
  const allDupes = [...allTitles.entries()].filter(([, r]) => r.length > 1);
  const passed = prodDupes.length === 0 && allDupes.length === 0;
  recordGate(
    8,
    'Zero duplicate SEO titles (100 product routes & 179 total routes)',
    passed,
    `uniqueProductTitles=${productTitles.size}/100, uniqueAllTitles=${allTitles.size}/179, dupes=${allDupes.length}`
  );
}

// Gate 9: Zero malformed or duplicate meta descriptions across all 100 product routes
{
  const prodDescs = new Map();
  const badDescs = [];
  for (const routePath of allProductPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    const desc = extractTag(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
    if (!desc || desc.length < 40 || /undefined|null|\{\{/i.test(desc)) {
      badDescs.push(`${routePath} (len=${desc.length})`);
    }
    prodDescs.set(desc, [...(prodDescs.get(desc) || []), routePath]);
  }
  const dupDescs = [...prodDescs.entries()].filter(([, r]) => r.length > 1);
  const passed = badDescs.length === 0 && dupDescs.length === 0;
  recordGate(
    9,
    'Zero malformed or duplicate product meta descriptions',
    passed,
    `uniqueProductDescs=${prodDescs.size}/100, malformed=${badDescs.length}, duplicates=${dupDescs.length}`
  );
}

// Gate 10: Valid JSON-LD across all 127/127 routes + separated WebPage.inLanguage vs productEntity.inLanguage on 7/7 EN routes + clean alternateName
{
  let invalidJsonLd = [];
  let enLangSeparationErrors = [];
  let aliasDuplicateErrors = [];
  let totalProductWithAlias = 0;
  let totalLearningResources = 0;
  for (const routePath of sitemapPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    let blocks = [];
    try {
      blocks = extractJsonLdBlocks(html);
      if (blocks.length === 0) invalidJsonLd.push(`${routePath}: no JSON-LD`);
    } catch (e) {
      invalidJsonLd.push(`${routePath}: ${e.message}`);
      continue;
    }
    if (routePath.startsWith('/game/') || routePath.startsWith('/en/game/')) {
      const isEn = routePath.startsWith('/en/game/');
      const nodes = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
      const webPage = nodes.find((n) => n['@type'] === 'WebPage');
      const appNode = nodes.find((n) => typeof n['@id'] === 'string' && n['@id'].endsWith('#app'));
      if (!webPage || !appNode) {
        invalidJsonLd.push(`${routePath}: missing WebPage or #app`);
        continue;
      }
      if (isEn) {
        const rawGameId = routePath.replace('/en/game/', '');
        let decodedId = rawGameId;
        try { decodedId = decodeURIComponent(rawGameId); } catch {}
        const prof = profiles.find((x) => x.id === decodedId || x.id === rawGameId);
        const expectedAppLang = prof ? prof.languageAvailability.schemaInLanguage : 'id';
        if (webPage.inLanguage !== 'en' || JSON.stringify(appNode.inLanguage) !== JSON.stringify(expectedAppLang)) {
          enLangSeparationErrors.push(`${routePath}: WebPage=${webPage.inLanguage}, app=${JSON.stringify(appNode.inLanguage)} expected=${JSON.stringify(expectedAppLang)}`);
        }
      }
      if (appNode.alternateName) {
        totalProductWithAlias++;
        const aliases = Array.isArray(appNode.alternateName) ? appNode.alternateName : [appNode.alternateName];
        for (const a of aliases) {
          if (String(a).trim().toLowerCase() === String(appNode.name).trim().toLowerCase()) {
            aliasDuplicateErrors.push(`${routePath}: duplicate alias "${a}"`);
          }
        }
      }
      if (Array.isArray(appNode['@type']) && appNode['@type'].includes('LearningResource')) {
        totalLearningResources++;
      }
    }
  }
  const passed =
    invalidJsonLd.length === 0 &&
    enLangSeparationErrors.length === 0 &&
    aliasDuplicateErrors.length === 0;
  recordGate(
    10,
    'Valid JSON-LD across 179/179 routes + EN WebPage/App inLanguage separation + clean alternateName',
    passed,
    `validRoutes=${179 - invalidJsonLd.length}/179, enLangSepErrors=${enLangSeparationErrors.length}, aliasDupes=${aliasDuplicateErrors.length}, productRoutesWithAlias=${totalProductWithAlias}, learningResourceRoutes=${totalLearningResources}`
  );
}

// Gate 11: Zero broken internal links & substantive static HTML across all 100 product routes
{
  const brokenInternalLinks = [];
  const lowWordRoutes = [];
  const badH1Routes = [];
  const enIndonesianDescLeaks = [];
  let minWords = Infinity;
  let maxWords = 0;
  let sumWords = 0;

  for (const routePath of allProductPaths) {
    const html = fs.readFileSync(resolveDistFileForPath(routePath), 'utf-8');
    const { words, h1Count, hrefs, body } = extractStaticContentWords(html);
    minWords = Math.min(minWords, words);
    maxWords = Math.max(maxWords, words);
    sumWords += words;
    if (words < 180) lowWordRoutes.push(`${routePath} (${words}w)`);
    if (h1Count !== 1) badH1Routes.push(`${routePath} (h1=${h1Count})`);
    for (const href of hrefs) {
      if (href.startsWith('/') && !href.startsWith('//')) {
        if (!sitemapPathSet.has(href)) {
          brokenInternalLinks.push(`${routePath} -> ${href}`);
        }
      }
    }
    if (routePath.startsWith('/en/game/')) {
      if (/Kembali ke Papan Interaktif|Target Audiens|Konteks Edukasi|Fokus Belajar/i.test(body)) {
        enIndonesianDescLeaks.push(routePath);
      }
    }
  }
  const avgWords = Math.round(sumWords / allProductPaths.length);
  const passed =
    brokenInternalLinks.length === 0 &&
    lowWordRoutes.length === 0 &&
    badH1Routes.length === 0 &&
    enIndonesianDescLeaks.length === 0;
  recordGate(
    11,
    'Zero broken internal links, exact 1 H1, EN UI parity & substantive static HTML across 100 product routes',
    passed,
    `words min=${minWords} avg=${avgWords} max=${maxWords}, lowWord=${lowWordRoutes.length}, badH1=${badH1Routes.length}, brokenLinks=${brokenInternalLinks.length}, enUiLeaks=${enIndonesianDescLeaks.length}`
  );
}

// Gate 12: Zero accidental changes to locked files (robots.txt, seo.ts, types.ts) & 59 Teacher Journal articles intact
{
  const lockedFiles = ['public/robots.txt', 'seo.ts', 'types.ts'];
  const changedLocked = [];
  if (fs.existsSync(BEFORE_MANIFEST_PATH)) {
    const before = JSON.parse(fs.readFileSync(BEFORE_MANIFEST_PATH, 'utf-8'));
    for (const f of lockedFiles) {
      const beforeEntry = before.files && before.files[f];
      if (beforeEntry) {
        const currentHash = sha256File(path.resolve(f));
        if (currentHash !== beforeEntry.sha256) {
          changedLocked.push(f);
        }
      }
    }
  }
  const articlePaths = sitemapPaths.filter(
    (p) => p.startsWith('/jurnal-guru/') || p.startsWith('/en/journal/')
  );
  let thinArticles = 0;
  for (const ap of articlePaths) {
    const html = fs.readFileSync(resolveDistFileForPath(ap), 'utf-8');
    const { words } = extractStaticContentWords(html);
    if (words < 300) thinArticles++;
  }
  const has404 = fs.existsSync(path.join(DIST_DIR, '404.html'));
  const passed = changedLocked.length === 0 && articlePaths.length === 59 && thinArticles === 0 && has404;
  recordGate(
    12,
    'Zero accidental changes to locked files + all 59 Teacher Journal articles (57 existing + 2 flagship) & 404.html preserved',
    passed,
    `lockedChanged=${changedLocked.length}, articles=${articlePaths.length}/59, thinArticles=${thinArticles}, has404=${has404}`
  );
}

const passedCount = results.filter((r) => r.passed).length;
console.log(`\nSUMMARY: ${passedCount}/${results.length} validation gates PASSED`);
if (passedCount !== results.length) {
  process.exit(1);
}
