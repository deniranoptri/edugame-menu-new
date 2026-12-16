/**
 * Centralized SEO Metadata Engine for PapanInteraktif Global SEO
 *
 * Provides a single deterministic API (applySEOMetadata) to set and reconcile
 * document title, language, canonical URL, hreflang alternate links,
 * OpenGraph, Twitter cards, robots tags, and JSON-LD structured data.
 */

export interface HreflangEntry {
  lang: string;
  href: string;
}

export interface OpenGraphMetadata {
  title?: string;
  description?: string;
  type?: string;
  url?: string;
  image?: string;
  siteName?: string;
  locale?: string;
  [key: string]: string | undefined;
}

export interface TwitterMetadata {
  card?: string;
  title?: string;
  description?: string;
  image?: string;
  [key: string]: string | undefined;
}

export interface RobotsOptions {
  noindex?: boolean;
  nofollow?: boolean;
  noarchive?: boolean;
  nosnippet?: boolean;
}

export type RobotsMetadata = string | RobotsOptions;

export interface SEOMetadata {
  lang?: string;
  title?: string;
  description?: string;
  canonical?: string;
  hreflangs?: HreflangEntry[];
  openGraph?: OpenGraphMetadata;
  twitter?: TwitterMetadata;
  robots?: RobotsMetadata;
  jsonLd?: Record<string, any> | Array<Record<string, any>> | string;
}

const DEFAULT_LANG = 'id';

/**
 * Applies a full or partial SEOMetadata payload to the current document.
 * Purges and reconciles engine-managed tags to prevent tag leaks or stale metadata across SPA transitions.
 */
