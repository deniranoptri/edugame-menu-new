import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const requireFromWorkspace = createRequire(import.meta.url);

/**
 * Route-Aware Static HTML Prerender Generator for PapanInteraktif.com
 * Phase GSC-P1-REMEDIATION
 *
 * Runs post-vite-build to generate static route HTML files for all indexable URLs in sitemap.xml.
 * Ensures initial HTTP responses returned by Netlify serve route-appropriate metadata
 * (<title>, <meta name="description">, <link rel="canonical">, <link rel="alternate" hreflang="...">, og:*, twitter:*).
 */

const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');
const GAMES_PATH = path.resolve('all_games.json');
const ARTICLES_PATH = path.resolve('articles.json');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const SITE_ORIGIN = 'https://papaninteraktif.com';
const OFFICIAL_LOGO_URL = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEha-AFY6CzbyV_3kY-lPLVY1gjufXp-BZFWWYxoctjjlkHvHbrbkARO5hz9dJFf9AaigBxU_dA44v6LgDANS4ThUIpI1-jVc8dRI-As9gTrKgF8Vx-VQ2zc97J0rvZZFxR6gRIlhkjDgGv4BgoRtA7Q2VxVsAK6KpKciwGThtrakO58nTxEkDEGSJ70jvI/s512/Media%20Papan%20Interaktif%20Digital%20(512%20x%20512%20px).png';
const NON_GAME_APP_IDS = new Set(['nusaboard', 'rimba-pedia', 'mewarnai', 'belajar-angka']);
const IFP_HUB_GAME_IDS = ['nusaboard', 'doodle', 'adu-tarik-dino', 'puzzle', 'banua-fruit-blast', 'traditional', 'sciencelink'];