export const applySEOMetadata = (metadata: SEOMetadata): void => {
  if (typeof document === 'undefined') return;

  // 1. HTML Document Language
  setHtmlLang(metadata.lang || DEFAULT_LANG);

  // 2. Document Title
  if (metadata.title !== undefined) {
    document.title = metadata.title;
  }

  // 3. Meta Description
  let descMeta = document.querySelector('meta[name="description"]');
  if (metadata.description !== undefined && metadata.description !== null) {
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', metadata.description);
    descMeta.setAttribute('data-seo-engine', 'description');
  } else if (descMeta && descMeta.getAttribute('data-seo-engine') === 'description') {
    descMeta.remove();
  }

  // 4. Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (metadata.canonical !== undefined && metadata.canonical !== null) {
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', metadata.canonical);
    canonicalLink.setAttribute('data-seo-engine', 'canonical');
  } else if (canonicalLink && canonicalLink.getAttribute('data-seo-engine') === 'canonical') {
    canonicalLink.remove();
  }

  // 5. Hreflang Alternate Links
  // Always clear ALL existing hreflang tags to prevent stale cross-route leaks
  clearHreflangs();
  if (Array.isArray(metadata.hreflangs) && metadata.hreflangs.length > 0) {
    metadata.hreflangs.forEach(({ lang, href }) => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', lang);
      link.setAttribute('href', href);
      link.setAttribute('data-seo-engine', 'hreflang');
      document.head.appendChild(link);
    });
  }

  // 6. OpenGraph Meta Tags
  // Clean previously managed engine OG tags
  document.querySelectorAll('meta[data-seo-engine="og"]').forEach(el => el.remove());
  if (metadata.openGraph) {
    const ogMap: Record<string, string | undefined> = {
      'og:title': metadata.openGraph.title,
      'og:description': metadata.openGraph.description,
      'og:type': metadata.openGraph.type,
      'og:url': metadata.openGraph.url,
      'og:image': metadata.openGraph.image,
      'og:site_name': metadata.openGraph.siteName,
      'og:locale': metadata.openGraph.locale,
    };

    // Add any extra custom properties in openGraph
    Object.keys(metadata.openGraph).forEach(key => {
      if (['title', 'description', 'type', 'url', 'image', 'siteName', 'locale'].includes(key)) return;
      const propKey = key.startsWith('og:') ? key : `og:${key}`;
      ogMap[propKey] = metadata.openGraph![key];
    });

    Object.entries(ogMap).forEach(([prop, val]) => {
      if (val !== undefined && val !== null) {
        let ogMeta = document.querySelector(`meta[property="${prop}"]`);
        if (!ogMeta) {
          ogMeta = document.createElement('meta');
          ogMeta.setAttribute('property', prop);
          document.head.appendChild(ogMeta);
        }
        ogMeta.setAttribute('content', val);
        ogMeta.setAttribute('data-seo-engine', 'og');
      }
    });
  }

  // 7. Twitter Meta Tags
  // Clean previously managed engine Twitter tags
  document.querySelectorAll('meta[data-seo-engine="twitter"]').forEach(el => el.remove());
  if (metadata.twitter) {
    const twMap: Record<string, string | undefined> = {
      'twitter:card': metadata.twitter.card,
      'twitter:title': metadata.twitter.title,
      'twitter:description': metadata.twitter.description,
      'twitter:image': metadata.twitter.image,
    };

    // Add any extra custom properties in twitter
    Object.keys(metadata.twitter).forEach(key => {
      if (['card', 'title', 'description', 'image'].includes(key)) return;
      const nameKey = key.startsWith('twitter:') ? key : `twitter:${key}`;
      twMap[nameKey] = metadata.twitter![key];
    });

    Object.entries(twMap).forEach(([name, val]) => {
      if (val !== undefined && val !== null) {
        let twMeta = document.querySelector(`meta[name="${name}"]`);
        if (!twMeta) {
          twMeta = document.createElement('meta');
          twMeta.setAttribute('name', name);
          document.head.appendChild(twMeta);
        }
        twMeta.setAttribute('content', val);
        twMeta.setAttribute('data-seo-engine', 'twitter');
      }
    });
  }

  // 8. Robots Meta Tag
  let robotsMeta = document.querySelector('meta[name="robots"]');
  if (metadata.robots !== undefined && metadata.robots !== null) {
    let robotsStr = '';
    if (typeof metadata.robots === 'string') {
      robotsStr = metadata.robots;
    } else {
      const parts: string[] = [];
      if (metadata.robots.noindex) parts.push('noindex');
      else parts.push('index');
      if (metadata.robots.nofollow) parts.push('nofollow');
      else parts.push('follow');
      if (metadata.robots.noarchive) parts.push('noarchive');
      if (metadata.robots.nosnippet) parts.push('nosnippet');
      robotsStr = parts.join(', ');
    }

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', robotsStr);
    robotsMeta.setAttribute('data-seo-engine', 'robots');
  } else if (robotsMeta && robotsMeta.getAttribute('data-seo-engine') === 'robots') {
    robotsMeta.remove();
  }

  // 9. JSON-LD Structured Data (reconcile prerendered data-seo-managed and stale homepage FAQPage without touching global WebSite/Organization)
  reconcileAndInjectJsonLd(metadata.jsonLd, {
    lang: metadata.lang || DEFAULT_LANG,
    title: metadata.title,
    description: metadata.description,
    canonical: metadata.canonical,
  });
};

const SITE_ORIGIN = 'https://papaninteraktif.com';
const NON_GAME_APP_IDS = new Set(['nusaboard', 'rimba-pedia', 'mewarnai', 'belajar-angka']);