if (!fs.existsSync(TEMPLATE_PATH)) {
  console.error('Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(TEMPLATE_PATH, 'utf-8');

// 1. Load Data Sources
const games = JSON.parse(fs.readFileSync(GAMES_PATH, 'utf-8'));
const gameMap = new Map(games.map(g => [g.id, g]));

const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf-8'));
const articleMap = new Map(articles.map(a => [a.url, a]));

// Load Article Components metadata & contextual game recommendations
const compMetaMap = new Map();
const compGameLinksMap = new Map();
const compDir = path.resolve('components');

if (fs.existsSync(compDir)) {
  const files = fs.readdirSync(compDir).filter(f => f.startsWith('Article') && f.endsWith('.tsx'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(compDir, file), 'utf-8');

    // Title parsing (supports applySEOMetadata and document.title)
    let titleMatch = content.match(/title:\s*['"]([^'"]+)['"]/);
    if (!titleMatch) {
      titleMatch = content.match(/document\.title\s*=\s*['"]([^'"]+)['"]/);
    }

    // Description parsing (supports applySEOMetadata and metaDescription.setAttribute)
    let descMatch = content.match(/description:\s*['"]([^'"]+)['"]/);
    if (!descMatch) {
      descMatch = content.match(/metaDescription\.setAttribute\(\s*['"]content['"]\s*,\s*['"]([^'"]+)['"]/);
    }

    // Canonical parsing for applySEOMetadata components (keeps legacy raw-DOM articles using articles.json titles/descriptions unchanged)
    let canMatch = content.match(/canonical:\s*['"]([^'"]+)['"]/);

    if (titleMatch && canMatch) {
      let rawUrl = canMatch[1];
      // handle dynamic window.location.origin
      rawUrl = rawUrl.replace(/window\.location\.origin\s*\+\s*/g, '').replace(/['"]/g, '');
      if (!rawUrl.startsWith('http')) {
        rawUrl = 'https://papaninteraktif.com' + (rawUrl.startsWith('/') ? rawUrl : '/' + rawUrl);
      }
      const routePath = rawUrl.replace('https://papaninteraktif.com', '');
      compMetaMap.set(routePath, {
        title: titleMatch[1],
        description: descMatch ? descMatch[1] : ''
      });
    }

    const recBlock = content.match(/<ArticleGameRecommendations[\s\S]*?items=\{(\[[\s\S]*?\])\}/);
    if (recBlock) {
      let recCanMatch = canMatch;
      if (!recCanMatch) {
        recCanMatch = content.match(/canonical\.setAttribute\(\s*['"]href['"]\s*,\s*(?:window\.location\.origin\s*\+\s*)?['"]([^'"]+)['"]/);
      }
      if (recCanMatch) {
        let recRawUrl = recCanMatch[1].replace(/window\.location\.origin\s*\+\s*/g, '').replace(/['"]/g, '');
        if (!recRawUrl.startsWith('http')) {
          recRawUrl = 'https://papaninteraktif.com' + (recRawUrl.startsWith('/') ? recRawUrl : '/' + recRawUrl);
        }
        const recRoutePath = recRawUrl.replace('https://papaninteraktif.com', '');
        try {
          const parsedRecs = JSON.parse(recBlock[1]);
          if (Array.isArray(parsedRecs)) {
            compGameLinksMap.set(
              recRoutePath,
              parsedRecs.map(item => ({
                href: item.href,
                label: `${item.title} — ${item.description}`
              }))
            );
          }
        } catch {}
      }
    }
  }
}

// Extract component JSON-LD headlines per route for exact static/hydrated headline parity
const compHeadlineMap = new Map();
if (fs.existsSync(compDir)) {
  const files = fs.readdirSync(compDir).filter(f => f.startsWith('Article') && f.endsWith('.tsx'));
  for (const file of files) {
    const content = fs.readFileSync(path.join(compDir, file), 'utf-8');
    const hlMatch = content.match(/["']headline["']\s*:\s*["']([^"']+)["']/);
    let canMatch = content.match(/canonical:\s*['"]([^'"]+)['"]/);
    if (!canMatch) {
      canMatch = content.match(/canonical\.setAttribute\(\s*['"]href['"]\s*,\s*(?:window\.location\.origin\s*\+\s*)?['"]([^'"]+)['"]/);
    }
    if (hlMatch && canMatch) {
      let rawUrl = canMatch[1].replace(/window\.location\.origin\s*\+\s*/g, '').replace(/['"]/g, '');
      if (!rawUrl.startsWith('http')) {
        rawUrl = SITE_ORIGIN + (rawUrl.startsWith('/') ? rawUrl : '/' + rawUrl);
      }
      const routePath = rawUrl.replace(SITE_ORIGIN, '');
      compHeadlineMap.set(routePath, hlMatch[1]);
    }
  }
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function extractVisibleGameMentionsFromHtml(rawHtml) {
  const seen = new Set();
  const mentions = [];
  const anchorRegex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = anchorRegex.exec(rawHtml)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/\bhref=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const rawHref = hrefMatch[1];
    const gm = rawHref.match(/^\/(?:en\/)?game\/([^/?#]+)/);
    if (!gm) continue;
    let decodedId = gm[1];
    try {
      decodedId = decodeURIComponent(gm[1]);
    } catch {}
    const encodedId = encodeURIComponent(decodedId);
    const productId = `${SITE_ORIGIN}/game/${encodedId}#app`;
    if (seen.has(productId)) continue;
    seen.add(productId);
    const isNonGame = NON_GAME_APP_IDS.has(decodedId);
    const innerText = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    const label = innerText.split('—')[0].trim();
    const node = {
      '@type': isNonGame ? ['WebApplication', 'LearningResource'] : ['VideoGame', 'WebApplication'],
      '@id': productId,
      url: `${SITE_ORIGIN}${rawHref.startsWith('/en/game/') ? '/en/game/' : '/game/'}${encodedId}`,
    };
    if (label && label.length <= 80) {
      node.name = label;
    }
    mentions.push(node);
  }
  return mentions;
}

function sanitizeArticleSsrHtml(rawHtml) {
  let clean = rawHtml
    // Remove AdSense in-article ad containers, scripts, decorative SVGs, and JS-only back buttons
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<ins\b[^>]*>[\s\S]*?<\/ins>/gi, '')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, '')
    .replace(/<link\b[^>]*\/?>/gi, '');

  // Preserve semantic elements and essential attributes only; strip verbose Tailwind class/style utility bloat
  clean = clean.replace(/<([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (full, tag, attrStr) => {
    const lowerTag = tag.toLowerCase();
    const allowedAttrs = [];
    const attrRegex = /\b(href|src|alt|width|height|title|aria-label|colspan|rowspan|scope|rel|target)=["']([^"']*)["']/gi;
    let am;
    while ((am = attrRegex.exec(attrStr)) !== null) {
      allowedAttrs.push(`${am[1].toLowerCase()}="${am[2]}"`);
    }
    const selfClose = /\/\s*$/.test(attrStr) ? ' /' : '';
    return allowedAttrs.length > 0
      ? `<${lowerTag} ${allowedAttrs.join(' ')}${selfClose}>`
      : `<${lowerTag}${selfClose}>`;
  });

  // Remove empty non-void decorative divs/spans left after stripping ads/icons
  for (let i = 0; i < 4; i++) {
    clean = clean.replace(/<(div|span)>\s*<\/\1>/gi, '');
  }
  // Collapse whitespace cleanly without altering inline spacing
  clean = clean.replace(/\s{2,}/g, ' ').replace(/>\s+</g, '><').trim();
  return clean;
}

async function buildSsrArticleRenderMap() {
  const result = new Map();
  const appSrc = fs.readFileSync(path.resolve('App.tsx'), 'utf-8');

  const importMap = new Map();
  for (const m of appSrc.matchAll(/import\s+(?:\{\s*([^}]+)\s*\}|([A-Za-z0-9_]+))\s+from\s+['"](\.\/components\/[^'"]+)['"]/g)) {
    const names = m[1] ? m[1].split(',').map(s => s.trim().split(/\s+as\s+/).pop()) : [m[2]];
    const rel = m[3].replace(/^\.\//, '') + '.tsx';
    for (const n of names) importMap.set(n, rel);
  }
  for (const m of appSrc.matchAll(/const\s+([A-Za-z0-9_]+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*['"](\.\/components\/[^'"]+)['"]\s*\)/g)) {
    const rel = m[2].replace(/^\.\//, '') + '.tsx';
    importMap.set(m[1], rel);
  }

  const viewToComp = new Map();
  for (const m of appSrc.matchAll(/if\s*\(\s*currentView\s*===\s*['"]([^'"]+)['"]\s*\)\s*return\s*<([A-Za-z0-9_]+)/g)) {
    viewToComp.set(m[1], m[2]);
  }

  const routeToComp = [];
  const routeRegex = /locale\s*===\s*['"](id|en)['"]\s*&&\s*pathType\s*===\s*['"]([^'"]+)['"]\s*\)\s*\{\s*return\s*\{\s*locale,\s*type:\s*['"]([^'"]+)['"]/g;
  let rm;
  while ((rm = routeRegex.exec(appSrc)) !== null) {
    const fullRoute = rm[1] === 'en' ? `/en/${rm[2]}` : `/${rm[2]}`;
    if (!fullRoute.startsWith('/jurnal-guru/') && !fullRoute.startsWith('/en/journal/')) continue;
    const compName = viewToComp.get(rm[3]);
    const compFile = compName ? importMap.get(compName) : null;
    if (compName && compFile) {
      routeToComp.push({ route: fullRoute, compName, compFile });
    }
  }

  const esbuild = requireFromWorkspace('esbuild');
  const React = requireFromWorkspace('react');
  const ReactDOMServer = requireFromWorkspace('react-dom/server');

  const entryLines = [];
  const regLines = [];
  routeToComp.forEach((item, idx) => {
    const src = fs.readFileSync(path.resolve(item.compFile), 'utf-8');
    const hasDefault = /export\s+default\s+/.test(src);
    const importPath = `./${item.compFile.replace(/\.tsx$/, '')}`;
    const varName = `ArticleComp_${idx}`;
    if (hasDefault) {
      entryLines.push(`import ${varName} from '${importPath}';`);
    } else {
      entryLines.push(`import { ${item.compName} as ${varName} } from '${importPath}';`);
    }
    regLines.push(`  ${JSON.stringify(item.route)}: ${varName},`);
  });

  const virtualEntry = `${entryLines.join('\n')}\nexport const ARTICLES = {\n${regLines.join('\n')}\n};\n`;
  const built = await esbuild.build({
    stdin: {
      contents: virtualEntry,
      resolveDir: path.resolve('.'),
      loader: 'tsx',
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    external: ['react', 'react-dom', 'react-dom/server'],
    jsx: 'automatic',
  });

  const mod = { exports: {} };
  const runner = new Function('require', 'module', 'exports', built.outputFiles[0].text);
  runner(requireFromWorkspace, mod, mod.exports);

  for (const item of routeToComp) {
    const Comp = mod.exports.ARTICLES[item.route];
    const rawHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(Comp, { onBack: () => {}, navigateTo: () => {} })
    );
    const h1Match = rawHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const visibleH1 = h1Match
      ? decodeHtmlEntities(h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
      : '';
    const mentions = extractVisibleGameMentionsFromHtml(rawHtml);
    const cleanStaticHtml = sanitizeArticleSsrHtml(rawHtml);
    const renderedHrefs = new Set(
      [...cleanStaticHtml.matchAll(/\bhref=["']([^"']+)["']/gi)].map(m => m[1])
    );
    result.set(item.route, {
      visibleH1,
      mentions,
      cleanStaticHtml,
      renderedHrefs,
    });
  }

  console.log(`SSR prerendered ${result.size} Teacher Journal article bodies from React components`);
  return result;
}

const ssrArticleMap = await buildSsrArticleRenderMap();

async function buildSsrProductIntelligenceMap() {
  const esbuild = requireFromWorkspace('esbuild');
  const React = requireFromWorkspace('react');
  const ReactDOMServer = requireFromWorkspace('react-dom/server');

  const virtualEntry = [
    `export { PRODUCT_PROFILES, PRODUCT_PROFILES_LIST, getProductProfile } from './data/productProfiles';`,
    `export { default as GameDetail } from './components/GameDetail';`,
  ].join('\n');

  const built = await esbuild.build({
    stdin: {
      contents: virtualEntry,
      resolveDir: path.resolve('.'),
      loader: 'tsx',
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    external: ['react', 'react-dom', 'react-dom/server'],
    jsx: 'automatic',
  });

  const mod = { exports: {} };
  const runner = new Function('require', 'module', 'exports', built.outputFiles[0].text);
  runner(requireFromWorkspace, mod, mod.exports);

  const profileMap = new Map();
  for (const p of mod.exports.PRODUCT_PROFILES_LIST || []) {
    profileMap.set(p.id, p);
  }

  const GameDetailComp = mod.exports.GameDetail;
  const ssrProductMap = new Map();

  for (const game of games) {
    const encodedId = encodeURIComponent(game.id);
    const idRoute = `/game/${encodedId}`;
    const rawIdHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(GameDetailComp, { game, locale: 'id', onBack: () => {} })
    );
    const cleanIdHtml = sanitizeArticleSsrHtml(rawIdHtml);
    const idHrefs = new Set(
      [...cleanIdHtml.matchAll(/\bhref=["']([^"']+)["']/gi)].map(m => m[1])
    );
    ssrProductMap.set(idRoute, { cleanStaticHtml: cleanIdHtml, renderedHrefs: idHrefs });

    const enRoute = `/en/game/${encodedId}`;
    const rawEnHtml = ReactDOMServer.renderToStaticMarkup(
      React.createElement(GameDetailComp, { game, locale: 'en', onBack: () => {} })
    );
    const cleanEnHtml = sanitizeArticleSsrHtml(rawEnHtml);
    const enHrefs = new Set(
      [...cleanEnHtml.matchAll(/\bhref=["']([^"']+)["']/gi)].map(m => m[1])
    );
    ssrProductMap.set(enRoute, { cleanStaticHtml: cleanEnHtml, renderedHrefs: enHrefs });
  }

  console.log(`SSR prerendered ${ssrProductMap.size} canonical product intelligence pages (${profileMap.size} profiles)`);
  return { profileMap, ssrProductMap };
}

const { profileMap: productProfileMap, ssrProductMap } = await buildSsrProductIntelligenceMap();

// 2. Parse Sitemap XML for all URLs and Hreflangs
const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urlBlocks = sitemapContent.split('<url>').slice(1);

const sitemapEntries = [];

for (const block of urlBlocks) {
  const locMatch = block.match(/<loc>(.*?)<\/loc>/);
  if (!locMatch) continue;
  const loc = locMatch[1].trim();
  const pathName = loc.replace('https://papaninteraktif.com', '') || '/';

  const hreflangs = [];
  const hrefMatches = block.matchAll(/hreflang=["']([^"']+)["']\s+href=["']([^"']+)["']/g);
  for (const m of hrefMatches) {
    hreflangs.push({ lang: m[1], href: m[2] });
  }

  sitemapEntries.push({ loc, path: pathName, hreflangs });
}

console.log(`Parsed ${sitemapEntries.length} routes from sitemap.xml`);

// 3. Metadata Resolver per Route
function resolveRouteMetadata(loc, routePath) {
  const p = routePath === '' ? '/' : routePath;

  // Root / Home
  if (p === '/' || p === '/index.html') {
    return {
      lang: 'id',
      title: 'Game Edukasi & Media Pembelajaran Interaktif | Papan Interaktif',
      description: 'Papan Interaktif menyediakan game edukasi dan media pembelajaran interaktif untuk anak, siswa, dan guru. Belajar sambil bermain dengan berbagai pilihan game.',
      canonical: 'https://papaninteraktif.com/',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEioYACaf1j7wDRqM1azWCF4O9aZEUDo_k7UPVv1qm4MQ9OPTqkX3S-9qmFBBCFVagHwJkWtpbU3LQrUmpLWUgT7qxYJJZr6XLpzH6u2Aiq0l72Vpc_Zdfj2ZgMvXu3n7UrWsoHK8W66ccg33oAEx5eQgDhHyzfoLakBj8lRFliltrXVwzBownSu9Ys_k7M/s1200/Barcode%20Edupid.png'
    };
  }

  if (p === '/en' || p === '/en/') {
    return {
      lang: 'en',
      title: 'Educational Games & Interactive Learning Media | Papan Interaktif',
      description: 'Papan Interaktif provides free interactive educational games and learning media for kids, students, and teachers. Learn through play on mobile, laptop, and smartboards.',
      canonical: 'https://papaninteraktif.com/en/',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEioYACaf1j7wDRqM1azWCF4O9aZEUDo_k7UPVv1qm4MQ9OPTqkX3S-9qmFBBCFVagHwJkWtpbU3LQrUmpLWUgT7qxYJJZr6XLpzH6u2Aiq0l72Vpc_Zdfj2ZgMvXu3n7UrWsoHK8W66ccg33oAEx5eQgDhHyzfoLakBj8lRFliltrXVwzBownSu9Ys_k7M/s1200/Barcode%20Edupid.png'
    };
  }

  // Indonesian Games
  if (p.startsWith('/game/')) {
    const rawGameId = p.replace('/game/', '');
    let gameId = rawGameId;
    try {
      gameId = decodeURIComponent(rawGameId);
    } catch {}
    const game = gameMap.get(gameId) || gameMap.get(rawGameId);
    if (game) {
      const profile = productProfileMap.get(game.id);
      const title = game.seoTitle || profile?.seoTitle || `${game.title} | Game Edukasi Interaktif | Papan Interaktif`;
      const description = game.seoDescription || profile?.metaDescription || game.description || `${game.title} - ${game.subtitle || ''}. Game edukasi di Papan Interaktif.`;
      return {
        lang: 'id',
        title,
        description,
        canonical: loc,
        image: game.image || ''
      };
    }
  }

  // English Games
  if (p.startsWith('/en/game/')) {
    const rawGameId = p.replace('/en/game/', '');
    let gameId = rawGameId;
    try {
      gameId = decodeURIComponent(rawGameId);
    } catch {}
    const game = gameMap.get(gameId) || gameMap.get(rawGameId);
    if (game) {
      const profile = productProfileMap.get(game.id);
      const en = game.en || {};
      const displayTitle = profile?.en?.officialName || en.title || game.title;
      const title = profile?.en?.seoTitle || `${displayTitle} | Interactive Educational Games | Papan Interaktif`;
      const description = profile?.en?.metaDescription || profile?.en?.shortDescription || en.description || game.description || `${displayTitle} - Interactive educational app on Papan Interaktif.`;
      return {
        lang: 'en',
        title,
        description,
        canonical: loc,
        image: game.image || ''
      };
    }
  }

  // Flagship Article Exact Overrides (component passes variables to applySEOMetadata)
  if (p === '/jurnal-guru/game-ifp') {
    return {
      lang: 'id',
      title: 'Game IFP & Game Edukasi Papan Interaktif untuk Guru | Jurnal Guru',
      description: 'Panduan lengkap guru menggunakan game edukasi IFP pada Papan Interaktif Digital (PID) dan smartboard: perbedaan perangkat, mode bermain lokal, daftar game MANDAI, serta skenario kelas PAUD hingga SMA.',
      canonical: loc,
      image: ''
    };
  }
  if (p === '/en/journal/interactive-whiteboard-games') {
    return {
      lang: 'en',
      title: 'Interactive Whiteboard & Smartboard Games for Teachers | Papan Interaktif',
      description: 'A practical guide to free educational interactive whiteboard (IWB), smartboard, and Interactive Flat Panel (IFP) games for early years, primary, and elementary classrooms—including local multiplayer modes and BAWAL JUNIOR.',
      canonical: loc,
      image: ''
    };
  }

  // Article Component Overrides (exact component title/desc)
  if (compMetaMap.has(p)) {
    const info = compMetaMap.get(p);
    return {
      lang: p.startsWith('/en/') ? 'en' : 'id',
      title: info.title,
      description: info.description,
      canonical: loc,
      image: ''
    };
  }

  // Article JSON
  if (articleMap.has(p)) {
    const a = articleMap.get(p);
    let title = a.title;
    if (!title.includes('| Jurnal Guru') && !title.includes('| Papan Interaktif')) {
      title = `${title} | Jurnal Guru`;
    }
    return {
      lang: p.startsWith('/en/') ? 'en' : 'id',
      title,
      description: a.desc || '',
      canonical: loc,
      image: ''
    };
  }

  // Static Hubs / Guides / Info Pages (ID + EN)
  const hubGuideMeta = {
    '/game-edukasi-anak': {
      lang: 'id',
      title: 'Game Edukasi Anak PAUD, TK & SD Kelas 1–3 Interaktif | Papan Interaktif',
      description: 'Kumpulan 20 game edukasi anak PAUD, TK, dan SD kelas 1–3 termasuk BAWAL JUNIOR, Water Hero Junior, dan Chicken Race Junior. Belajar literasi, numerasi, logika, pengenalan visual, dan pemecahan masalah.'
    },
    '/en/educational-games-for-kids': {
      lang: 'en',
      title: 'Educational Games for Kids: Preschool, Kindergarten & Early Years | Papan Interaktif',
      description: 'Explore 20 free browser-based educational games for preschool, kindergarten, early years, and lower primary learners—including BAWAL JUNIOR, Water Hero Junior, and Chicken Race Junior—for interactive whiteboards, IFPs, and tablets.'
    },
    '/game-logika': {
      lang: 'id',
      title: 'Game Logika & Strategi Interaktif | Papan Interaktif',
      description: 'Asah kemampuan berpikir kritis, pemecahan masalah, dan logika siswa dengan permainan interaktif seru.'
    },
    '/en/logic-educational-games': {
      lang: 'en',
      title: 'Logic, Problem-Solving & Computational Thinking Games | Papan Interaktif',
      description: 'Free browser-based logic puzzles, science reasoning, and computational thinking games for interactive whiteboards, IFPs, and classroom displays.'
    },
    '/game-edukasi-ifp': {
      lang: 'id',
      title: 'Game Edukasi IFP & Smartboard Kelas | Papan Interaktif',
      description: 'Koleksi game edukasi interaktif berbasis browser untuk layar sentuh Interactive Flat Panel (IFP), papan tulis interaktif, dan smartboard di kelas.'
    },
    '/en/educational-games-for-interactive-flat-panels': {
      lang: 'en',
      title: 'Interactive Whiteboard, Smartboard & IFP Educational Games | Papan Interaktif',
      description: 'Free browser-based educational games designed for classroom Interactive Flat Panels (IFP), interactive whiteboards (IWB), smartboards, and large touchscreens.'
    },
    '/jurnal-guru': {
      lang: 'id',
      title: 'Jurnal Guru — Panduan & Artikel Pembelajaran Interaktif | Papan Interaktif',
      description: 'Kumpulan artikel, panduan, dan inspirasi penggunaan teknologi interaktif IFP di kelas Kurikulum Merdeka.'
    },
    '/en/journal': {
      lang: 'en',
      title: 'Teacher Journal — Guides & Insights for Interactive Learning | Papan Interaktif',
      description: 'Articles and best practices for integrating Interactive Flat Panels, interactive whiteboards, and educational gamification in modern classrooms.'
    },
    '/panduan/memilih-game-edukasi-anak': {
      lang: 'id',
      title: 'Panduan Memilih Game Edukasi Anak yang Tepat | Papan Interaktif',
      description: 'Tips dan panduan bagi orang tua dan guru dalam memilih permainan edukatif yang aman dan bermanfaat sesuai usia anak.'
    },
    '/en/guides/choosing-educational-games-for-kids': {
      lang: 'en',
      title: 'Guide to Choosing Safe Educational Games for Kids | Papan Interaktif',
      description: 'Practical criteria for parents and early childhood teachers selecting age-appropriate touchscreen educational games for preschool, kindergarten, and early primary learners.'
    },
    '/panduan/penggunaan-ifp-papan-interaktif-digital': {
      lang: 'id',
      title: 'Panduan Penggunaan IFP Papan Interaktif Digital | Papan Interaktif',
      description: 'Panduan praktis mengoperasikan Interactive Flat Panel (IFP) untuk menciptakan suasana belajar interaktif di sekolah.'
    },
    '/en/guides/using-educational-games-on-interactive-flat-panels': {
      lang: 'en',
      title: 'Guide to Using Educational Games on Interactive Flat Panels | Papan Interaktif',
      description: 'A practical guide for teachers on leveraging IFP screens and smartboards for collaborative classroom activities.'
    },
    '/about': {
      lang: 'id',
      title: 'Tentang Kami - Profil Pengembang | Papan Interaktif',
      description: 'Papan Interaktif (MANDAI) adalah platform game edukasi interaktif untuk IFP, papan interaktif, dan PAUD–SMA yang dikembangkan oleh pendidik Deni Ranoptri, S.Pd., M.Pd.'
    },
    '/en/about': {
      lang: 'en',
      title: 'About MANDAI / Papan Interaktif — Educator-Built Classroom Games',
      description: 'Learn about MANDAI (Papan Interaktif), an educator-created platform of 50 free browser-based educational games for interactive whiteboards, IFPs, and classroom displays by Deni Ranoptri, S.Pd., M.Pd.'
    },
    '/contact': {
      lang: 'id',
      title: 'Hubungi Kami | Papan Interaktif',
      description: 'Hubungi pengembang Papan Interaktif (MANDAI) untuk pertanyaan, masukan guru, kolaborasi sekolah, atau melaporkan kendala teknis pada game edukasi kami.'
    },
    '/en/contact': {
      lang: 'en',
      title: 'Contact Us | MANDAI / Papan Interaktif',
      description: 'Contact the MANDAI / Papan Interaktif creator for teacher feedback, school collaboration, bug reports, or questions about our free interactive classroom games.'
    },
    '/privacy-policy': {
      lang: 'id',
      title: 'Kebijakan Privasi | Papan Interaktif',
      description: 'Dokumen Kebijakan Privasi Papan Interaktif menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data pengunjung situs web dan platform game edukasi anak kami.'
    },
    '/en/privacy-policy': {
      lang: 'en',
      title: 'Privacy Policy | MANDAI / Papan Interaktif',
      description: 'Read the Papan Interaktif (MANDAI) Privacy Policy explaining log files, cookies, third-party advertising notices, and children’s online privacy protection (COPPA).'
    }
  };

  if (hubGuideMeta[p]) {
    const info = hubGuideMeta[p];
    return {
      lang: info.lang,
      title: info.title,
      description: info.description,
      canonical: loc,
      image: ''
    };
  }

  // Fallback
  const pathTitle = p.split('/').filter(Boolean).pop() || '';
  const formattedTitle = pathTitle.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const isEn = p.startsWith('/en');

  return {
    lang: isEn ? 'en' : 'id',
    title: `${formattedTitle} | ${isEn ? 'Journal' : 'Papan Interaktif'}`,
    description: `Portal Papan Interaktif - ${formattedTitle}`,
    canonical: loc,
    image: ''
  };
}

// Curated, user-visible static internal anchors for authorized hub/guide routes (SEO-02B-W2) and targeted journal routes (SEO-03B)
const STATIC_ROUTE_LINKS = {
  '/game-edukasi-ifp': {
    heading: 'Tautan Utama Game Edukasi IFP & Panduan Kelas',
    ariaLabel: 'Navigasi Utama Game Edukasi IFP',
    summary: 'Koleksi game edukasi ini dirancang untuk papan tulis interaktif, smartboard, dan Interactive Flat Panel (IFP) di kelas. Dukungan sentuhan dan mode bermain berbeda pada setiap game; sebagian cocok dimainkan bergiliran, sedangkan beberapa game menyediakan mode kompetitif multi-pemain lokal sesuai deskripsi katalognya.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/jurnal-guru/game-ifp', label: 'Panduan Lengkap Guru: Game Edukasi IFP & Papan Interaktif Digital' },
      { href: '/panduan/penggunaan-ifp-papan-interaktif-digital', label: 'Panduan Menggunakan IFP di Kelas' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa, SOLO–SQUAD)' },
      { href: '/game/tarik-tambang', label: 'TARIK TAMBANG — Kuis Multimapel SD–SMP' },
      { href: '/game/nusaboard', label: 'NusaBoard — Peta Pikiran Interaktif' },
      { href: '/game/doodle', label: 'Doodle AI — Gambar & Tebak' },
      { href: '/game/adu-tarik-dino', label: 'Tarik Dino — Adu Tarik Tambang Kelas' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena' },
      { href: '/game/kata-gol', label: 'KATA GOL!' },
      { href: '/game/ketapel-sakti', label: 'KETAPEL SAKTI — Literasi, Numerasi & Latihan TKA' },
      { href: '/game/bee-english-arena', label: 'BEE ENGLISH ARENA — Kosakata Bahasa Inggris' },
      { href: '/game/banua-fruit-blast', label: 'Banua Fruit Blast — Tangkas Berhitung' },
      { href: '/game/si-pemanah', label: 'Si Pemanah — Hitung Cepat Matematika' },
      { href: '/game/space-war', label: 'Perang Antariksa — Duel Matematika Cepat' },
      { href: '/game/water-hero-junior', label: 'WATER HERO JUNIOR — Puzzle Logika Air Anak' },
      { href: '/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Balap Ayam Huruf, Angka & Buah' },
      { href: '/game-edukasi-anak', label: 'Koleksi 20 Game Edukasi Anak PAUD & TK' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Pemecahan Masalah' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Pembelajaran Kolaboratif & Mode Multiplayer IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Asesmen Formatif Menggunakan IFP' },
      { href: '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp', label: 'Jurnal Guru: Pembelajaran Matematika Interaktif di IFP' },
    ],
  },
  '/en/educational-games-for-interactive-flat-panels': {
    heading: 'Interactive Whiteboard, Smartboard & IFP Educational Games',
    ariaLabel: 'Interactive Whiteboard and IFP Games Navigation',
    summary: 'Browser-based educational games crafted by an educator for Interactive Flat Panels (IFP), Interactive Whiteboards (IWB), smartboards, and large classroom touchscreens. MANDAI is an independent web platform and is not affiliated with SMART Technologies, BenQ, ViewSonic, Promethean, or other display manufacturers. Touch behavior and local multiplayer modes (SOLO, DUEL, TRIO, SQUAD) depend on each game profile and browser hardware.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Flagship Guide: Interactive Whiteboard & Smartboard Games for Teachers' },
      { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Guide: Using Educational Games on Interactive Flat Panels' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids (Preschool, Kindergarten & Early Years)' },
      { href: '/en/logic-educational-games', label: 'Logic, Problem-Solving & Computational Thinking Games' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — The Magical River Adventure (8 Worlds, 15 Languages, SOLO–SQUAD)' },
      { href: '/en/game/nusaboard', label: 'NusaBoard — Interactive Mind Mapping & Whiteboard' },
      { href: '/en/game/doodle', label: 'Doodle AI — Draw & Guess' },
      { href: '/en/game/adu-tarik-dino', label: 'Dino Tug-of-War — Split-Screen Classroom Tug-of-War' },
      { href: '/en/game/puzzle', label: 'Image Jigsaw Puzzle — Upload Your Photo' },
      { href: '/en/game/banua-fruit-blast', label: 'Fruit Blast — Fast Math & Reflex' },
      { href: '/en/game/traditional', label: 'Lomba 17an — Virtual Indonesian Independence Games' },
      { href: '/en/game/sciencelink', label: 'SCIENCELINK — Science Logic Puzzle' },
      { href: '/en/game/wonder-math-arena', label: 'Wonder Math Arena — Elementary Math Arena (SOLO–SQUAD)' },
      { href: '/en/game/tarik-tambang', label: 'TARIK TAMBANG — Multi-Subject Classroom Tug-of-War' },
      { href: '/en/game/water-hero-junior', label: 'WATER HERO JUNIOR — Early Years Water Path Logic Puzzle' },
      { href: '/en/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Letters, Numbers & Fruit Racing' },
      { href: '/en/journal', label: 'Teacher Journal: Interactive Classroom Strategies' },
      { href: '/en/journal/formative-assessment-using-interactive-flat-panel', label: 'Formative Assessment Using Interactive Flat Panels' },
      { href: '/en/journal/collaborative-learning-using-interactive-flat-panel', label: 'Collaborative Learning Using Interactive Flat Panels' },
    ],
  },
  '/game-edukasi-anak': {
    heading: 'Pilihan 20 Game Edukasi Anak PAUD, TK & SD Kelas 1–3 serta Koleksi Terkait',
    ariaLabel: 'Navigasi Koleksi Game Edukasi Anak',
    summary: 'Koleksi lengkap 20 game Junior ramah anak untuk PAUD, TK, dan SD kelas 1–3 dalam tiga kelompok tematik: BAWAL JUNIOR & Water/Rescue Adventures (BAWAL JUNIOR, Water Hero Junior, Damkar, Ambulans, Color Link Junior), Chicken Racing Adventures (Chicken Race Junior dan JUNIOR RACE ACADEMY sebagai dua game balap berbeda), serta 13 eksplorasi Junior lainnya untuk literasi awal, numerasi, logika, visual, dan kreativitas.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Anak PAUD/TK' },
      { href: '/jurnal-guru/game-ifp', label: 'Panduan Lengkap Guru: Game IFP & Papan Interaktif Digital' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa, SOLO–SQUAD)' },
      { href: '/game/water-hero-junior', label: 'Water Hero Junior — Game Puzzle Edukasi Air Anak (6 Dunia)' },
      { href: '/game/chicken-race-junior', label: 'Chicken Race Junior — Game Balap Ayam Huruf, Angka & Buah' },
      { href: '/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY — Balapan Numerasi & Literasi PAUD–SD 3' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior — Bilangan & Berhitung Dasar' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Logika Jalur & Warna' },
      { href: '/game/belajar-angka', label: 'Lab Warna — Eksperimen Campur Warna Dasar' },
      { href: '/game/mewarnai', label: 'Sayuran — Mewarnai Digital & Pengenalan Sayur' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Asah Otak' },
      { href: '/jurnal-guru', label: 'Jurnal Guru & Strategi Pembelajaran IFP' },
      { href: '/game/adu-tarik-dino', label: 'Tarik Dino — Konsep Perbandingan Ukuran & Kekuatan' },
      { href: '/game/tatap-hap', label: 'Tatap Hap — Fokus Visual & Observasi Objek' },
      { href: '/game/cocok-logi', label: 'Cocok Logi — Puzzle Bentuk, Warna & Motorik Halus' },
      { href: '/game/mesin-koleksi', label: 'Mesin Gacha — Konsep Sebab-Akibat Sederhana' },
      { href: '/game/pendekar-balon', label: 'Pendekar Balon — Pengenalan Huruf Alfabet & Angka' },
      { href: '/game/detektif-cilik', label: 'Detektif — Cari Benda Tersembunyi & Kosakata' },
      { href: '/game/Aksi%20Ambulans', label: 'Ambulans — Logika Spasial & Pemecahan Masalah' },
      { href: '/game/Gass%20Damkar', label: 'Damkar — Koordinasi Visual & Motorik Anak' },
      { href: '/game/Jalur%20Huruf', label: 'Jalur Huruf — Latihan Tracing Menulis Huruf' },
      { href: '/game/Petualangan%20Satu%20Garis', label: 'Satu Garis — Alur Garis, Pola & Perencanaan Gerak' },
      { href: '/game/gabung-ceria', label: 'Gabung Ceria — Logika Ruang & Fisika Sederhana' },
      { href: '/game/dunia-hewan', label: 'Dunia Hewan — Pengetahuan Satwa & Makanan Hewan' },
    ],
  },
  '/en/educational-games-for-kids': {
    heading: '20 Free Educational Games for Preschool, Kindergarten & Early Years',
    ariaLabel: 'Educational Games for Kids Collection Navigation',
    summary: 'Explore 20 browser-based MANDAI Junior educational games designed for preschool, kindergarten, early years, and lower primary learners (ages 3–9) on interactive whiteboards, Interactive Flat Panels (IFP), tablets, and laptops. Featured spotlight: BAWAL JUNIOR (The Magical River Adventure) with 8 learning worlds, 3 age tiers (3–4, 4–5, 5–7), local SOLO/DUEL/TRIO/SQUAD modes, and 15 selectable in-game languages.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/guides/choosing-educational-games-for-kids', label: 'Guide: Choosing Safe Educational Games for Kids' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Teacher Guide: Interactive Whiteboard & Smartboard Games' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — The Magical River Adventure (8 Worlds, 15 In-Game Languages)' },
      { href: '/en/game/water-hero-junior', label: 'WATER HERO JUNIOR — Early Years Water Path Logic Puzzle (6 Worlds)' },
      { href: '/en/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Letters, Numbers & Fruit Racing' },
      { href: '/en/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY — Early Math & Literacy Race (DUEL & SQUAD)' },
      { href: '/en/game/basket-angka-junior', label: 'Basket Angka Junior — Counting & Number Sequence' },
      { href: '/en/game/color-link-junior', label: 'Color Link Junior — Color Path & Spatial Logic' },
      { href: '/en/game/belajar-angka', label: 'Lab Warna — Interactive Primary Color Mixing' },
      { href: '/en/game/mewarnai', label: 'Sayuran — Digital Vegetable Coloring & Creativity' },
      { href: '/en/game/adu-tarik-dino', label: 'Tarik Dino — Classroom Split-Screen Tug-of-War' },
      { href: '/en/game/tatap-hap', label: 'Tatap Hap — Visual Focus & Observation' },
      { href: '/en/game/cocok-logi', label: 'Cocok Logi — Shape & Color Matching Puzzle' },
      { href: '/en/game/mesin-koleksi', label: 'Mesin Gacha — Cause-and-Effect Discovery' },
      { href: '/en/game/pendekar-balon', label: 'Pendekar Balon — Alphabet & Number Pop' },
      { href: '/en/game/detektif-cilik', label: 'Detektif — Hidden Object & Vocabulary Search' },
      { href: '/en/game/Aksi%20Ambulans', label: 'Aksi Ambulans — Traffic & Spatial Route Puzzle' },
      { href: '/en/game/Gass%20Damkar', label: 'Gass Damkar — Fire Rescue Visual Coordination' },
      { href: '/en/game/Jalur%20Huruf', label: 'Jalur Huruf — Pre-Writing Alphabet Letter Tracing' },
      { href: '/en/game/Petualangan%20Satu%20Garis', label: 'Petualangan Satu Garis — Single-Line Path Planning' },
      { href: '/en/game/gabung-ceria', label: 'Gabung Ceria — Spatial Logic & Simple Physics' },
      { href: '/en/game/dunia-hewan', label: 'Dunia Hewan — Animals & Habitats Discovery' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Games Hub' },
      { href: '/en/logic-educational-games', label: 'Logic & Computational Thinking Games Hub' },
    ],
  },
  '/game-logika': {
    heading: 'Pilihan Game Logika, Berpikir Komputasional & Panduan Kelas Terkait',
    ariaLabel: 'Navigasi Koleksi Game Logika dan Berpikir Komputasional',
    summary: 'Koleksi game logika ini membantu siswa melatih penalaran logis, pengenalan pola, pemecahan masalah, berpikir komputasional, dan penyusunan urutan langkah pada game jalur yang mendukungnya. Tidak semua game logika mengajarkan coding, pemrograman, machine learning, atau kecerdasan artifisial; untuk latihan soal KKA dan Informatika tersedia HELI RESCUE, sementara Doodle AI dan AI Basketball memberikan pengalaman interaksi AI secara langsung.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game/sciencelink', label: 'SCIENCELINK' },
      { href: '/game/si-taktik', label: 'Si Taktik' },
      { href: '/game/puzzle', label: 'Puzzle Gambar' },
      { href: '/game/color-link-junior', label: 'Color Link Junior' },
      { href: '/game/water-hero-junior', label: 'WATER HERO JUNIOR — Puzzle Logika & Spasial Jalur Air' },
      { href: '/game/jejak-angka', label: 'Jejak Angka — Strategi Numerasi & Logika' },
      { href: '/game/cocok-logi', label: 'Cocok Logi' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
      { href: '/panduan/penggunaan-ifp-papan-interaktif-digital', label: 'Panduan Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp', label: 'Jurnal Guru: Pembelajaran Berbasis Masalah di IFP' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Kuis Lintas Mapel, Informatika & KKA' },
      { href: '/game/kancil', label: 'Jalan Kancil — Logika Jalur & Berpikir Komputasional' },
      { href: '/game/doodle', label: 'Doodle AI — Pengenalan Interaksi AI Gambar & Tebak' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Sensor Gerak Kamera & PJOK Interaktif' },
      { href: '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Literasi Digital Menggunakan IFP di Kelas' },
    ],
  },
  '/en/logic-educational-games': {
    heading: 'Logic, Problem-Solving & Computational Thinking Games for Classrooms',
    ariaLabel: 'Logic and Computational Thinking Games Navigation',
    summary: 'Free browser-based puzzles and strategic classroom games that build logical reasoning, pattern recognition, spatial sequencing, science inquiry, and foundational computational thinking on interactive whiteboards, IFPs, and laptops. Not every logic game teaches programming or machine learning; HELI RESCUE covers Informatics and AI concepts, while Doodle AI and AI Basketball demonstrate live AI interaction.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/game/sciencelink', label: 'SCIENCELINK — Science Logic & Concept Puzzle' },
      { href: '/en/game/si-taktik', label: 'Si Taktik — Number Line & Strategic Logic' },
      { href: '/en/game/puzzle', label: 'Photo Jigsaw Puzzle — Pattern & Visual Assembly' },
      { href: '/en/game/water-hero-junior', label: 'WATER HERO JUNIOR — Water Path Spatial Logic' },
      { href: '/en/game/color-link-junior', label: 'Color Link Junior — Color Path Reasoning' },
      { href: '/en/game/jejak-angka', label: 'Jejak Angka — Numeracy Strategy & Logic' },
      { href: '/en/game/helirescue', label: 'HELI RESCUE — Multi-Subject Quiz & Informatics/AI' },
      { href: '/en/game/kancil', label: 'Jalan Kancil — Path Sequencing & Computational Thinking' },
      { href: '/en/game/doodle', label: 'Doodle AI — Live Drawing Recognition Demo' },
      { href: '/en/game/ai-basketball', label: 'AI Basketball — Camera Motion & Touch Interaction' },
      { href: '/en/game/cocok-logi', label: 'Cocok Logi — Early Shape & Pattern Matching' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Games Hub' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids Hub' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Flagship Guide: Interactive Whiteboard Games for Teachers' },
      { href: '/en/journal/problem-based-learning-using-interactive-flat-panel', label: 'Problem-Based Learning Using Interactive Flat Panels' },
    ],
  },
  '/panduan/penggunaan-ifp-papan-interaktif-digital': {
    heading: 'Game IFP & Referensi Guru Terkait',
    ariaLabel: 'Navigasi Referensi Panduan IFP',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/jurnal-guru/game-ifp', label: 'Panduan Lengkap Guru: Game IFP & Papan Interaktif Digital' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP & Papan Interaktif' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib' },
      { href: '/game/nusaboard', label: 'NusaBoard' },
      { href: '/game/adu-tarik-dino', label: 'Tarik Dino' },
      { href: '/game-logika', label: 'Koleksi Game Logika' },
      { href: '/game/gebuk-guling-matematika', label: 'Gebuk Guling Matematika' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena' },
      { href: '/game/kata-gol', label: 'KATA GOL!' },
      { href: '/game/martabak-pecahan', label: 'Martabak Pecahan' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp', label: 'Pembelajaran Matematika Interaktif Menggunakan IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi 20 Game Edukasi Anak PAUD & TK' },
    ],
  },
  '/en/guides/using-educational-games-on-interactive-flat-panels': {
    heading: 'Recommended English Interactive Whiteboard & IFP Games & Guides',
    ariaLabel: 'English IFP Classroom Guide Navigation',
    summary: 'Practical classroom setup and facilitation tips for running browser-based educational games on Interactive Flat Panels (IFP), interactive whiteboards (IWB), and smartboards. Covers rotation timing, local multiplayer modes (SOLO, DUEL, TRIO, SQUAD), and hardware-independent browser checks.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Flagship Guide: Interactive Whiteboard & Smartboard Games' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Games Collection' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids' },
      { href: '/en/logic-educational-games', label: 'Logic & Computational Thinking Games' },
      { href: '/en/guides/choosing-educational-games-for-kids', label: 'Guide: Choosing Safe Educational Games for Kids' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — The Magical River Adventure' },
      { href: '/en/game/adu-tarik-dino', label: 'Tarik Dino (Classroom Split-Screen Tug-of-War)' },
      { href: '/en/game/nusaboard', label: 'NusaBoard (Interactive Mind Mapping)' },
      { href: '/en/game/doodle', label: 'Doodle AI (Draw & Guess)' },
      { href: '/en/game/sciencelink', label: 'SCIENCELINK (Science Logic)' },
      { href: '/en/journal/formative-assessment-using-interactive-flat-panel', label: 'Formative Assessment Using IFP' },
      { href: '/en/journal/gamification-using-interactive-flat-panel', label: 'Gamification Using IFP' },
      { href: '/en/journal', label: 'English Teacher Journal' },
    ],
  },
  '/en/guides/choosing-educational-games-for-kids': {
    heading: 'Practical Guide to Choosing Safe Educational Games for Preschool, Kindergarten & Early Primary Kids',
    ariaLabel: 'English Guide to Choosing Educational Games for Kids Navigation',
    summary: 'Practical criteria for parents and early childhood educators selecting age-appropriate touchscreen educational games (ages 3–9). Covers developmental stages, fine motor tracing, color & shape recognition, early literacy and numeracy, screen-time pacing, and mapping all 20 MANDAI Junior games including BAWAL JUNIOR (8 worlds, 15 in-game languages).',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/educational-games-for-kids', label: 'Explore All 20 Educational Games for Kids' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Teacher Guide: Interactive Whiteboard & Smartboard Games' },
      { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Guide: Using Educational Games on Interactive Flat Panels' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — 8 Learning Worlds (Ages 3–7, 15 In-Game Languages)' },
      { href: '/en/game/water-hero-junior', label: 'WATER HERO JUNIOR — Water Path Spatial Logic (Ages 3–6)' },
      { href: '/en/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Letters, Numbers & Fruit Racing' },
      { href: '/en/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY — Early Math & Literacy Race' },
      { href: '/en/game/Jalur%20Huruf', label: 'Jalur Huruf — Pre-Writing Letter Tracing' },
      { href: '/en/game/Petualangan%20Satu%20Garis', label: 'Petualangan Satu Garis — Single-Line Path Planning' },
      { href: '/en/game/basket-angka-junior', label: 'Basket Angka Junior — Counting & Number Sequence' },
      { href: '/en/game/color-link-junior', label: 'Color Link Junior — Color Path & Logic' },
      { href: '/en/game/mewarnai', label: 'Sayuran — Digital Coloring & Vegetable Recognition' },
      { href: '/en/game/belajar-angka', label: 'Lab Warna — Primary Color Mixing Experiment' },
      { href: '/en/journal', label: 'English Teacher Journal' },
    ],
  },
  '/en/about': {
    heading: 'About MANDAI / Papan Interaktif — Educator-Built Classroom Games',
    ariaLabel: 'About MANDAI Navigation',
    summary: 'MANDAI (Papan Interaktif) is an educator-created platform of 50 free browser-based educational games and interactive learning media designed by Deni Ranoptri, S.Pd., M.Pd. from South Kalimantan, Borneo, Indonesia ("From Borneo, Inspiring the World."). Built for interactive whiteboards, Interactive Flat Panels (IFP), smartboards, laptops, and tablets with zero account barriers.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Educational Games' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids (Preschool & Kindergarten)' },
      { href: '/en/logic-educational-games', label: 'Logic & Computational Thinking Games' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Flagship Guide: Interactive Whiteboard Games for Teachers' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — Featured Early Years Game' },
      { href: '/en/journal', label: 'Teacher Journal (English)' },
      { href: '/en/contact', label: 'Contact MANDAI / Papan Interaktif' },
      { href: '/en/privacy-policy', label: 'Privacy Policy' },
    ],
  },
  '/en/contact': {
    heading: 'Contact MANDAI / Papan Interaktif',
    ariaLabel: 'Contact MANDAI Navigation',
    summary: 'Reach the educator behind MANDAI / Papan Interaktif for classroom feedback, school partnerships, technical bug reports, or questions about our 50 free browser-based interactive educational games for interactive whiteboards, IFPs, and student devices.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/about', label: 'About MANDAI / Papan Interaktif' },
      { href: '/en/privacy-policy', label: 'Privacy Policy' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Games Hub' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids Hub' },
      { href: '/en/journal', label: 'Teacher Journal (English)' },
    ],
  },
  '/en/privacy-policy': {
    heading: 'Privacy Policy — MANDAI / Papan Interaktif',
    ariaLabel: 'Privacy Policy Navigation',
    summary: 'Official Privacy Policy for Papan Interaktif (MANDAI) detailing server log practices, browser cookies, third-party advertising disclosures, no-login classroom access, and children’s online privacy protection (COPPA) standards for teachers, parents, and students.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/about', label: 'About MANDAI / Papan Interaktif' },
      { href: '/en/contact', label: 'Contact Us' },
      { href: '/en/guides/choosing-educational-games-for-kids', label: 'Guide: Choosing Safe Educational Games for Kids' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids' },
    ],
  },
  '/en/journal': {
    heading: 'Teacher Journal — Interactive Whiteboard, Smartboard & IFP Classroom Guides',
    ariaLabel: 'English Teacher Journal Navigation',
    summary: 'Practical educator guides on integrating interactive whiteboards (IWB), smartboards, and Interactive Flat Panels (IFP) into preschool, primary, elementary, and secondary classrooms. Includes our flagship Interactive Whiteboard Games guide, formative assessment workflows, collaborative local multiplayer strategies, and 19 bilingual teacher articles.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif (MANDAI)' },
      { href: '/en/journal/interactive-whiteboard-games', label: 'Flagship Guide: Interactive Whiteboard & Smartboard Games for Teachers' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Whiteboard & IFP Games Collection' },
      { href: '/en/educational-games-for-kids', label: '20 Educational Games for Kids' },
      { href: '/en/logic-educational-games', label: 'Logic & Computational Thinking Games' },
      { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Guide: Using Educational Games on Interactive Flat Panels' },
      { href: '/en/guides/choosing-educational-games-for-kids', label: 'Guide: Choosing Safe Educational Games for Kids' },
      { href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — Featured Early Years Game' },
      { href: '/en/journal/formative-assessment-using-interactive-flat-panel', label: 'Formative Assessment Using Interactive Flat Panels' },
      { href: '/en/journal/collaborative-learning-using-interactive-flat-panel', label: 'Collaborative Learning Using Interactive Flat Panels' },
      { href: '/en/journal/gamification-using-interactive-flat-panel', label: 'Gamification Using Interactive Flat Panels' },
    ],
  },
  '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas': {
    heading: 'Game Edukasi Multiplayer Terdokumentasi (Duel, Trio, Squad & Split-Screen)',
    ariaLabel: 'Navigasi Game Multiplayer dan Referensi Pembelajaran Kolaboratif',
    summary: 'Tujuh game berikut mendokumentasikan mode multi-pemain lokal (Duel 2 pemain, split-screen, Trio, hingga Squad 4 pemain) pada katalog portal Papan Interaktif. Guru disarankan mencoba kesesuaian layar di perangkat IFP kelas sebelum pembelajaran dimulai.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/jurnal-guru', label: 'Jurnal Guru & Strategi IFP' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA (Duel 2 Pemain)' },
      { href: '/game/adu-tarik-dino', label: 'Tarik Dino (Split-Screen Duel)' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena (Solo, Duel Split-Screen, Trio & Squad)' },
      { href: '/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY (Duel 2 Pemain & Squad 4 Pemain)' },
      { href: '/game/kata-gol', label: 'KATA GOL! (Solo, Duel, Trio & Squad)' },
      { href: '/game/bee-english-arena', label: 'BEE ENGLISH ARENA (Solo, Duel, Trio & Squad)' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior (Solo, Duel, Trio & Squad)' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp': {
    heading: 'Pemetaan Game Matematika & Numerasi Berdasarkan Topik dan Audiens',
    ariaLabel: 'Navigasi Game Matematika dan Referensi Numerasi IFP',
    summary: 'Pemetaan game matematika berdasarkan topik terdokumentasi (bilangan dasar, operasi hitung, pecahan, garis bilangan, bangun datar, bangun ruang 3D, pembagian porogapit, dan matriks numerasi) serta rentang audiens katalog. Label audiens luas SD–SMA merupakan rekomendasi latihan umum dan bukan bukti cakupan menyeluruh seluruh materi setiap tingkat kelas.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/jurnal-guru', label: 'Jurnal Guru & Strategi IFP' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior (PAUD/TK & SD 1–3)' },
      { href: '/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY (PAUD/TK & SD 1–3)' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena (17 Materi Numerasi SD 1–6)' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA (Operasi Hitung SD 1–6)' },
      { href: '/game/martabak-pecahan', label: 'Martabak Pecahan (Konsep Pecahan)' },
      { href: '/game/si-taktik', label: 'Si Taktik (Garis Bilangan & Logika Matematika)' },
      { href: '/game/geo-squad', label: 'Geo Squad (Bangun Datar & Geometri)' },
      { href: '/game/ruang-io', label: 'Ruang.io (Bangun Ruang & Spasial 3D)' },
      { href: '/game/porogapit-arena', label: 'Porogapit Arena (Pembagian Bersusun)' },
      { href: '/game/numeriq-math', label: 'NUMERIQ Math (Aritmetika & Matriks Numerasi)' },
      { href: '/game/math-domino-arena', label: 'Math Domino Arena (Penalaran & Strategi Numerasi)' },
      { href: '/game/jejak-angka', label: 'Jejak Angka (Ketelitian Berhitung & Logika)' },
    ],
  },
  '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas': {
    heading: 'Contoh Game Edukasi untuk Alur Cek Pemahaman Guru di Kelas',
    ariaLabel: 'Navigasi Game dan Panduan Asesmen Formatif IFP',
    summary: 'Contoh alur fasilitasi guru menggunakan game edukasi untuk mengamati pemahaman literasi, numerasi, struktur kalimat, IPA, dan peta konsep di layar IFP. Strategi ini merupakan panduan observasi kelas oleh guru dan bukan fitur laporan nilai otomatis atau ekspor analitik bawaan game.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/jurnal-guru', label: 'Jurnal Guru & Strategi IFP' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/panduan/penggunaan-ifp-papan-interaktif-digital', label: 'Panduan Penggunaan IFP di Kelas' },
      { href: '/game/ketapel-sakti', label: 'KETAPEL SAKTI (Literasi, Numerasi, Logika & Latihan TKA)' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena (Cek Numerasi SD)' },
      { href: '/game/martabak-pecahan', label: 'Martabak Pecahan (Cek Konsep Pecahan)' },
      { href: '/game/kata-gol', label: 'KATA GOL! (Cek Struktur Kalimat SPOK)' },
      { href: '/game/bee-english-arena', label: 'BEE ENGLISH ARENA (Cek Kosakata Bahasa Inggris)' },
      { href: '/game/sciencelink', label: 'SCIENCELINK (Cek Penalaran Konsep IPA)' },
      { href: '/game/nusaboard', label: 'NusaBoard (Peta Konsep & Exit Ticket Visual)' },
    ],
  },
  '/en/journal/formative-assessment-using-interactive-flat-panel': {
    heading: 'Published English Interactive Flat Panel Games for Classroom Checks',
    ariaLabel: 'English Interactive Flat Panel Games and Teacher Resources',
    summary: 'Practical teacher-led classroom workflows using the seven published English Interactive Flat Panel game pages for live observation, quick concept checks, and visual exit tickets rather than automated gradebooks or score exports.',
    links: [
      { href: '/en/', label: 'Home — Papan Interaktif' },
      { href: '/en/journal', label: 'English Teacher Journal' },
      { href: '/en/educational-games-for-interactive-flat-panels', label: 'Interactive Flat Panel Educational Games Collection' },
      { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Guide: Using Educational Games on Interactive Flat Panels' },
      { href: '/en/game/nusaboard', label: 'NusaBoard — Concept Mapping & Visual Exit Tickets' },
      { href: '/en/game/doodle', label: 'Doodle AI — Draw & Guess Vocabulary Check' },
      { href: '/en/game/sciencelink', label: 'SCIENCELINK — Science Logic Warm-Up' },
      { href: '/en/game/banua-fruit-blast', label: 'Banua Fruit Blast — Fast Mental Math Check' },
      { href: '/en/game/adu-tarik-dino', label: 'Tarik Dino — Local Split-Screen Classroom Check' },
      { href: '/en/game/puzzle', label: 'Photo Puzzle — Group Pattern Recognition' },
      { href: '/en/game/traditional', label: 'Traditional Games — Classroom Brain Break' },
      { href: '/en/journal/diagnostic-assessment-using-interactive-flat-panel', label: 'Diagnostic Assessment Using Interactive Flat Panel' },
      { href: '/en/journal/reflective-learning-using-interactive-flat-panel', label: 'Reflective Learning Using Interactive Flat Panel' },
    ],
  },
  '/game/mancing-kata': {
    heading: 'Cakupan Edukasi Lintas Mata Pelajaran & Tautan Kelas',
    ariaLabel: 'Navigasi Edukasi Terkait Mancing Kata',
    summary: 'Mancing Kata mendukung latihan lintas mata pelajaran — bukan hanya Bahasa Indonesia. Menu aplikasi memuat pilihan konten untuk TK & SD Kelas Rendah, SD Kelas 1–3 (Fase A), SD Kelas 4–6 (Fase B–C), hingga jenjang SMP, mencakup Pendidikan Pancasila, Bahasa Indonesia, Matematika dasar, IPAS, PJOK, Seni & Budaya, PAI & Budi Pekerti, dan Bahasa Inggris, dengan mode Solo, Duel (2 Pemain), Trio, serta dukungan soal custom oleh guru.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Kuis Lintas Mapel & KKA' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Pembelajaran Kolaboratif & Mode Multiplayer IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/game/helirescue': {
    heading: 'Cakupan Edukasi Lintas Mapel, KKA & Tautan Kelas',
    ariaLabel: 'Navigasi Edukasi Terkait Heli Rescue',
    summary: 'HELI RESCUE menggabungkan misi penyelamatan hutan dengan bank soal terstruktur lintas 13 mata pelajaran untuk jenjang SD (Fase B–C), SMP (Fase D), dan SMA (Fase E–F), mencakup Matematika, Bahasa Indonesia, Pendidikan Pancasila, PJOK, Seni Budaya, IPA, IPS, IPAS, Biologi, Fisika, Bahasa Inggris, Informatika, serta Koding dan Kecerdasan Artifisial (KKA) melalui tantangan identifikasi, perhitungan, urutan, dan multi-target.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Berpikir Komputasional' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mata Pelajaran' },
      { href: '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Literasi Digital Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/game/ai-basketball': {
    heading: 'Relevansi PJOK, Sensor Kamera & Tautan Kelas',
    ariaLabel: 'Navigasi Edukasi Terkait AI Basketball',
    summary: 'AI Basketball (Basket Motion Arena) mendukung interaksi deteksi gerak tangan dan tubuh via kamera perangkat (berbasis MediaPipe) serta kontrol sentuh alternatif dengan mode Latihan, Challenge, dan VS. Cocok untuk pemanasan aktif PJOK di kelas, koordinasi motorik kasar, dan jeda gerak di depan IFP berkamera; akurasi sensor bergantung pada pencahayaan serta posisi perangkat dan bukan alat asesmen kebugaran fisik formal.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Pengenalan Interaksi AI' },
      { href: '/game/traditional', label: 'Lomba 17an — Aktivitas Kelas Bertema Budaya' },
      { href: '/game/doodle', label: 'Doodle AI — Pengenalan Interaksi AI Gambar & Tebak' },
      { href: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Aktivitas Pembelajaran Interaktif di IFP' },
    ],
  },
  '/game/traditional': {
    heading: 'Konteks Budaya Indonesia & Aktivitas Kelas Virtual',
    ariaLabel: 'Navigasi Edukasi Terkait Lomba 17an',
    summary: 'Lomba 17an menyajikan permainan interaktif bertema perayaan tradisional 17 Agustus untuk siswa SD, SMP, dan SMA melalui aplikasi web tersemat. Cocok untuk pengenalan nilai budaya lokal, sportivitas, kerja sama kelompok, dan ice breaking kelas di layar IFP. Permainan virtual ini bersifat pengenalan budaya serta aktivitas layar interaktif, bukan pengganti lomba atau aktivitas olahraga fisik di lapangan.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA — Duel Berhitung Tema 17 Agustus' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Aktivitas Gerak PJOK Interaktif' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Pembelajaran Kolaboratif di IFP' },
      { href: '/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp', label: 'Jurnal Guru: Pembelajaran Sosial Emosional di IFP' },
    ],
  },
  '/game/chicken-race-junior': {
    heading: 'Petualangan Festival Balap Ayam Edukasi Anak & Game Terkait',
    ariaLabel: 'Navigasi Edukasi Terkait Chicken Race Junior',
    summary: 'Chicken Race Junior adalah game balap ayam edukatif anak untuk PAUD, TK, dan SD kelas rendah dengan festival 180 detik melintasi lima zona kampung melalui Kampung Huruf, Kampung Angka, dan Kampung Buah. Mendukung mode SOLO, DUEL, TRIO, SQUAD, suara pembaca soal, serta 15 bahasa antarmuka untuk mengasah literasi, numerasi, kosakata, pengenalan visual, dan pemecahan masalah awal.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-edukasi-anak', label: 'Koleksi 20 Game Edukasi Anak (PAUD, TK & SD 1–3)' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa)' },
      { href: '/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY — Balap Matematika, Hitung & Kata' },
      { href: '/game/water-hero-junior', label: 'Water Hero Junior — Puzzle Edukasi Air Anak' },
      { href: '/game/pendekar-balon', label: 'Pendekar Balon — Pengenalan Huruf & Angka' },
      { href: '/game/Jalur%20Huruf', label: 'Jalur Huruf — Latihan Tracing Menulis Huruf' },
      { href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Edukasi Anak PAUD/TK' },
    ],
  },
  '/game/water-hero-junior': {
    heading: 'Petualangan Puzzle Jalur Air Anak & Game Penyelamatan Terkait',
    ariaLabel: 'Navigasi Edukasi Terkait Water Hero Junior',
    summary: 'Water Hero Junior mengajak anak PAUD, TK, dan SD kelas rendah menghubungkan jalur air di enam dunia petualangan dengan tiga tingkat usia (3–4, 4–5, dan 5–6 tahun), mode SOLO, DUEL, TRIO, SQUAD, gaya Gotong Royong, Mode Guru, serta 15 bahasa antarmuka untuk mengasah berpikir logis, penalaran spasial, pengenalan visual, pemecahan masalah dasar, serta kesadaran air dan lingkungan.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game-edukasi-anak', label: 'Koleksi 20 Game Edukasi Anak (PAUD, TK & SD 1–3)' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa)' },
      { href: '/game/Gass%20Damkar', label: 'Damkar (Gass Damkar) — Koordinasi Gerak & Keselamatan' },
      { href: '/game/Aksi%20Ambulans', label: 'Ambulans (Aksi Ambulans) — Puzzle Logika Lalu Lintas' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Puzzle Logika Jalur Warna' },
      { href: '/game/chicken-race-junior', label: 'Chicken Race Junior — Balap Ayam Huruf, Angka & Buah' },
      { href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Edukasi Anak PAUD/TK' },
    ],
  },
  '/jurnal-guru': {
    heading: 'Panduan Unggulan Game IFP, Lintas Mata Pelajaran & Tema Mapel Lain',
    ariaLabel: 'Navigasi Game Edukasi Lintas Mata Pelajaran di Jurnal Guru',
    summary: 'Jelajahi panduan unggulan Game IFP & Papan Interaktif Digital untuk guru, permainan interaktif lintas mapel, Seni Rupa, PJOK, Pendidikan Pancasila & budaya Indonesia, Koding & Kecerdasan Artifisial (KKA), Pendidikan Agama Islam (PAI), serta 20 game Junior PAUD/TK dan SD awal termasuk BAWAL JUNIOR.',
    links: [
      { href: '/jurnal-guru/game-ifp', label: 'Panduan Unggulan: Game Edukasi IFP untuk Papan Interaktif Digital bagi Guru' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa)' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mata Pelajaran' },
      { href: '/game/helirescue', label: 'Heli Rescue — Tantangan Edukasi Multi-Mapel' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Aktivitas PJOK Interaktif' },
      { href: '/game/traditional', label: 'Game Tradisional — Budaya dan Aktivitas Kelas' },
      { href: '/game-logika', label: 'Game Logika — Berpikir Komputasional dan KKA' },
      { href: '/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp', label: 'Seni Rupa & Kreativitas — Pembelajaran Visual, Doodle AI & Lab Warna' },
      { href: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas', label: 'PJOK & Aktivitas Gerak — AI Basketball, Lomba 17an & Heli Rescue' },
      { href: '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp', label: 'Pendidikan Pancasila & Budaya — Gotong Royong & Pembelajaran Kooperatif' },
      { href: '/jurnal-guru/pembelajaran-steam-menggunakan-ifp', label: 'KKA & STEAM — Berpikir Komputasional, Seni & Geometri di IFP' },
      { href: '/game/tanzib', label: 'PAI — Tanzib (Logika & Pengetahuan Dasar Agama Islam)' },
      { href: '/game/celestial-weaver', label: 'PAI — Celestial Weaver (Susun Ayat Al-Qur’an)' },
      { href: '/game-edukasi-anak', label: 'PAUD/TK & SD Awal — Koleksi 20 Game Junior' },
      { href: '/panduan/memilih-game-edukasi-anak', label: 'PAUD/TK & SD Awal — Panduan Memilih Game Edukasi Anak' },
      { href: '/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp', label: 'Panduan: Game Seni Rupa Interaktif Menggunakan IFP untuk SD' },
      { href: '/jurnal-guru/game-pjok-interaktif-menggunakan-ifp', label: 'Panduan: Game PJOK Interaktif Menggunakan IFP untuk Aktivitas Kelas' },
      { href: '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp', label: 'Panduan: Game Pendidikan Pancasila Interaktif Menggunakan IFP' },
      { href: '/jurnal-guru/game-koding-kecerdasan-artifisial-ifp', label: 'Panduan: Game Koding dan Kecerdasan Artifisial (KKA) Menggunakan IFP' },
      { href: '/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp', label: 'Panduan: Game Pendidikan Agama Islam Interaktif Menggunakan IFP' },
    ],
  },
  '/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas': {
    heading: 'Rekomendasi Game IPA & IPAS Interaktif untuk Kelas IFP',
    ariaLabel: 'Navigasi Game IPA & IPAS Terkait Artikel Jurnal Guru',
    summary: 'Perkuat observasi sains, klasifikasi makhluk hidup, dan review konsep IPAS/IPA dalam pembelajaran menggunakan papan interaktif melalui SCIENCELINK, Rimba Pedia, Dunia Hewan, HELI RESCUE (bank soal IPAS, IPA, Biologi, Fisika), serta Mancing Kata (lintas mapel termasuk IPAS dengan soal custom guru). Gunakan observasi guru atas argumen siswa sebagai asesmen formatif berbasis game.',
    links: [
      { href: '/game/sciencelink', label: 'SCIENCELINK — Puzzle Penalaran Konsep IPA SD–SMP' },
      { href: '/game/rimba-pedia', label: 'Rimba Pedia — Eksplorasi Fakta Satwa & Klasifikasi' },
      { href: '/game/dunia-hewan', label: 'Dunia Hewan — Pengenalan Satwa PAUD & SD Awal' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Kuis IPAS, IPA, Biologi & Fisika' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mapel & Soal Custom Guru' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Penalaran' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Panduan Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas': {
    heading: 'Pilihan Game Edukasi untuk Aktivitas Cepat Bahasa Indonesia di IFP',
    ariaLabel: 'Navigasi Game Aktivitas Bahasa Indonesia di IFP',
    summary: 'Variasikan pemanasan kosakata, penyusunan kalimat SPOK, dan kerja sama kelompok di papan interaktif melalui KATA GOL!, Jagoan Kata, dan Mancing Kata (mode Solo, Duel, Trio, serta input kosakata custom guru untuk game Bahasa Indonesia SD hingga SMP).',
    links: [
      { href: '/game/kata-gol', label: 'KATA GOL! — Susun Kalimat SPOK SD–SMA' },
      { href: '/game/jagoan-kata', label: 'Jagoan Kata — Latihan Kosakata & Pemahaman Bahasa' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Mode Solo, Duel, Trio & Soal Custom' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp', label: 'Panduan Pembelajaran Bahasa Indonesia Interaktif Menggunakan IFP' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Pembelajaran Kolaboratif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp': {
    heading: 'Integrasi Game Literasi & Cek Pemahaman Bahasa Indonesia di Papan Interaktif',
    ariaLabel: 'Navigasi Game Pembelajaran Bahasa Indonesia di IFP',
    summary: 'Integrasikan KATA GOL! (struktur SPOK), Jagoan Kata (kosakata), Mancing Kata (lintas mapel termasuk Bahasa Indonesia & soal custom), HELI RESCUE (bank soal Bahasa Indonesia SD–SMA), dan NusaBoard (peta gagasan teks) untuk mendukung pembelajaran literasi dan asesmen formatif berbasis observasi guru.',
    links: [
      { href: '/game/kata-gol', label: 'KATA GOL! — Latihan Struktur Kalimat SPOK' },
      { href: '/game/jagoan-kata', label: 'Jagoan Kata — Pengayaan Kosakata Bahasa Indonesia' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mapel & Soal Custom Guru' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Bahasa Indonesia SD–SMA' },
      { href: '/game/nusaboard', label: 'NusaBoard — Papan Kolaboratif Analisis Teks' },
      { href: '/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas', label: 'Ide Aktivitas Bahasa Indonesia Interaktif di IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp': {
    heading: 'Rekomendasi Game Bahasa Inggris Interaktif untuk Kelas IFP',
    ariaLabel: 'Navigasi Game Bahasa Inggris Interaktif di IFP',
    summary: 'Perkuat latihan vocabulary, grammar, dan keterampilan membaca dalam kelas Bahasa Inggris menggunakan IFP melalui BEE ENGLISH ARENA, Mancing Kata (pilihan kategori Bahasa Inggris & input vocabulary custom guru), serta HELI RESCUE (bank soal Bahasa Inggris SD–SMA). Gunakan pengamatan pelafalan dan respons siswa sebagai asesmen formatif kelas.',
    links: [
      { href: '/game/bee-english-arena', label: 'BEE ENGLISH ARENA — Game Bahasa Inggris Interaktif SD–SMP' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Latihan Vocabulary & Soal Custom Guru' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Kuis Bahasa Inggris SD–SMA' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Pembelajaran Kolaboratif Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas': {
    heading: 'Rekomendasi Game IPS Interaktif untuk Aktivitas Kelas IFP',
    ariaLabel: 'Navigasi Game Aktivitas IPS Interaktif di IFP',
    summary: 'Padukan eksplorasi peta dan diskusi sosial-budaya dengan game edukasi yang relevan di layar IFP: TARIK TAMBANG (kuis multimapel IPS & Pancasila SD–SMP), HELI RESCUE (bank soal IPS, IPAS, Pendidikan Pancasila), Mancing Kata (IPAS, Pancasila, serta kategori SMP IPS/Sejarah/Ekonomi dengan soal custom), Lomba 17an (pemantik budaya lokal virtual), dan NusaBoard untuk papan kerja kolaboratif.',
    links: [
      { href: '/game/tarik-tambang', label: 'TARIK TAMBANG — Kuis Multimapel IPS & Pancasila SD–SMP' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Kuis IPS, IPAS & Pendidikan Pancasila' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mapel IPAS, IPS & Sejarah' },
      { href: '/game/traditional', label: 'Lomba 17an — Aktivitas Virtual Tema Budaya Indonesia' },
      { href: '/game/nusaboard', label: 'NusaBoard — Papan Kolaboratif Peta Konsep & Lini Masa' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp', label: 'Panduan Pembelajaran IPS Interaktif Menggunakan IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp': {
    heading: 'Integrasi Game IPS Interaktif & Cek Pemahaman Sosial di IFP',
    ariaLabel: 'Navigasi Game Pembelajaran IPS Interaktif di IFP',
    summary: 'Dukung pembelajaran IPS interaktif di kelas SD hingga SMA dengan HELI RESCUE (IPS, IPAS, Pendidikan Pancasila), Mancing Kata (materi sosial lintas jenjang & soal custom istilah geografi/sejarah), Lomba 17an (pengenalan nilai budaya Indonesia secara virtual), serta NusaBoard untuk analisis sebab-akibat dan asesmen formatif berbasis observasi guru.',
    links: [
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal IPS, IPAS & Pancasila' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Lintas Mapel IPS, Sejarah & Ekonomi' },
      { href: '/game/traditional', label: 'Lomba 17an — Konteks Budaya Indonesia Virtual' },
      { href: '/game/nusaboard', label: 'NusaBoard — Pemetaan Fenomena Sosial Kolaboratif' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas', label: 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas': {
    heading: 'Rekomendasi Game Literasi Digital & Berpikir Komputasional di IFP',
    ariaLabel: 'Navigasi Game Literasi Digital & Berpikir Komputasional di IFP',
    summary: 'Perkaya literasi digital di IFP dengan game pemecahan masalah dan pengenalan interaksi AI: HELI RESCUE (soal Informatika & KKA), Jalan Kancil dan Color Link Junior (fondasi berpikir komputasional, bukan kurikulum koding otomatis), Doodle AI (demonstrasi pengenalan gambar TensorFlow.js MobileNet), serta AI Basketball (pemantik diskusi sensor kamera AI & privasi).',
    links: [
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Informatika & KKA' },
      { href: '/game/kancil', label: 'Jalan Kancil — Puzzle Berpikir Komputasional Solo/Duel/Squad' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Puzzle Pengenalan Pola Spasial' },
      { href: '/game/doodle', label: 'Doodle AI — Demonstrasi Pengenalan Gambar AI' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Eksplorasi Sensor Kamera AI & Kontrol Sentuh' },
      { href: '/game-logika', label: 'Koleksi Game Logika & KKA' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp', label: 'Pembelajaran Berbasis Masalah Menggunakan IFP' },
    ],
  },
  '/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp': {
    heading: 'Rekomendasi Game Edukasi IFP untuk Kolaborasi, Sportivitas & Refleksi PSE',
    ariaLabel: 'Navigasi Game Pembelajaran Sosial Emosional di IFP',
    summary: 'Latih kerja sama kelompok, komunikasi sehat, sportivitas menang-kalah, jeda gerak, dan refleksi emosi di IFP melalui Lomba 17an (tema kebersamaan virtual), AI Basketball (active brain break kamera/sentuh), Mancing Kata (mode Duel/Trio), Jalan Kancil (regulasi emosi saat gagal di mode Duel/Squad), dan NusaBoard (check-in emosi visual).',
    links: [
      { href: '/game/traditional', label: 'Lomba 17an — Kebersamaan & Sportivitas Kelas Virtual' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Active Brain Break Gerak & Fokus' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Komunikasi & Giliran Mode Duel/Trio' },
      { href: '/game/kancil', label: 'Jalan Kancil — Kolaborasi & Regulasi Emosi Mode Duel/Squad' },
      { href: '/game/nusaboard', label: 'NusaBoard — Papan Check-In Emosi & Apresiasi Kelas' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-logika', label: 'Koleksi Game Logika' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Pembelajaran Kolaboratif Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas', label: 'Refleksi Pembelajaran Menggunakan IFP di Kelas' },
    ],
  },
  '/panduan/memilih-game-edukasi-anak': {
    heading: 'Peta Rekomendasi 20 Game Junior untuk PAUD, TK & SD Kelas 1–3',
    ariaLabel: 'Navigasi Rekomendasi Game Junior PAUD dan TK',
    summary: 'Panduan memilih game edukasi anak usia dini yang aman dan ramah sentuh di papan interaktif (IFP) maupun tablet, dilengkapi pemetaan 20 game Junior termasuk BAWAL JUNIOR berdasarkan tahap perkembangan: motorik halus & pra-menulis, warna/seni/sains awal, literasi & numerasi awal, serta logika spasial.',
    links: [
      { href: '/game-edukasi-anak', label: 'Koleksi Lengkap 20 Game Edukasi Anak PAUD & TK' },
      { href: '/jurnal-guru', label: 'Jurnal Guru & Strategi Pembelajaran IFP' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa, SOLO–SQUAD)' },
      { href: '/game/Jalur%20Huruf', label: 'Jalur Huruf — Tracing Menulis Huruf' },
      { href: '/game/Petualangan%20Satu%20Garis', label: 'Satu Garis — Alur Garis & Perencanaan Gerak' },
      { href: '/game/mewarnai', label: 'Sayuran — Mewarnai Digital & Kreativitas' },
      { href: '/game/belajar-angka', label: 'Lab Warna — Eksperimen Campur Warna Dasar' },
      { href: '/game/dunia-hewan', label: 'Dunia Hewan — Pengenalan Satwa & Makanan' },
      { href: '/game/Gass%20Damkar', label: 'Damkar — Koordinasi Visual & Motorik' },
      { href: '/game/mesin-koleksi', label: 'Mesin Gacha — Sebab-Akibat Sederhana' },
      { href: '/game/pendekar-balon', label: 'Pendekar Balon — Huruf & Angka Dasar' },
      { href: '/game/detektif-cilik', label: 'Detektif — Observasi & Kosakata Benda' },
      { href: '/game/junior-race-academy', label: 'JUNIOR RACE ACADEMY — Numerasi & Literasi PAUD–SD 3' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior — Urutan Bilangan & Berhitung' },
      { href: '/game/adu-tarik-dino', label: 'Tarik Dino — Perbandingan Ukuran & Kekuatan' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Logika Warna & Jalur' },
      { href: '/game/cocok-logi', label: 'Cocok Logi — Puzzle Bentuk & Warna' },
      { href: '/game/Aksi%20Ambulans', label: 'Ambulans — Logika Spasial Sederhana' },
      { href: '/game/tatap-hap', label: 'Tatap Hap — Ketelitian & Fokus Visual' },
      { href: '/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Literasi, Numerasi & Kosakata Anak' },
      { href: '/game/water-hero-junior', label: 'WATER HERO JUNIOR — Logika Jalur Air & Spasial' },
      { href: '/game/gabung-ceria', label: 'Gabung Ceria — Logika Ruang & Fisika Sederhana' },
    ],
  },
  '/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp': {
    heading: 'Rekomendasi Game Seni Rupa, Warna & Kreativitas Visual di IFP',
    ariaLabel: 'Navigasi Game Seni Rupa dan Pembelajaran Visual di IFP',
    summary: 'Dukung pembelajaran visual dan Seni Rupa di papan interaktif (IFP) melalui Doodle AI (sketsa cepat & tebak gambar AI), Puzzle Gambar (unggah karya atau motif sendiri), Lab Warna (campur warna dasar), Sayuran (mewarnai digital), Satu Garis (kontrol garis), dan NusaBoard (kanvas ide kolaboratif).',
    links: [
      { href: '/game/doodle', label: 'Doodle AI — Menggambar Cepat & Ekspresi Visual' },
      { href: '/game/puzzle', label: 'Puzzle Gambar — Komposisi Visual & Unggah Foto Sendiri' },
      { href: '/game/belajar-angka', label: 'Lab Warna — Eksperimen Teori Warna Dasar PAUD–SD' },
      { href: '/game/mewarnai', label: 'Sayuran — Mewarnai Digital PAUD–SD Awal' },
      { href: '/game/Petualangan%20Satu%20Garis', label: 'Satu Garis — Pola Garis & Kontrol Gerak' },
      { href: '/game/nusaboard', label: 'NusaBoard — Kanvas Kolaboratif Pemetaan Ide' },
      { href: '/jurnal-guru/pembelajaran-steam-menggunakan-ifp', label: 'Pembelajaran STEAM Menggunakan IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
  '/jurnal-guru/pembelajaran-steam-menggunakan-ifp': {
    heading: 'Integrasi Game Seni (Arts), Logika & Pengenalan KKA untuk Proyek STEAM di IFP',
    ariaLabel: 'Navigasi Game Seni, Geometri dan KKA untuk STEAM di IFP',
    summary: 'Hubungkan unsur Seni, Teknologi, Teknik, dan Matematika di IFP lewat Doodle AI, Puzzle Gambar, Lab Warna, HELI RESCUE (bank soal Informatika & KKA), Jalan Kancil, Color Link Junior (fondasi berpikir komputasional, bukan kurikulum coding otomatis), serta Geo Squad dan Ruang.io untuk geometri ruang.',
    links: [
      { href: '/game/doodle', label: 'Doodle AI — Unsur Seni & Demonstrasi Pengenalan Gambar AI' },
      { href: '/game/puzzle', label: 'Puzzle Gambar — Pengamatan Visual & Foto Proyek' },
      { href: '/game/belajar-angka', label: 'Lab Warna — Eksperimen Sains & Warna Dasar' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Informatika & KKA SD–SMA' },
      { href: '/game/kancil', label: 'Jalan Kancil — Berpikir Komputasional & Urutan Langkah' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Pola Spasial & Aturan Jalur' },
      { href: '/game/geo-squad', label: 'Geo Squad — Pengenalan Geometri & Bangun Datar' },
      { href: '/game/ruang-io', label: 'Ruang.io — Eksplorasi Bangun Ruang 3D' },
      { href: '/game-logika', label: 'Koleksi Game Logika & KKA' },
      { href: '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas', label: 'Literasi Digital Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp', label: 'Pembelajaran Berbasis Visual Menggunakan IFP' },
    ],
  },
  '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas': {
    heading: 'Rekomendasi Aktivitas Gerak, PJOK & Kebersamaan di Layar IFP',
    ariaLabel: 'Navigasi Aktivitas PJOK dan Gerak Aktif di IFP',
    summary: 'Hadirkan pemanasan aktif PJOK dan ice breaking kelas di papan interaktif melalui AI Basketball (deteksi gerak kamera MediaPipe & sentuh alternatif, bukan alat ukur kebugaran formal), Lomba 17an (aktivitas virtual bertema budaya 17 Agustus, bukan pengganti olahraga lapangan), HELI RESCUE dan Mancing Kata (pilihan materi PJOK), serta Basket Angka Junior.',
    links: [
      { href: '/game/ai-basketball', label: 'AI Basketball — Aktivitas Gerak PJOK Kamera & Sentuh' },
      { href: '/game/traditional', label: 'Lomba 17an — Ice Breaking & Sportivitas Virtual' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Lintas Mapel termasuk PJOK' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Pilihan Materi PJOK & Soal Custom Guru' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior — Tema Basket PAUD–SD Kelas 3' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Pembelajaran Kolaboratif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp': {
    heading: 'Penerapan Nilai Gotong Royong, Pendidikan Pancasila & Budaya Indonesia melalui Game IFP',
    ariaLabel: 'Navigasi Game Pendidikan Pancasila, Gotong Royong dan Budaya di IFP',
    summary: 'Perkuat praktik gotong royong, Pendidikan Pancasila, dan pengenalan budaya Indonesia dalam pembelajaran kooperatif di IFP menggunakan Lomba 17an (tema perayaan 17 Agustus virtual), HELI RESCUE (bank soal Pendidikan Pancasila SD–SMA), Mancing Kata (materi Pancasila & soal custom guru), GEBUK GULING MATEMATIKA, dan Wonder Math Arena.',
    links: [
      { href: '/game/traditional', label: 'Lomba 17an — Kebersamaan & Tema Budaya 17 Agustus' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Pendidikan Pancasila SD–SMA' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Materi Pendidikan Pancasila & Mode Duel/Trio' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA — Duel Sportif Tema 17 Agustus' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena — Kompetisi Tim Bertema Wisata Nusantara' },
      { href: '/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp', label: 'Pembelajaran Sosial Emosional Menggunakan IFP' },
      { href: '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas', label: 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
  '/game/tanzib': {
    heading: 'Konteks Pembelajaran Pendidikan Agama Islam (PAI) & Tautan Kelas',
    ariaLabel: 'Navigasi Edukasi Terkait Tanzib PAI',
    summary: 'Tanzib (Timbangan Ajaib Tanzib) adalah media pembelajaran Pendidikan Agama Islam interaktif pada katalog portal untuk SD, SMP, dan SMA yang memadukan logika dengan pengetahuan dasar agama Islam. Guru disarankan meninjau kesesuaian soal di aplikasi tersemat dengan bab materi pertemuan.',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game/celestial-weaver', label: 'Celestial Weaver — Susun Ayat Al-Qur’an (PAI)' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Lintas Mapel termasuk PAI & Budi Pekerti' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Aktivitas Pembelajaran Interaktif IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Asesmen Formatif Menggunakan IFP' },
    ],
  },
  '/game/celestial-weaver': {
    heading: 'Konteks Pembelajaran Pendidikan Agama Islam (PAI) & Al-Qur’an di Kelas',
    ariaLabel: 'Navigasi Edukasi Terkait Celestial Weaver PAI',
    summary: 'Celestial Weaver adalah permainan edukasi Pendidikan Agama Islam pada katalog portal untuk SD, SMP, dan SMA yang melatih siswa menyusun dan mengingat urutan ayat suci Al-Qur’an secara interaktif sebagai pendamping murojaah kelas (bukan pengganti bimbingan talaqqi dan tajwid langsung oleh guru PAI).',
    links: [
      { href: '/', label: 'Beranda Papan Interaktif' },
      { href: '/game/tanzib', label: 'Tanzib — Logika & Pengetahuan Dasar PAI' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Lintas Mapel termasuk PAI & Budi Pekerti' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
      { href: '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp', label: 'Jurnal Guru: Pembelajaran Kooperatif Menggunakan IFP' },
      { href: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas', label: 'Jurnal Guru: Aktivitas Pembelajaran Interaktif IFP' },
    ],
  },
  '/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp': {
    heading: 'Game Seni Rupa & Kreativitas Interaktif untuk Kelas SD di IFP',
    ariaLabel: 'Navigasi Game Seni Rupa dan Panduan Visual di IFP',
    summary: 'Eksplorasi unsur garis, bentuk, warna dasar, dan komposisi di kelas Seni Rupa SD menggunakan IFP sebagai studio demonstrasi sebelum berkarya manual. Memadukan aktivitas langsung menggambar/mewarnai (Doodle AI, Lab Warna, Sayuran, NusaBoard) dan pendamping komposisi visual (Satu Garis, Puzzle Gambar).',
    links: [
      { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
      { href: '/game/doodle', label: 'Doodle AI — Sketsa Cepat & Pengenalan Bentuk Visual' },
      { href: '/game/belajar-angka', label: 'Lab Warna — Eksperimen Warna Dasar (Game Junior)' },
      { href: '/game/mewarnai', label: 'Sayuran — Mewarnai Bidang & Kontras Warna (Game Junior)' },
      { href: '/game/nusaboard', label: 'NusaBoard — Kanvas Gambar & Papan Sketsa Kolaboratif' },
      { href: '/game/Petualangan%20Satu%20Garis', label: 'Satu Garis — Kontrol Tarikan Garis Kontinu (Game Junior)' },
      { href: '/game/puzzle', label: 'Puzzle Gambar — Pengamatan Komposisi & Bagian-Utuh' },
      { href: '/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp', label: 'Pembelajaran Berbasis Visual Menggunakan IFP' },
      { href: '/jurnal-guru/pembelajaran-steam-menggunakan-ifp', label: 'Pembelajaran STEAM Menggunakan IFP' },
      { href: '/game-edukasi-anak', label: 'Koleksi 17 Game Edukasi Anak PAUD & SD Awal' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
  '/jurnal-guru/game-pjok-interaktif-menggunakan-ifp': {
    heading: 'Game PJOK, Aktivitas Gerak & Review Teori Olahraga di IFP',
    ariaLabel: 'Navigasi Game PJOK dan Aktivitas Kelas di IFP',
    summary: 'Dukung sesi teori PJOK di dalam kelas, peregangan aktif, dan pembiasaan sportivitas melalui AI Basketball (sensor gerak kamera MediaPipe & sentuh alternatif, bukan alat ukur kebugaran formal), Lomba 17an (aktivitas virtual bertema lomba tradisional, bukan pengganti olahraga lapangan), HELI RESCUE, Mancing Kata (kategori PJOK), serta Basket Angka Junior.',
    links: [
      { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Aktivitas Gerak Kamera & Sentuh' },
      { href: '/game/traditional', label: 'Lomba 17an — Permainan Virtual Bertema Budaya 17 Agustus' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Terstruktur termasuk PJOK' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Kategori PJOK & Soal Custom Guru' },
      { href: '/game/basket-angka-junior', label: 'Basket Angka Junior — Tema Basket PAUD–SD Kelas 3' },
      { href: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas', label: 'Ide Aktivitas Pembelajaran Interaktif Menggunakan IFP' },
      { href: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas', label: 'Pembelajaran Kolaboratif Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp', label: 'Game Pendidikan Pancasila Interaktif Menggunakan IFP' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
  '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp': {
    heading: 'Game Pendidikan Pancasila, Musyawarah & Budaya Indonesia di IFP',
    ariaLabel: 'Navigasi Game Pendidikan Pancasila dan Budaya Indonesia di IFP',
    summary: 'Integrasikan kuis materi Pendidikan Pancasila terverifikasi di Mancing Kata (dengan soal custom guru) dan HELI RESCUE (SD–SMA) bersama pemantik budaya Indonesia Lomba 17an serta papan musyawarah kesepakatan kelas NusaBoard secara partisipatif di layar IFP.',
    links: [
      { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Kategori Pendidikan Pancasila & Soal Custom' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Pendidikan Pancasila SD–SMA' },
      { href: '/game/traditional', label: 'Lomba 17an — Pemantik Budaya Indonesia & Gotong Royong' },
      { href: '/game/nusaboard', label: 'NusaBoard — Papan Musyawarah & Kesepakatan Kelas' },
      { href: '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp', label: 'Pembelajaran Kooperatif Menggunakan IFP' },
      { href: '/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp', label: 'Pembelajaran Sosial Emosional Menggunakan IFP' },
      { href: '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas', label: 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
  '/jurnal-guru/game-koding-kecerdasan-artifisial-ifp': {
    heading: 'Game Berpikir Komputasional, Demonstrasi AI & KKA di IFP',
    ariaLabel: 'Navigasi Game Koding dan Kecerdasan Artifisial KKA di IFP',
    summary: 'Bedakan secara jujur lima ranah KKA di kelas: berpikir komputasional (Jalan Kancil, Color Link Junior, Satu Garis, Ambulans), pemrograman nyata, demonstrasi model AI pra-latih (Doodle AI TensorFlow.js MobileNet, AI Basketball MediaPipe), literasi AI (HELI RESCUE bank soal Informatika & KKA), dan pelatihan model AI.',
    links: [
      { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
      { href: '/game/kancil', label: 'Jalan Kancil — Urutan Langkah & Debugging Jalur' },
      { href: '/game/color-link-junior', label: 'Color Link Junior — Pola Spasial & Aturan Batasan' },
      { href: '/game/helirescue', label: 'HELI RESCUE — Bank Soal Informatika & KKA SD–SMA' },
      { href: '/game/doodle', label: 'Doodle AI — Demonstrasi Pengenalan Gambar MobileNet' },
      { href: '/game/Petualangan%20Satu%20Garis', label: 'Satu Garis — Penalaran Lintasan Pra-Koding' },
      { href: '/game/Aksi%20Ambulans', label: 'Ambulans — Orientasi Arah & Urutan Rute' },
      { href: '/game/ai-basketball', label: 'AI Basketball — Demonstrasi Deteksi Gerak MediaPipe' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Berpikir Komputasional' },
      { href: '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas', label: 'Literasi Digital Menggunakan IFP di Kelas' },
      { href: '/jurnal-guru/pembelajaran-steam-menggunakan-ifp', label: 'Pembelajaran STEAM Menggunakan IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
    ],
  },
  '/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp': {
    heading: 'Game Pendidikan Agama Islam (PAI) Pendamping Guru di IFP',
    ariaLabel: 'Navigasi Game Pendidikan Agama Islam PAI di IFP',
    summary: 'Pemanfaatan Tanzib (Timbangan Ajaib Tanzib — katalog portal SD–SMA), Celestial Weaver (susun urutan ayat Al-Qur’an — katalog portal SD–SMA, bukan pengganti talaqqi/tajwid langsung guru), dan Mancing Kata (kategori PAI & Budi Pekerti serta soal custom guru) secara santun di layar IFP.',
    links: [
      { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
      { href: '/game/tanzib', label: 'Tanzib — Logika & Pengetahuan Dasar PAI' },
      { href: '/game/celestial-weaver', label: 'Celestial Weaver — Latihan Urutan Ayat Al-Qur’an' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Kategori PAI & Budi Pekerti + Soal Custom' },
      { href: '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp', label: 'Pembelajaran Kooperatif Menggunakan IFP' },
      { href: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas', label: 'Asesmen Formatif Menggunakan IFP di Kelas' },
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
    ],
  },
};

const BATCH4_ARTICLE_HEADLINES = {
  '/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp': 'Game Seni Rupa Interaktif Menggunakan IFP untuk SD',
  '/jurnal-guru/game-pjok-interaktif-menggunakan-ifp': 'Game PJOK Interaktif Menggunakan IFP untuk Aktivitas Kelas',
  '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp': 'Game Pendidikan Pancasila Interaktif Menggunakan IFP',
  '/jurnal-guru/game-koding-kecerdasan-artifisial-ifp': 'Game Koding dan Kecerdasan Artifisial (KKA) Menggunakan IFP',
  '/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp': 'Game Pendidikan Agama Islam Interaktif Menggunakan IFP',
};

const sitemapPathSet = new Set(sitemapEntries.map(e => e.path));
const idArticleEntries = sitemapEntries.filter(e => e.path.startsWith('/jurnal-guru/'));
const enArticleEntries = sitemapEntries.filter(e => e.path.startsWith('/en/journal/'));

function resolveFriendlyTitle(routePath) {
  if (BATCH4_ARTICLE_HEADLINES[routePath]) return BATCH4_ARTICLE_HEADLINES[routePath];
  const compMeta = compMetaMap.get(routePath);
  if (compMeta && compMeta.title) return compMeta.title.replace(/\s*\|\s*(Jurnal Guru|Papan Interaktif).*$/i, '').trim();
  const art = articleMap.get(routePath);
  if (art && art.title) return art.title;
  return routePath.split('/').pop().replace(/-/g, ' ');
}

function buildStaticLinksHtml(routePath) {
  let cfg = STATIC_ROUTE_LINKS[routePath];

  // Expand /jurnal-guru statically to include ALL 39 Indonesian articles (parity with JurnalGuru.tsx)
  if (routePath === '/jurnal-guru' && cfg) {
    cfg = {
      ...cfg,
      links: [
        { href: '/', label: 'Beranda Papan Interaktif' },
        { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
        { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
        { href: '/game-logika', label: 'Koleksi Game Logika & Asah Otak' },
        { href: '/en/journal', label: 'English Teacher Journal' },
        ...cfg.links,
        ...idArticleEntries.map(e => ({ href: e.path, label: resolveFriendlyTitle(e.path) }))
      ]
    };
  } else if (routePath === '/en/journal') {
    // Mirror JurnalGuru.tsx EN tab statically with ALL 18 English Journal articles
    cfg = {
      heading: 'Teacher Journal — Interactive Flat Panel (IFP) Classroom Strategies',
      ariaLabel: 'English Teacher Journal Articles and Hubs',
      summary: 'Explore all 18 English Teacher Journal guides covering formative assessment, gamification, STEAM, differentiated learning, inquiry, project-based learning, and collaborative classroom strategies on Interactive Flat Panels.',
      links: [
        { href: '/en/', label: 'Home — Papan Interaktif (EN)' },
        { href: '/en/educational-games-for-interactive-flat-panels', label: 'Educational Games for Interactive Flat Panels (IFP)' },
        { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Guide: Using Educational Games on IFPs' },
        { href: '/jurnal-guru', label: 'Jurnal Guru (Bahasa Indonesia)' },
        ...enArticleEntries.map(e => ({ href: e.path, label: resolveFriendlyTitle(e.path) }))
      ]
    };
  } else if (['/about', '/contact', '/privacy-policy'].includes(routePath)) {
    cfg = {
      heading: 'Navigasi Portal & Halaman Informasi Papan Interaktif',
      ariaLabel: 'Navigasi Portal Papan Interaktif',
      links: [
        { href: '/', label: 'Beranda Papan Interaktif' },
        { href: '/en/', label: 'Papan Interaktif (English)' },
        { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
        { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak PAUD & TK' },
        { href: '/game-logika', label: 'Koleksi Game Logika & Pemecahan Masalah' },
        { href: '/jurnal-guru', label: 'Jurnal Guru IFP' },
        { href: '/en/journal', label: 'English Teacher Journal' },
        { href: '/about', label: 'Tentang Papan Interaktif (MANDAI)' },
        { href: '/contact', label: 'Kontak Papan Interaktif' },
        { href: '/privacy-policy', label: 'Kebijakan Privasi' },
      ].filter(l => l.href !== routePath)
    };
  } else if (!cfg && routePath.startsWith('/en/game/')) {
    cfg = {
      heading: 'Explore Related Interactive Flat Panel Hubs & Guides',
      ariaLabel: 'Related English Hubs and Guides',
      links: [
        { href: '/en/', label: 'Papan Interaktif Home' },
        { href: '/en/educational-games-for-interactive-flat-panels', label: 'IFP Educational Games Collection' },
        { href: '/en/guides/using-educational-games-on-interactive-flat-panels', label: 'Classroom IFP Guide' },
        { href: '/en/journal', label: 'Teacher Journal (EN)' },
      ]
    };
  } else if (!cfg && routePath.startsWith('/game/')) {
    const rawId = routePath.replace('/game/', '');
    let decId = rawId;
    try { decId = decodeURIComponent(rawId); } catch {}
    const g = gameMap.get(decId) || gameMap.get(rawId);
    const links = [{ href: '/', label: 'Beranda Papan Interaktif' }];
    if (g && g.educationLevel === 'paud') {
      links.push({ href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak (PAUD & TK)' });
      links.push({ href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Anak PAUD/TK' });
    }
    links.push({ href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' });
    links.push({ href: '/game-logika', label: 'Koleksi Game Logika & Pemecahan Masalah' });
    links.push({ href: '/jurnal-guru', label: 'Jurnal Guru IFP' });
    cfg = {
      heading: 'Jelajahi Koleksi & Panduan Edukasi Terkait',
      ariaLabel: 'Koleksi dan Panduan Edukasi Terkait',
      links
    };
  } else if (routePath.startsWith('/jurnal-guru/') || routePath.startsWith('/en/journal/')) {
    const isEnArt = routePath.startsWith('/en/journal/');
    const recLinks = compGameLinksMap.get(routePath) || [];
    if (cfg) {
      if (recLinks.length > 0) {
        cfg = {
          ...cfg,
          links: [...cfg.links, ...recLinks]
        };
      }
    } else {
      cfg = {
        heading: isEnArt ? 'Recommended Interactive Classroom Games & Hubs' : 'Rekomendasi Game Edukasi Interaktif & Navigasi Terkait',
        ariaLabel: isEnArt ? 'Related Games and Teacher Journal Navigation' : 'Navigasi Game dan Jurnal Guru Terkait',
        links: isEnArt
          ? [
              { href: '/en/', label: 'Papan Interaktif Home (EN)' },
              { href: '/en/journal', label: 'Teacher Journal (EN)' },
              { href: '/en/educational-games-for-interactive-flat-panels', label: 'IFP Educational Games Collection' },
              ...recLinks
            ]
          : [
              { href: '/', label: 'Beranda Papan Interaktif' },
              { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
              { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
              ...recLinks
            ]
      };
    }
  }

  if (!cfg) return '';

  const seen = new Set();
  const items = [];
  for (const link of cfg.links) {
    if (!sitemapPathSet.has(link.href) || seen.has(link.href) || link.href === routePath) continue;
    seen.add(link.href);
    items.push(`          <li><a href="${escapeXml(link.href)}">${escapeXml(link.label)}</a></li>`);
  }
  if (items.length === 0) return '';

  const summaryHtml = cfg.summary ? `\n          <p>${escapeXml(cfg.summary)}</p>` : '';
  return `\n        <nav aria-label="${escapeXml(cfg.ariaLabel)}">\n          <h2>${escapeXml(cfg.heading)}</h2>${summaryHtml}\n          <ul>\n${items.join('\n')}\n          </ul>\n        </nav>`;
}

// 4. HTML Injector
function buildRouteHtml(template, entry) {
  const meta = resolveRouteMetadata(entry.loc, entry.path);

  let html = template;

  // Set html lang
  html = html.replace(/<html\s+lang=["'][^"']*["']/, `<html lang="${meta.lang}"`);

  // Set <title>
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeXml(meta.title)}</title>`);

  // Strip deprecated <meta name="keywords"> from prerendered output while keeping index.html untouched
  html = html.replace(/\s*<meta\s+name=["']keywords["'][^>]*\/?>/gi, '');

  // Set meta description
  if (/<meta\s+name=["']description["']/.test(html)) {
    html = html.replace(
      /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/s,
      `<meta name="description" content="${escapeXml(meta.description)}" />`
    );
  } else {
    html = html.replace('</head>', `    <meta name="description" content="${escapeXml(meta.description)}" />\n</head>`);
  }

  // Set canonical
  if (/<link\s+rel=["']canonical["']/.test(html)) {
    html = html.replace(
      /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/s,
      `<link rel="canonical" href="${meta.canonical}" />`
    );
  } else {
    html = html.replace('</head>', `    <link rel="canonical" href="${meta.canonical}" />\n</head>`);
  }

  // Remove template hreflangs if present
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'].*?["']\s+href=["'].*?["']\s*\/?>\n?/g, '');

  // Inject hreflangs
  if (entry.hreflangs && entry.hreflangs.length > 0) {
    let hreflangTags = '';
    for (const h of entry.hreflangs) {
      hreflangTags += `    <link rel="alternate" hreflang="${h.lang}" href="${h.href}" />\n`;
    }
    html = html.replace('<link rel="canonical"', hreflangTags + '    <link rel="canonical"');
  }

  // Set OpenGraph
  html = html.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta property="og:title" content="${escapeXml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta property="og:description" content="${escapeXml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta property="og:url" content="${meta.canonical}" />`
  );
  // Inject og:locale and og:locale:alternate for accurate OpenGraph language signaling
  const ogLocale = meta.lang === 'en' ? 'en_US' : 'id_ID';
  const hasAlternateLang = Array.isArray(entry.hreflangs) && entry.hreflangs.some(
    h => (meta.lang === 'en' ? h.lang === 'id' : h.lang === 'en')
  );
  const ogLocaleTags = `<meta property="og:locale" content="${ogLocale}" />` +
    (hasAlternateLang ? `\n    <meta property="og:locale:alternate" content="${meta.lang === 'en' ? 'id_ID' : 'en_US'}" />` : '');
  html = html.replace(
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:url" content="${meta.canonical}" />\n    ${ogLocaleTags}`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+property=["']og:image["']\s+content=["'].*?["']\s*\/?>/s,
      `<meta property="og:image" content="${meta.image}" />`
    );
  }

  // Set Twitter
  html = html.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta name="twitter:title" content="${escapeXml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta name="twitter:description" content="${escapeXml(meta.description)}" />`
  );
  if (meta.image) {
    html = html.replace(
      /<meta\s+name=["']twitter:image["']\s+content=["'].*?["']\s*\/?>/s,
      `<meta name="twitter:image" content="${meta.image}" />`
    );
  }

  // Build static JSON-LD (data-seo-managed="true", cleanly reconciled by seo.ts on hydration) for PR03A/PR03B static/hydrated parity
  const LEARNING_RESOURCE_TYPES = {
    nusaboard: { id: 'Papan tulis interaktif dan pemetaan pikiran', en: 'Interactive whiteboard and mind mapping tool' },
    'rimba-pedia': { id: 'Ensiklopedia satwa dan eksplorasi literasi interaktif', en: 'Interactive wildlife encyclopedia and exploration resource' },
    mewarnai: { id: 'Aktivitas mewarnai digital edukatif', en: 'Interactive digital coloring learning activity' },
    'belajar-angka': { id: 'Eksperimen pencampuran warna interaktif', en: 'Interactive color mixing science experiment' },
  };
  const HUB_IFP_ADDITIONAL_ID = [
    { id: 'bawal-junior', title: 'BAWAL JUNIOR' },
    { id: 'tarik-tambang', title: 'TARIK TAMBANG' },
    { id: 'gebuk-guling-matematika', title: 'GEBUK GULING MATEMATIKA' },
    { id: 'kata-gol', title: 'KATA GOL!' },
    { id: 'wonder-math-arena', title: 'Wonder Math Arena' },
    { id: 'numeriq-math', title: 'NUMERIQ Math' },
    { id: 'junior-race-academy', title: 'JUNIOR RACE ACADEMY' },
    { id: 'color-link-junior', title: 'Color Link Junior' },
    { id: 'basket-angka-junior', title: 'Basket Angka Junior' },
    { id: 'banua-fruit-blast', title: 'Banua Fruit Blast' },
    { id: 'si-pemanah', title: 'Si Pemanah' },
    { id: 'space-war', title: 'Perang Antariksa' },
    { id: 'water-hero-junior', title: 'WATER HERO JUNIOR' },
    { id: 'chicken-race-junior', title: 'CHICKEN RACE JUNIOR' },
  ];
  const KIDS_WATER_RESCUE_IDS = ['bawal-junior', 'water-hero-junior', 'Gass Damkar', 'Aksi Ambulans', 'color-link-junior'];
  const KIDS_CHICKEN_RACING_IDS = ['chicken-race-junior', 'junior-race-academy'];

  function buildStaticArticleGraph({ headline, description, lang, canonical, breadcrumbItems, mentions }) {
    const articleId = `${canonical}#article`;
    const breadcrumbId = `${canonical}#breadcrumb`;
    const articleNode = {
      '@type': 'Article',
      '@id': articleId,
      headline,
      description,
      inLanguage: lang,
      url: canonical,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      author: { '@id': `${SITE_ORIGIN}/#founder` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      mainEntityOfPage: { '@id': canonical },
    };
    if (Array.isArray(mentions) && mentions.length > 0) {
      articleNode.mentions = mentions;
    }
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': canonical,
          url: canonical,
          name: headline,
          description,
          inLanguage: lang,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          mainEntity: { '@id': articleId },
          breadcrumb: { '@id': breadcrumbId },
        },
        articleNode,
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: breadcrumbItems,
        },
      ],
    };
  }

  let staticJsonLdPayload = null;
  const ssrArticleData = ssrArticleMap.get(entry.path);

  if (BATCH4_ARTICLE_HEADLINES[entry.path]) {
    const headline = BATCH4_ARTICLE_HEADLINES[entry.path];
    staticJsonLdPayload = buildStaticArticleGraph({
      headline,
      description: meta.description,
      lang: 'id',
      canonical: meta.canonical,
      mentions: ssrArticleData?.mentions,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Jurnal Guru', item: `${SITE_ORIGIN}/jurnal-guru` },
        { '@type': 'ListItem', position: 3, name: headline, item: meta.canonical },
      ],
    });
  } else if (entry.path.startsWith('/game/') || entry.path.startsWith('/en/game/')) {
    const isEnGame = entry.path.startsWith('/en/game/');
    const rawGameId = entry.path.replace(isEnGame ? '/en/game/' : '/game/', '');
    let decodedGameId = rawGameId;
    try {
      decodedGameId = decodeURIComponent(rawGameId);
    } catch {}
    const game = gameMap.get(decodedGameId) || gameMap.get(rawGameId);
    if (game) {
      const profile = productProfileMap.get(game.id);
      const en = game.en || {};
      const displayTitle = isEnGame ? (profile?.en?.officialName || en.title || game.title) : game.title;
      const verifiedSubject = (isEnGame ? (profile?.en?.subject || en.subject) : (profile?.subject || game.subject)) || profile?.subject || game.subject;
      const isNonGameApp = profile ? profile.productKind === 'LearningResource' : NON_GAME_APP_IDS.has(game.id);
      const canonicalProductId = `${SITE_ORIGIN}/game/${encodeURIComponent(game.id)}#app`;
      const breadcrumbId = `${meta.canonical}#breadcrumb`;
      const audienceLabel = (isEnGame ? (profile?.en?.gradeRange || en.audience) : (game.audience || profile?.gradeRange)) || game.audience || 'student';
      const cleanLaunchUrl = game.url ? game.url.replace(/([^:]\/)\/+$/, '$1') : '';
      const appSchemaLanguage = profile ? profile.languageAvailability.schemaInLanguage : 'id';
      const distinctAliases = (profile?.alternateNames || []).filter(
        a => a.trim().toLowerCase() !== displayTitle.trim().toLowerCase()
      );
      const productEntity = {
        '@type': isNonGameApp ? ['WebApplication', 'LearningResource'] : ['VideoGame', 'WebApplication'],
        '@id': canonicalProductId,
        name: displayTitle,
        description: meta.description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires HTML5 and JavaScript',
        inLanguage: appSchemaLanguage,
        isAccessibleForFree: true,
        educationalUse: (isEnGame ? (en.learningFocus || profile?.en?.shortDescription) : game.learningFocus) || game.learningFocus || 'Interactive Learning',
        educationalLevel: audienceLabel,
        audience: {
          '@type': 'EducationalAudience',
          educationalRole: 'student',
          audienceType: audienceLabel,
        },
        brand: { '@id': `${SITE_ORIGIN}/#brand-mandai` },
        creator: { '@id': `${SITE_ORIGIN}/#founder` },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: isEnGame ? 'USD' : 'IDR',
          availability: 'https://schema.org/InStock',
        },
        url: meta.canonical,
        mainEntityOfPage: { '@id': meta.canonical },
      };
      if (!isNonGameApp) {
        productEntity.gamePlatform = 'Web Browser';
      }
      const verifiedTeaches = (isEnGame ? profile?.en?.learningObjectives : profile?.learningObjectives) || [];
      if (verifiedTeaches.length > 0) {
        productEntity.teaches = verifiedTeaches;
      }
      if (distinctAliases.length === 1) {
        productEntity.alternateName = distinctAliases[0];
      } else if (distinctAliases.length > 1) {
        productEntity.alternateName = distinctAliases;
      }
      if (isNonGameApp && (profile?.learningResourceType || LEARNING_RESOURCE_TYPES[game.id])) {
        const lrt = profile?.learningResourceType || LEARNING_RESOURCE_TYPES[game.id];
        productEntity.learningResourceType = isEnGame ? lrt.en : lrt.id;
      }
      if (cleanLaunchUrl) {
        productEntity.potentialAction = {
          '@type': isNonGameApp ? 'UseAction' : 'PlayAction',
          target: cleanLaunchUrl,
        };
      }
      if (verifiedSubject) {
        productEntity.about = { '@type': 'Thing', name: verifiedSubject };
      }
      if (game.image) {
        productEntity.image = game.image;
      }

      const breadcrumbItems = isEnGame
        ? [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/en/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: game.educationLevel === 'paud' ? 'Educational Games for Kids' : 'Interactive Whiteboard & IFP Games',
              item: game.educationLevel === 'paud' ? `${SITE_ORIGIN}/en/educational-games-for-kids` : `${SITE_ORIGIN}/en/educational-games-for-interactive-flat-panels`,
            },
            { '@type': 'ListItem', position: 3, name: displayTitle, item: meta.canonical },
          ]
        : [
            { '@type': 'ListItem', position: 1, name: 'Papan Interaktif', item: `${SITE_ORIGIN}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: game.educationLevel === 'paud' ? 'Game Edukasi Anak' : 'Game Edukasi IFP',
              item: game.educationLevel === 'paud' ? `${SITE_ORIGIN}/game-edukasi-anak` : `${SITE_ORIGIN}/game-edukasi-ifp`,
            },
            { '@type': 'ListItem', position: 3, name: displayTitle, item: meta.canonical },
          ];

      staticJsonLdPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': meta.canonical,
            url: meta.canonical,
            name: meta.title,
            description: meta.description,
            inLanguage: isEnGame ? 'en' : 'id',
            isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
            publisher: { '@id': `${SITE_ORIGIN}/#organization` },
            mainEntity: { '@id': canonicalProductId },
            breadcrumb: { '@id': breadcrumbId },
          },
          productEntity,
          { '@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: breadcrumbItems },
        ],
      };
    }
  } else if (entry.path === '/game-edukasi-ifp' || entry.path === '/en/educational-games-for-interactive-flat-panels') {
    const isEnHub = entry.path.startsWith('/en/');
    const primaryHubGames = games.filter(g => IFP_HUB_GAME_IDS.includes(g.id));
    const visibleIfpItems = (() => {
      const seen = new Set();
      const combined = [];
      for (const g of primaryHubGames) {
        if (!seen.has(g.id)) {
          seen.add(g.id);
          const prof = productProfileMap.get(g.id);
          combined.push({ id: g.id, name: isEnHub ? (prof?.en?.officialName || g.en?.title || g.title) : g.title });
        }
      }
      for (const extra of HUB_IFP_ADDITIONAL_ID) {
        if (!seen.has(extra.id)) {
          seen.add(extra.id);
          const prof = productProfileMap.get(extra.id);
          combined.push({ id: extra.id, name: isEnHub ? (prof?.en?.officialName || extra.title) : extra.title });
        }
      }
      return combined;
    })();

    const collectionId = `${meta.canonical}#collection`;
    const itemListId = `${meta.canonical}#itemlist`;
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    const faqId = `${meta.canonical}#faq`;

    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': collectionId,
          name: isEnHub ? 'Interactive Whiteboard, Smartboard & IFP Educational Games' : 'Kumpulan Game Edukasi IFP (Interactive Flat Panel)',
          description: meta.description,
          url: meta.canonical,
          inLanguage: isEnHub ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': itemListId },
        },
        {
          '@type': 'ItemList',
          '@id': itemListId,
          name: isEnHub ? 'Interactive Whiteboard & IFP Educational Games List' : 'Daftar Game Edukasi IFP',
          numberOfItems: visibleIfpItems.length,
          itemListElement: visibleIfpItems.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: `${SITE_ORIGIN}${isEnHub ? '/en/game/' : '/game/'}${encodeURIComponent(item.id)}`,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnHub ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnHub ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnHub ? 'Interactive Whiteboard & IFP Games' : 'Game Edukasi IFP', item: meta.canonical },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': faqId,
          inLanguage: isEnHub ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: [
            {
              '@type': 'Question',
              name: isEnHub ? 'What is an IFP or interactive whiteboard educational game?' : 'Apa itu game edukasi IFP?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: isEnHub
                  ? 'An Interactive Flat Panel (IFP), interactive whiteboard (IWB), or smartboard educational game is a browser-based learning activity designed for large classroom touchscreens so students can participate individually or in local shared-screen groups.'
                  : 'Game edukasi IFP adalah aktivitas pembelajaran berbasis browser yang dirancang untuk dimainkan pada Interactive Flat Panel, smartboard, atau papan interaktif di kelas guna mendukung partisipasi siswa secara bergiliran maupun berkelompok.',
              },
            },
            {
              '@type': 'Question',
              name: isEnHub ? 'Can these games be played on an interactive whiteboard or smartboard?' : 'Apakah game ini bisa dimainkan di smartboard atau papan interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: isEnHub
                  ? 'MANDAI games run in standard HTML5 web browsers on interactive flat panels, smartboards, classroom displays, laptops, and tablets. Touch precision and multi-touch behavior depend on each display hardware and browser; teachers are encouraged to test on their classroom display before class. MANDAI is an independent platform not affiliated with SMART Technologies, BenQ, ViewSonic, or Promethean.'
                  : 'Game MANDAI berjalan di browser web HTML5 modern pada berbagai Interactive Flat Panel (IFP), smartboard, laptop, dan tablet. Perilaku sentuhan dan multi-touch bergantung pada perangkat keras serta browser masing-masing, sehingga guru disarankan mengujinya sebelum sesi kelas dimulai. MANDAI bersifat independen dan tidak berafiliasi dengan produsen perangkat tertentu.',
              },
            },
            {
              '@type': 'Question',
              name: isEnHub ? 'Are these educational games free for teachers?' : 'Apakah game IFP ini gratis untuk guru?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: isEnHub
                  ? 'Yes. All 50 MANDAI educational games on Papan Interaktif are free to open in a classroom browser with no account creation or subscription required.'
                  : 'Ya, seluruh 50 game edukasi di portal Papan Interaktif gratis dibuka langsung di browser kelas tanpa perlu akun atau biaya berlangganan.',
              },
            },
          ],
        },
      ],
    };
  } else if (entry.path === '/game-edukasi-anak' || entry.path === '/en/educational-games-for-kids') {
    const isEnKids = entry.path.startsWith('/en/');
    const kidsAll = games.filter(g => g.mode === 'kids' || (g.educationLevel === 'paud' && g.id !== 'tanzib') || g.id === 'gabung-ceria');
    const kidsById = new Map(kidsAll.map(g => [g.id, g]));
    const waterRescue = KIDS_WATER_RESCUE_IDS.map(id => kidsById.get(id)).filter(Boolean);
    const chickenRacing = KIDS_CHICKEN_RACING_IDS.map(id => kidsById.get(id)).filter(Boolean);
    const groupedIds = new Set([...KIDS_WATER_RESCUE_IDS, ...KIDS_CHICKEN_RACING_IDS]);
    const otherKids = kidsAll.filter(g => !groupedIds.has(g.id));
    const orderedKids = [...waterRescue, ...chickenRacing, ...otherKids];
    const collectionId = `${meta.canonical}#collection`;
    const itemListId = `${meta.canonical}#itemlist`;
    const breadcrumbId = `${meta.canonical}#breadcrumb`;

    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': collectionId,
          name: isEnKids ? 'Educational Games for Kids: Preschool, Kindergarten & Early Years' : 'Game Edukasi Anak PAUD, TK & SD Kelas 1–3',
          description: meta.description,
          url: meta.canonical,
          inLanguage: isEnKids ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': itemListId },
        },
        {
          '@type': 'ItemList',
          '@id': itemListId,
          name: isEnKids ? `List of ${orderedKids.length} Educational Games for Kids (Preschool, Kindergarten & Early Primary)` : `Daftar ${orderedKids.length} Game Edukasi Anak (PAUD, TK & SD Kelas 1–3)`,
          numberOfItems: orderedKids.length,
          itemListElement: orderedKids.map((g, idx) => {
            const prof = productProfileMap.get(g.id);
            return {
              '@type': 'ListItem',
              position: idx + 1,
              name: isEnKids ? (prof?.en?.officialName || g.en?.title || g.title) : g.title,
              url: `${SITE_ORIGIN}${isEnKids ? '/en/game/' : '/game/'}${encodeURIComponent(g.id)}`,
            };
          }),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnKids ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnKids ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnKids ? 'Educational Games for Kids' : 'Game Edukasi Anak', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/game-logika' || entry.path === '/en/logic-educational-games') {
    const isEnLogic = entry.path.startsWith('/en/');
    const logicGameIds = [
      'kata-gol', 'ketapel-sakti', 'wonder-math-arena', 'numeriq-math', 'porogapit-arena',
      'jejak-angka', 'helirescue', 'sciencelink', 'rimba-pedia', 'puzzle',
      'si-taktik', 'kancil', 'nusaboard', 'geo-squad', 'ruang-io',
      'water-hero-junior', 'color-link-junior', 'adu-tarik-dino', 'tatap-hap', 'cocok-logi',
      'detektif-cilik', 'belajar-angka', 'Aksi Ambulans', 'Gass Damkar', 'Petualangan Satu Garis',
      'gabung-ceria', 'dunia-hewan'
    ];
    const logicGames = logicGameIds.map(id => gameMap.get(id)).filter(Boolean);
    const collectionId = `${meta.canonical}#collection`;
    const itemListId = `${meta.canonical}#itemlist`;
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': collectionId,
          name: isEnLogic ? 'Logic, Problem-Solving & Computational Thinking Games' : 'Game Logika & Pemecahan Masalah',
          description: meta.description,
          url: meta.canonical,
          inLanguage: isEnLogic ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': itemListId },
        },
        {
          '@type': 'ItemList',
          '@id': itemListId,
          name: isEnLogic ? 'Logic & Problem-Solving Games List' : 'Daftar Game Logika & Pemecahan Masalah',
          numberOfItems: logicGames.length,
          itemListElement: logicGames.map((g, idx) => {
            const prof = productProfileMap.get(g.id);
            return {
              '@type': 'ListItem',
              position: idx + 1,
              name: isEnLogic ? (prof?.en?.officialName || g.en?.title || g.title) : g.title,
              url: `${SITE_ORIGIN}${isEnLogic ? '/en/game/' : '/game/'}${encodeURIComponent(g.id)}`,
            };
          }),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnLogic ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnLogic ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnLogic ? 'Logic Educational Games' : 'Game Logika', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/jurnal-guru' || entry.path === '/en/journal') {
    const isEnJournal = entry.path === '/en/journal';
    const prefix = isEnJournal ? '/en/journal/' : '/jurnal-guru/';
    const journalEntries = sitemapEntries.filter(s => s.path.startsWith(prefix));
    const collectionId = `${meta.canonical}#collection`;
    const itemListId = `${meta.canonical}#itemlist`;
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': collectionId,
          name: isEnJournal ? 'Teacher Journal — Interactive Whiteboard & IFP Pedagogical Guides' : 'Jurnal Guru — Pusat Pengetahuan Pedagogis IFP',
          description: meta.description,
          url: meta.canonical,
          inLanguage: isEnJournal ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
          mainEntity: { '@id': itemListId },
        },
        {
          '@type': 'ItemList',
          '@id': itemListId,
          name: isEnJournal ? 'English Teacher Journal Articles' : 'Daftar Artikel Jurnal Guru IFP',
          numberOfItems: journalEntries.length,
          itemListElement: journalEntries.map((s, idx) => {
            const artMeta = resolveRouteMetadata(s.loc, s.path);
            return {
              '@type': 'ListItem',
              position: idx + 1,
              name: artMeta.title.replace(/\s*\|\s*(Jurnal Guru|Papan Interaktif|Journal).*$/i, '').trim(),
              url: s.loc,
            };
          }),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnJournal ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnJournal ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnJournal ? 'Journal' : 'Jurnal Guru', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/about' || entry.path === '/en/about') {
    const isEnAbout = entry.path.startsWith('/en/');
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': meta.canonical,
          url: meta.canonical,
          name: meta.title,
          description: meta.description,
          inLanguage: isEnAbout ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: { '@id': `${SITE_ORIGIN}/#organization` },
          about: [
            { '@id': `${SITE_ORIGIN}/#organization` },
            { '@id': `${SITE_ORIGIN}/#founder` },
            { '@id': `${SITE_ORIGIN}/#brand-mandai` },
          ],
          breadcrumb: { '@id': breadcrumbId },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnAbout ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnAbout ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnAbout ? 'About Us' : 'Tentang Kami', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/contact' || entry.path === '/en/contact') {
    const isEnContact = entry.path.startsWith('/en/');
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': meta.canonical,
          url: meta.canonical,
          name: meta.title,
          description: meta.description,
          inLanguage: isEnContact ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnContact ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnContact ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnContact ? 'Contact Us' : 'Hubungi Kami', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/privacy-policy' || entry.path === '/en/privacy-policy') {
    const isEnPrivacy = entry.path.startsWith('/en/');
    const breadcrumbId = `${meta.canonical}#breadcrumb`;
    staticJsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': meta.canonical,
          url: meta.canonical,
          name: meta.title,
          description: meta.description,
          inLanguage: isEnPrivacy ? 'en' : 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          breadcrumb: { '@id': breadcrumbId },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEnPrivacy ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnPrivacy ? '/en/' : '/'}` },
            { '@type': 'ListItem', position: 2, name: isEnPrivacy ? 'Privacy Policy' : 'Kebijakan Privasi', item: meta.canonical },
          ],
        },
      ],
    };
  } else if (entry.path === '/panduan/penggunaan-ifp-papan-interaktif-digital' || entry.path === '/en/guides/using-educational-games-on-interactive-flat-panels') {
    const isEnGuide = entry.path.startsWith('/en/');
    staticJsonLdPayload = buildStaticArticleGraph({
      headline: isEnGuide
        ? 'Guide to Using Educational Games on Interactive Flat Panels (IFP) in the Classroom'
        : 'Panduan Menggunakan Game Edukasi pada Papan Interaktif (IFP) di Kelas',
      description: meta.description,
      lang: isEnGuide ? 'en' : 'id',
      canonical: meta.canonical,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: isEnGuide ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnGuide ? '/en/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isEnGuide ? 'IFP Classroom Guide' : 'Panduan Penggunaan IFP', item: meta.canonical },
      ],
    });
  } else if (entry.path === '/panduan/memilih-game-edukasi-anak' || entry.path === '/en/guides/choosing-educational-games-for-kids') {
    const isEnKidsGuide = entry.path.startsWith('/en/');
    staticJsonLdPayload = buildStaticArticleGraph({
      headline: isEnKidsGuide
        ? 'Guide to Choosing Educational Games for Preschool, Kindergarten & Early Primary Kids'
        : 'Panduan Memilih Game Edukasi Anak Usia Dini (PAUD & TK)',
      description: meta.description,
      lang: isEnKidsGuide ? 'en' : 'id',
      canonical: meta.canonical,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: isEnKidsGuide ? 'Home' : 'Beranda', item: `${SITE_ORIGIN}${isEnKidsGuide ? '/en/' : '/'}` },
        { '@type': 'ListItem', position: 2, name: isEnKidsGuide ? 'Guide to Choosing Educational Games for Kids' : 'Panduan Memilih Game Edukasi Anak', item: meta.canonical },
      ],
    });
  } else if (entry.path === '/en/journal/formative-assessment-using-interactive-flat-panel') {
    staticJsonLdPayload = buildStaticArticleGraph({
      headline: 'Formative Assessment Using Interactive Flat Panel',
      description: meta.description,
      lang: 'en',
      canonical: meta.canonical,
      mentions: ssrArticleData?.mentions,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/en/` },
        { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE_ORIGIN}/en/journal` },
        { '@type': 'ListItem', position: 3, name: 'Formative Assessment Using IFP', item: meta.canonical },
      ],
    });
  } else if (entry.path === '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas') {
    staticJsonLdPayload = buildStaticArticleGraph({
      headline: 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas',
      description: meta.description,
      lang: 'id',
      canonical: meta.canonical,
      mentions: ssrArticleData?.mentions,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Jurnal Guru', item: `${SITE_ORIGIN}/jurnal-guru` },
        { '@type': 'ListItem', position: 3, name: 'Ide Aktivitas IPS Interaktif Menggunakan IFP di Kelas', item: meta.canonical },
      ],
    });
  } else if (entry.path === '/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp') {
    staticJsonLdPayload = buildStaticArticleGraph({
      headline: 'Pembelajaran IPS Interaktif Menggunakan IFP',
      description: meta.description,
      lang: 'id',
      canonical: meta.canonical,
      mentions: ssrArticleData?.mentions,
      breadcrumbItems: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Jurnal Guru', item: `${SITE_ORIGIN}/jurnal-guru` },
        { '@type': 'ListItem', position: 3, name: 'Pembelajaran IPS Interaktif Menggunakan IFP', item: meta.canonical },
      ],
    });
  } else if (entry.path.startsWith('/jurnal-guru/') || entry.path.startsWith('/en/journal/')) {
    const isEnArticle = entry.path.startsWith('/en/journal/');
    const headline =
      compHeadlineMap.get(entry.path) ||
      ssrArticleData?.visibleH1 ||
      meta.title.replace(/\s*\|\s*(Jurnal Guru|Teacher Journal|Papan Interaktif|Journal).*$/i, '').trim();
    staticJsonLdPayload = buildStaticArticleGraph({
      headline,
      description: meta.description,
      lang: isEnArticle ? 'en' : 'id',
      canonical: meta.canonical,
      mentions: ssrArticleData?.mentions,
      breadcrumbItems: isEnArticle
        ? [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/en/` },
            { '@type': 'ListItem', position: 2, name: 'Teacher Journal', item: `${SITE_ORIGIN}/en/journal` },
            { '@type': 'ListItem', position: 3, name: headline, item: meta.canonical },
          ]
        : [
            { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Jurnal Guru', item: `${SITE_ORIGIN}/jurnal-guru` },
            { '@type': 'ListItem', position: 3, name: headline, item: meta.canonical },
          ],
    });
  }

  if (staticJsonLdPayload) {
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-seo-managed="true">${JSON.stringify(staticJsonLdPayload)}</script>\n</head>`
    );
  }

  // Scoped Homepage WebPage + FAQPage JSON-LD (Phase J04A Repair 02 + PR03B entity hardening)
  // Emitted strictly on / (ID) and /en/ (EN) where matching visible FAQ content exists in EduGameSEOContent.
  const isRootHome = entry.path === '/' || entry.path === '' || entry.path === '/index.html';
  const isEnHome = entry.path === '/en' || entry.path === '/en/';

  if (isRootHome) {
    const idHomeGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}/`,
          url: `${SITE_ORIGIN}/`,
          name: meta.title,
          description: meta.description,
          inLanguage: 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          about: { '@id': `${SITE_ORIGIN}/#organization` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/#faq`,
          inLanguage: 'id',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Apa itu Papan Interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Platform digital yang menyediakan koleksi game pendidikan interaktif gratis tanpa perlu instalasi.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apa itu game papan interaktif digital (PID)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Game papan interaktif digital (PID) atau game IFP adalah game edukasi yang dirancang khusus untuk dimainkan di layar sentuh besar di kelas, membantu guru menciptakan aktivitas pembelajaran interaktif yang menyenangkan.'
              }
            },
            {
              '@type': 'Question',
              name: 'Siapa yang dapat menggunakannya?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Game belajar kami dirancang untuk mendukung pembelajaran bagi siswa dari tingkat PAUD, SD, SMP, hingga SMA. Seluruh permainan sangat cocok digunakan sebagai game untuk guru dalam mengisi ice breaking dan aktivitas kelas interaktif.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah game dapat dimainkan di HP?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ya, seluruh game berjalan di browser web modern dan dapat diakses melalui HP, tablet, laptop, maupun layar sentuh Interactive Flat Panel (IFP) dan smartboard; sebagian mode multiplayer lokal lebih nyaman pada layar lanskap besar.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah game ini gratis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ya, seluruh koleksi game edukasi interaktif gratis kami 100% gratis untuk diakses oleh guru dan siswa tanpa perlu biaya berlangganan.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apakah cocok untuk anak usia dini (PAUD/TK) dan siswa SD?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sangat cocok! Kami menyediakan Mode JUNIOR khusus untuk aktivitas PAUD/TK, serta mode UMUM yang berisi materi numerasi dan literasi dasar untuk siswa SD, SMP, hingga SMA.'
              }
            },
            {
              '@type': 'Question',
              name: 'Apa perbedaan mode UMUM dan JUNIOR?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Mode UMUM berisi tantangan logika, literasi, dan numerasi untuk tingkat SD hingga SMA. Mode JUNIOR difokuskan pada aktivitas dasar untuk anak usia dini (PAUD/TK).'
              }
            }
          ]
        }
      ]
    };
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-homepage-faq="id">${JSON.stringify(idHomeGraph)}</script>\n</head>`
    );
  } else if (isEnHome) {
    const enHomeGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${SITE_ORIGIN}/en/`,
          url: `${SITE_ORIGIN}/en/`,
          name: meta.title,
          description: meta.description,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          about: { '@id': `${SITE_ORIGIN}/#organization` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_ORIGIN}/en/#faq`,
          inLanguage: 'en',
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is Papan Interaktif?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A digital platform providing a collection of free interactive educational games with no installation required.'
              }
            },
            {
              '@type': 'Question',
              name: 'What are interactive flat panel games?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Interactive Flat Panel (IFP) games, interactive whiteboard (IWB) games, or smartboard educational games are browser-based learning activities designed for large classroom touchscreens so teachers can lead turn-based or local shared-screen sessions.'
              }
            },
            {
              '@type': 'Question',
              name: 'Who can use it?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our games are designed as educational games for kids and students across Early Childhood, Elementary, Middle, and High School. They are highly effective classroom games for teachers to use as ice breakers and interactive teaching activities.'
              }
            },
            {
              '@type': 'Question',
              name: 'Can the games be played on mobile phones?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, all games run in modern web browsers on phones, tablets, laptops, Interactive Flat Panels (IFP), interactive whiteboards, and smartboards; multi-lane local modes work best on larger landscape displays.'
              }
            },
            {
              '@type': 'Question',
              name: 'Are these games free to play?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, our entire collection of free educational games is 100% free for teachers and students to access without any subscription fees.'
              }
            },
            {
              '@type': 'Question',
              name: 'Are these games suitable for Early Childhood (PAUD/TK) and Elementary students?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely! We offer a dedicated JUNIOR Mode specifically for Early Childhood activities, as well as a GENERAL mode featuring basic numeracy and literacy challenges for Elementary, Middle, and High School students.'
              }
            },
            {
              '@type': 'Question',
              name: 'What is the difference between GENERAL and JUNIOR mode?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'GENERAL mode features logic, literacy, and numeracy challenges for Elementary through High School levels. JUNIOR mode focuses on basic activities for Early Childhood education.'
              }
            }
          ]
        }
      ]
    };
    html = html.replace(
      '</head>',
      `    <script type="application/ld+json" data-homepage-faq="en">${JSON.stringify(enHomeGraph)}</script>\n</head>`
    );
  }

  // Inject Route-Aware Static SEO Content inside <div class="static-seo-content">
  // Preserve the rich static SEO content for the root homepage ('/'), render English static FAQ/summary for '/en/', and replace for all other sub-routes
  if (isEnHome) {
    const enStaticBodyHtml = `
      <div class="static-seo-content">
        <h1>${escapeXml(meta.title)}</h1>
        <p>${escapeXml(meta.description)}</p>
        <h2>Educational Games for Children, Students, and Teachers</h2>
        <p>We believe that game-based learning makes education enjoyable and highly effective. Through our collection of 50 free browser-based educational games, children and students across Early Childhood, Primary, Elementary, Middle, and High School can explore mathematics, language, science, and logic on interactive whiteboards (IWB), smartboards, Interactive Flat Panels (IFP), tablets, and laptops.</p>
        <h2>Frequently Asked Questions (FAQ)</h2>
        <h3>What is Papan Interaktif?</h3>
        <p>A digital platform providing a collection of free interactive educational games with no installation required.</p>
        <h3>What are interactive flat panel games?</h3>
        <p>Interactive Flat Panel (IFP) games, interactive whiteboard (IWB) games, or smartboard educational games are browser-based learning activities designed for large classroom touchscreens so teachers can lead turn-based or local shared-screen sessions.</p>
        <h3>Who can use it?</h3>
        <p>Our games are designed as educational games for kids and students across Early Childhood, Elementary, Middle, and High School. They are highly effective classroom games for teachers to use as ice breakers and interactive teaching activities.</p>
        <h3>Can the games be played on mobile phones?</h3>
        <p>Yes, all games run in modern web browsers on phones, tablets, laptops, Interactive Flat Panels (IFP), interactive whiteboards, and smartboards; multi-lane local modes work best on larger landscape displays.</p>
        <h3>Are these games free to play?</h3>
        <p>Yes, our entire collection of free educational games is 100% free for teachers and students to access without any subscription fees.</p>
        <h3>Are these games suitable for Early Childhood (PAUD/TK) and Elementary students?</h3>
        <p>Absolutely! We offer a dedicated JUNIOR Mode specifically for Early Childhood activities, as well as a GENERAL mode featuring basic numeracy and literacy challenges for Elementary, Middle, and High School students.</p>
        <h3>What is the difference between GENERAL and JUNIOR mode?</h3>
        <p>GENERAL mode features logic, literacy, and numeracy challenges for Elementary through High School levels. JUNIOR mode focuses on basic activities for Early Childhood education.</p>
        <nav aria-label="English Portal Navigation">
          <h2>Explore Papan Interaktif (English)</h2>
          <ul>
            <li><a href="/en/educational-games-for-interactive-flat-panels">Interactive Whiteboard, Smartboard &amp; IFP Educational Games</a></li>
            <li><a href="/en/educational-games-for-kids">20 Educational Games for Kids (Preschool, Kindergarten &amp; Early Years)</a></li>
            <li><a href="/en/logic-educational-games">Logic, Problem-Solving &amp; Computational Thinking Games</a></li>
            <li><a href="/en/journal/interactive-whiteboard-games">Flagship Guide: Interactive Whiteboard &amp; Smartboard Games for Teachers</a></li>
            <li><a href="/en/guides/using-educational-games-on-interactive-flat-panels">Guide to Using Educational Games on Interactive Flat Panels</a></li>
            <li><a href="/en/guides/choosing-educational-games-for-kids">Guide to Choosing Safe Educational Games for Kids</a></li>
            <li><a href="/en/journal">Teacher Journal — Guides &amp; Insights for Interactive Learning</a></li>
            <li><a href="/en/game/bawal-junior">BAWAL JUNIOR — The Magical River Adventure (8 Worlds, 15 Languages)</a></li>
            <li><a href="/en/game/nusaboard">NusaBoard — Interactive Mind Mapping &amp; Whiteboard</a></li>
            <li><a href="/en/game/doodle">Doodle AI — Draw &amp; Guess</a></li>
            <li><a href="/en/game/adu-tarik-dino">Dino Tug-of-War — Classroom Tug-of-War</a></li>
            <li><a href="/en/game/puzzle">Image Jigsaw Puzzle — Upload Your Photo</a></li>
            <li><a href="/en/game/banua-fruit-blast">Fruit Blast — Math Ninja</a></li>
            <li><a href="/en/game/traditional">Lomba 17an — Virtual Indonesian Independence Games</a></li>
            <li><a href="/en/game/sciencelink">SCIENCELINK — Interactive Science Puzzle</a></li>
            <li><a href="/en/about">About Papan Interaktif (MANDAI)</a></li>
            <li><a href="/en/contact">Contact Us</a></li>
            <li><a href="/en/privacy-policy">Privacy Policy</a></li>
            <li><a href="/">Papan Interaktif (Bahasa Indonesia)</a></li>
          </ul>
        </nav>
      </div>`;
    html = html.replace(/<div class="static-seo-content">.*?<\/div>/s, enStaticBodyHtml.trim());
  } else if (isRootHome) {
    const rootNavLinks = [
      { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP (Interactive Flat Panel)' },
      { href: '/game-edukasi-anak', label: 'Koleksi 20 Game Edukasi Anak (PAUD, TK & SD Awal)' },
      { href: '/game-logika', label: 'Koleksi Game Logika & Pemecahan Masalah' },
      { href: '/jurnal-guru/game-ifp', label: 'Panduan Lengkap Guru: Game Edukasi IFP & Papan Interaktif Digital' },
      { href: '/jurnal-guru', label: 'Jurnal Guru — Panduan & Strategi Pembelajaran IFP' },
      { href: '/panduan/penggunaan-ifp-papan-interaktif-digital', label: 'Panduan Penggunaan IFP & Papan Interaktif Digital' },
      { href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Edukasi Anak PAUD/TK' },
      { href: '/en/', label: 'Papan Interaktif English Portal' },
      { href: '/game/bawal-junior', label: 'BAWAL JUNIOR — Petualangan Sungai Ajaib (8 Dunia, 15 Bahasa)' },
      { href: '/game/tarik-tambang', label: 'TARIK TAMBANG — Kuis Multimapel SD–SMP' },
      { href: '/game/gebuk-guling-matematika', label: 'GEBUK GULING MATEMATIKA — Duel Berhitung SD' },
      { href: '/game/kata-gol', label: 'KATA GOL! — Game Menyusun Kalimat Bahasa Indonesia' },
      { href: '/game/wonder-math-arena', label: 'Wonder Math Arena — Petualangan Numerasi SD' },
      { href: '/game/banua-fruit-blast', label: 'Banua Fruit Blast — Tangkas Berhitung' },
      { href: '/game/si-pemanah', label: 'Si Pemanah — Hitung Cepat Matematika' },
      { href: '/game/space-war', label: 'Perang Antariksa — Duel Matematika Cepat' },
      { href: '/game/water-hero-junior', label: 'WATER HERO JUNIOR — Puzzle Logika Air Anak' },
      { href: '/game/chicken-race-junior', label: 'CHICKEN RACE JUNIOR — Balap Ayam Huruf, Angka & Buah' },
      { href: '/game/nusaboard', label: 'NusaBoard — Papan Tulis Interaktif Kolaboratif' },
      { href: '/game/sciencelink', label: 'SCIENCELINK — Puzzle Penalaran Sains IPA' },
      { href: '/game/mancing-kata', label: 'Mancing Kata — Game Lintas Mata Pelajaran' },
      { href: '/about', label: 'Tentang Kami — Papan Interaktif (MANDAI)' },
      { href: '/contact', label: 'Kontak Papan Interaktif' },
      { href: '/privacy-policy', label: 'Kebijakan Privasi' },
    ].filter(l => sitemapPathSet.has(l.href));
    const rootNavHtml = `\n        <nav aria-label="Navigasi Portal & Koleksi Game Papan Interaktif">\n          <h2>Jelajahi Koleksi Game &amp; Panduan Papan Interaktif</h2>\n          <ul>\n${rootNavLinks.map(l => `            <li><a href="${escapeXml(l.href)}">${escapeXml(l.label)}</a></li>`).join('\n')}\n          </ul>\n        </nav>\n      </div>`;
    html = html.replace(/(<div class="static-seo-content">[\s\S]*?)<\/div>/, `$1${rootNavHtml}`);
  } else if (ssrArticleData && ssrArticleData.cleanStaticHtml) {
    const isEnArticle = entry.path.startsWith('/en/journal/');
    const extraNavCandidates = isEnArticle
      ? [
          { href: '/en/', label: 'Papan Interaktif Home (EN)' },
          { href: '/en/journal', label: 'Teacher Journal (EN)' },
          { href: '/en/educational-games-for-interactive-flat-panels', label: 'IFP Educational Games Collection' },
        ]
      : [
          { href: '/', label: 'Beranda Papan Interaktif' },
          { href: '/jurnal-guru', label: 'Jurnal Guru Papan Interaktif' },
          { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
        ];
    const staticRouteCfg = STATIC_ROUTE_LINKS[entry.path];
    if (staticRouteCfg && Array.isArray(staticRouteCfg.links)) {
      for (const l of staticRouteCfg.links) {
        extraNavCandidates.push(l);
      }
    }
    const missingLinks = [];
    const seenExtra = new Set(ssrArticleData.renderedHrefs);
    for (const l of extraNavCandidates) {
      if (!sitemapPathSet.has(l.href) || seenExtra.has(l.href) || l.href === entry.path) continue;
      seenExtra.add(l.href);
      missingLinks.push(`<li><a href="${escapeXml(l.href)}">${escapeXml(l.label)}</a></li>`);
    }
    const extraNavHtml = missingLinks.length > 0
      ? `<nav aria-label="${isEnArticle ? 'Related Portal Navigation' : 'Navigasi Portal Terkait'}"><ul>${missingLinks.join('')}</ul></nav>`
      : '';
    const staticBodyHtml = `<div class="static-seo-content">${ssrArticleData.cleanStaticHtml}${extraNavHtml}</div>`;
    html = html.replace(/<div class="static-seo-content">.*?<\/div>/s, staticBodyHtml);
  } else if (ssrProductMap.has(entry.path)) {
    const ssrProductData = ssrProductMap.get(entry.path);
    const staticBodyHtml = `<div class="static-seo-content">${ssrProductData.cleanStaticHtml}</div>`;
    html = html.replace(/<div class="static-seo-content">.*?<\/div>/s, staticBodyHtml);
  } else {
    const staticLinksHtml = buildStaticLinksHtml(entry.path);
    const staticBodyHtml = `
      <div class="static-seo-content">
        <h1>${escapeXml(meta.title)}</h1>
        <p>${escapeXml(meta.description)}</p>${staticLinksHtml}
      </div>`;

    html = html.replace(/<div class="static-seo-content">.*?<\/div>/s, staticBodyHtml.trim());
  }

  // Localize static template chrome (<noscript> and initial loader text) on English routes
  if (meta.lang === 'en') {
    html = html.replace(
      /Anda perlu mengaktifkan JavaScript untuk menjalankan portal Papan Interaktif\./g,
      'You need to enable JavaScript to run the Papan Interaktif portal.'
    );
    html = html.replace(/Memuat Game\.\.\./g, 'Loading Game...');
  }

  return html;
}

function buildNotFoundHtml(template) {
  let html = template;
  const title = 'Halaman Tidak Ditemukan | Papan Interaktif';
  const description = 'Halaman yang Anda cari tidak ditemukan di portal Papan Interaktif. Kembali ke beranda untuk menjelajahi koleksi game edukasi interaktif.';

  html = html.replace(/<html\s+lang=["'][^"']*["']/, '<html lang="id"');
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeXml(title)}</title>`);
  html = html.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta name="description" content="${escapeXml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name=["']robots["']\s+content=["'].*?["']\s*\/?>/s,
    '<meta name="robots" content="noindex, follow" />'
  );
  // Remove canonical, hreflang, and og:url on 404 responses
  html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>\n?/g, '');
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'].*?["']\s+href=["'].*?["']\s*\/?>\n?/g, '');
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>\n?/g, '');
  html = html.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta property="og:title" content="${escapeXml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta property="og:description" content="${escapeXml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:title["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta name="twitter:title" content="${escapeXml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:description["']\s+content=["'].*?["']\s*\/?>/s,
    `<meta name="twitter:description" content="${escapeXml(description)}" />`
  );

  const static404Body = `
      <div class="static-seo-content">
        <h1>404 — Halaman Tidak Ditemukan</h1>
        <p>${escapeXml(description)}</p>
        <p><a href="/">Kembali ke Beranda Papan Interaktif</a></p>
      </div>`;
  html = html.replace(/<div class="static-seo-content">.*?<\/div>/s, static404Body.trim());

  return html;
}

function escapeXml(unsafe) {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 5. Generate Files in dist/
let generatedCount = 0;

for (const entry of sitemapEntries) {
  const routeHtml = buildRouteHtml(templateHtml, entry);

  let targetFilePath;
  if (entry.path === '/' || entry.path === '' || entry.path === '/index.html') {
    targetFilePath = path.join(DIST_DIR, 'index.html');
  } else {
    // e.g. /en/game/doodle -> dist/en/game/doodle/index.html
    // Decode percent-encoded segments (e.g. %20 -> space) so Netlify & static servers resolve the file instead of SPA fallback
    const rawCleanPath = entry.path.replace(/^\//, '').replace(/\/$/, '');
    let cleanPath = rawCleanPath;
    try {
      cleanPath = decodeURIComponent(rawCleanPath);
    } catch {}
    const dirPath = path.join(DIST_DIR, cleanPath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    targetFilePath = path.join(dirPath, 'index.html');
  }

  fs.writeFileSync(targetFilePath, routeHtml, 'utf-8');
  generatedCount++;
}

// Generate dedicated 404.html for Netlify Soft-404 remediation (Phase J04A Repair 04)
const notFoundHtml = buildNotFoundHtml(templateHtml);
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

console.log(`Prerender complete: Generated ${generatedCount} route-specific HTML files + 404.html in dist/`);