function collectVisibleGameMentions(): Array<Record<string, any>> {
  if (typeof document === 'undefined') return [];
  const root = document.getElementById('root');
  if (!root) return [];
  const seen = new Set<string>();
  const mentions: Array<Record<string, any>> = [];
  const anchors = root.querySelectorAll<HTMLAnchorElement>('a[href^="/game/"], a[href^="/en/game/"]');
  anchors.forEach((a) => {
    const rawHref = a.getAttribute('href') || '';
    const m = rawHref.match(/^\/(?:en\/)?game\/([^/?#]+)/);
    if (!m) return;
    let decodedId = m[1];
    try {
      decodedId = decodeURIComponent(m[1]);
    } catch {}
    const encodedId = encodeURIComponent(decodedId);
    const productId = `${SITE_ORIGIN}/game/${encodedId}#app`;
    if (seen.has(productId)) return;
    seen.add(productId);
    const isNonGame = NON_GAME_APP_IDS.has(decodedId);
    const label = (a.textContent || '').trim().split('—')[0].trim();
    const node: Record<string, any> = {
      '@type': isNonGame ? ['WebApplication', 'LearningResource'] : ['VideoGame', 'WebApplication'],
      '@id': productId,
      url: `${SITE_ORIGIN}${rawHref.startsWith('/en/game/') ? '/en/game/' : '/game/'}${encodedId}`,
    };
    if (label && label.length <= 80) {
      node.name = label;
    }
    mentions.push(node);
  });
  return mentions;
}

function normalizeEntityPayload(
  payload: Record<string, any> | Array<Record<string, any>>,
  ctx: { lang: string; title?: string; description?: string; canonical?: string }
): Record<string, any> | Array<Record<string, any>> {
  if (!ctx.canonical) return payload;
  const canonical = ctx.canonical;
  const lang = ctx.lang || DEFAULT_LANG;

  // Flatten top-level array or single object into @graph nodes when Article is present so WebPage/Article/BreadcrumbList share one unified graph
  const rawNodes: Array<Record<string, any>> = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as any)['@graph'])
      ? (payload as any)['@graph']
      : [payload];

  const hasArticle = rawNodes.some((n) => n && (n['@type'] === 'Article' || (Array.isArray(n['@type']) && n['@type'].includes('Article'))));
  if (!hasArticle) {
    return payload;
  }

  let hasWebPage = false;
  let articleId = `${canonical}#article`;
  let breadcrumbId: string | undefined;
  let articleHeadline = ctx.title || '';
  let articleDescription = ctx.description || '';

  const normalizedNodes: Array<Record<string, any>> = rawNodes.map((orig) => {
    const node: Record<string, any> = { ...orig };
    delete node['@context'];

    if (node['@type'] === 'WebPage') {
      hasWebPage = true;
      node['@id'] = node['@id'] || canonical;
      node.url = node.url || canonical;
      node.inLanguage = node.inLanguage || lang;
      node.isPartOf = node.isPartOf || { '@id': `${SITE_ORIGIN}/#website` };
      node.publisher = node.publisher || { '@id': `${SITE_ORIGIN}/#organization` };
      return node;
    }

    if (node['@type'] === 'Article') {
      articleId = node['@id'] || `${canonical}#article`;
      node['@id'] = articleId;
      node.url = node.url || canonical;
      node.inLanguage = node.inLanguage || lang;
      node.isPartOf = { '@id': `${SITE_ORIGIN}/#website` };
      node.author = { '@id': `${SITE_ORIGIN}/#founder` };
      node.publisher = { '@id': `${SITE_ORIGIN}/#organization` };
      node.mainEntityOfPage = { '@id': canonical };
      if (!articleHeadline && typeof node.headline === 'string') articleHeadline = node.headline;
      if (!articleDescription && typeof node.description === 'string') articleDescription = node.description;
      if (!node.mentions) {
        const mentions = collectVisibleGameMentions();
        if (mentions.length > 0) {
          node.mentions = mentions;
        }
      }
      return node;
    }

    if (node['@type'] === 'BreadcrumbList') {
      breadcrumbId = node['@id'] || `${canonical}#breadcrumb`;
      node['@id'] = breadcrumbId;
      if (Array.isArray(node.itemListElement) && (canonical.includes('/jurnal-guru/') || canonical.includes('/en/journal/'))) {
        const isEnJournal = canonical.includes('/en/journal/');
        node.itemListElement = node.itemListElement.map((el: any, idx: number) => {
          if (!el || typeof el !== 'object') return el;
          const pos = el.position ?? idx + 1;
          if (pos === 1) {
            return { ...el, position: 1, item: isEnJournal ? `${SITE_ORIGIN}/en/` : `${SITE_ORIGIN}/` };
          }
          if (pos === 2) {
            return { ...el, position: 2, item: isEnJournal ? `${SITE_ORIGIN}/en/journal` : `${SITE_ORIGIN}/jurnal-guru` };
          }
          if (pos === 3) {
            return { ...el, position: 3, item: canonical };
          }
          return el;
        });
      }
      return node;
    }

    return node;
  });

  if (!hasWebPage) {
    const webPageNode: Record<string, any> = {
      '@type': 'WebPage',
      '@id': canonical,
      url: canonical,
      name: articleHeadline || ctx.title || canonical,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
      publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      mainEntity: { '@id': articleId },
    };
    if (articleDescription) {
      webPageNode.description = articleDescription;
    }
    if (breadcrumbId) {
      webPageNode.breadcrumb = { '@id': breadcrumbId };
    }
    normalizedNodes.unshift(webPageNode);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': normalizedNodes,
  };
}

function reconcileAndInjectJsonLd(
  jsonLd: SEOMetadata['jsonLd'],
  ctx: { lang: string; title?: string; description?: string; canonical?: string }
): void {
  if (typeof document === 'undefined') return;

  document.querySelectorAll('script[type="application/ld+json"][data-seo-engine="jsonld"], script[type="application/ld+json"][data-seo-managed="true"]').forEach(el => el.remove());

  const canonicalPath = ctx.canonical
    ? ctx.canonical.replace(/^https?:\/\/[^/]+/, '') || '/'
    : (typeof window !== 'undefined' ? window.location.pathname : '/');
  const isHomeRoute = canonicalPath === '/' || canonicalPath === '/index.html' || canonicalPath === '/en' || canonicalPath === '/en/';
  if (!isHomeRoute || (jsonLd !== undefined && jsonLd !== null)) {
    document.querySelectorAll('script[type="application/ld+json"][data-homepage-faq]').forEach(el => el.remove());
  }

  if (jsonLd !== undefined && jsonLd !== null) {
    const finalPayload = typeof jsonLd === 'string'
      ? jsonLd
      : normalizeEntityPayload(jsonLd, ctx);
    const jsonLdScript = document.createElement('script');
    jsonLdScript.setAttribute('type', 'application/ld+json');
    jsonLdScript.setAttribute('data-seo-engine', 'jsonld');
    jsonLdScript.textContent = typeof finalPayload === 'string'
      ? finalPayload
      : JSON.stringify(finalPayload, null, 2);
    document.head.appendChild(jsonLdScript);
  }
}

/**
 * Reconciles and injects normalized page JSON-LD without altering existing document title/description handling.
 */
export const applyJsonLd = (
  jsonLd: Record<string, any> | Array<Record<string, any>>,
  ctx: { lang?: string; title?: string; description?: string; canonical: string }
): void => {
  reconcileAndInjectJsonLd(jsonLd, {
    lang: ctx.lang || DEFAULT_LANG,
    title: ctx.title,
    description: ctx.description,
    canonical: ctx.canonical,
  });
};

/**
 * Removes all engine-managed SEO metadata tags from the document head
 * and resets html language to default.
 */
export const clearEngineSEOMetadata = (): void => {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('[data-seo-engine], script[type="application/ld+json"][data-seo-managed="true"]').forEach(el => el.remove());
  clearHreflangs();
  setHtmlLang(DEFAULT_LANG);
};

// ==========================================
// LEGACY HELPER EXPORTS (FOR BACKWARD COMPATIBILITY)
// ==========================================

export const setMeta = (name: string, content: string, isProperty = false) => {
  if (typeof document === 'undefined') return;
  const attr = isProperty ? 'property' : 'name';
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const updateHreflang = (lang: string, url: string) => {
  if (typeof document === 'undefined') return;
  let link = document.querySelector(`link[rel="alternate"][hreflang="${lang}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', lang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
};

export const setCanonical = (url: string) => {
  if (typeof document === 'undefined') return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
};

export const setHtmlLang = (lang: string) => {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
};

export const clearHreflangs = () => {
  if (typeof document === 'undefined') return;
  const links = document.querySelectorAll('link[rel="alternate"][hreflang]');
  links.forEach(link => link.remove());
};

export const clearCanonical = () => {
  // Retained for backward compatibility
};
