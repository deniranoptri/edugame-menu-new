import {
  PRODUCT_CATALOG_LITE_LIST,
  ProductCatalogLiteEntry,
} from './data/productCatalogLite';

export type SupportedLocale = 'id' | 'en';

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['id', 'en'] as const;
export const DEFAULT_LOCALE: SupportedLocale = 'id';
export const SITE_ORIGIN = 'https://papaninteraktif.com';

export type AppView =
  | 'home'
  | 'privacy'
  | 'contact'
  | 'about'
  | 'blog'
  | 'blogEn'
  | 'articleIfpMedia'
  | 'articleGuideIfp'
  | 'articleIfpActivities'
  | 'articleMathIfp'
  | 'articleMatematikaIfp'
  | 'articleIpaIfp'
  | 'articleBahasaIfp'
  | 'articleBahasaIndonesiaIfp'
  | 'articleEnglishIfp'
  | 'articleIpsIfp'
  | 'articleAktivitasIpsIfp'
  | 'articleGamificationIfp'
  | 'articleGamificationIfpEn'
  | 'articleDifferentiatedIfpEn'
  | 'articleInkuiriIfpEn'
  | 'articlePjblIfpEn'
  | 'articleSteamIfpEn'
  | 'articleFlippedIfpEn'
  | 'articleStationRotationIfpEn'
  | 'articleVisualIfpEn'
  | 'articleCollaborativeIfpEn'
  | 'articleAssessmentIfpEn'
  | 'articleDiagnosticIfpEn'
  | 'articleDeepLearningIfpEn'
  | 'articleAuthenticAssessmentIfpEn'
  | 'articleReflectiveLearningIfpEn'
  | 'articleCooperativeIfpEn'
  | 'articleClassroomManagementIfpEn'
  | 'articleSteamIfp'
  | 'articlePseIfp'
  | 'articlePseIfpEn'
  | 'articleInkuiriIfp'
  | 'articleFlippedIfp'
  | 'articleStationRotationIfp'
  | 'articleVisualIfp'
  | 'articleAssessmentIfp'
  | 'articleCollaborativeIfp'
  | 'articleClassroomManagementIfp'
  | 'articleIfpFeatures'
  | 'articleChooseIfp'
  | 'articleDifferentiatedIfp'
  | 'articleDeepLearningIfp'
  | 'articleModuleIfp'
  | 'articleInclusiveIfp'
  | 'articlePjblIfp'
  | 'articleDiagnosticIfp'
  | 'articleReflectionIfp'
  | 'articleDigitalLiteracyIfp'
  | 'articleAuthenticAssessmentIfp'
  | 'articlePblIfp'
  | 'articlePblIfpEn'
  | 'articleCooperativeIfp'
  | 'articleSeniRupaIfp'
  | 'articlePjokIfp'
  | 'articlePancasilaIfp'
  | 'articleKkaIfp'
  | 'articlePaiIfp'
  | 'articleGameIfpId'
  | 'articleInteractiveWhiteboardGamesEn'
  | 'gameDetail'
  | 'hubKids'
  | 'hubLogic'
  | 'hubIfp'
  | 'guideIfp'
  | 'guideKids'
  | 'notfound';

export type ParsedRouteType = Exclude<AppView, 'notfound'> | 'unknown';

export interface ParsedRoute {
  locale: SupportedLocale;
  type: ParsedRouteType;
  slug?: string;
  normalizedPath: string;
}

export interface ResolvedRouteState {
  locale: SupportedLocale;
  view: AppView;
  selectedGameId: string | null;
  isNotFound: boolean;
  normalizedPath: string;
}

export type ProductPublicationStatus = 'published' | 'development_unindexed';

export interface CanonicalProductRouteEntry {
  id: string;
  encodedId: string;
  idPath: string;
  enPath: string;
  hasEnglishProfile: boolean;
  idPublicationStatus: ProductPublicationStatus;
  enPublicationStatus: ProductPublicationStatus;
  gameplaySchemaInLanguage: ProductCatalogLiteEntry['schemaInLanguage'];
  verificationStatus: ProductCatalogLiteEntry['verificationStatus'];
}

export interface CanonicalProductResolution {
  canonicalId: string;
  encodedId: string;
  idPath: string;
  enPath: string;
  canonicalPath: string;
  publicPath: string;
  isPublishedInLocale: boolean;
  hasEnglishProfile: boolean;
  publicationStatus: ProductPublicationStatus;
}

export interface ArticleRouteEntry {
  key: string;
  idView: AppView;
  idPath: string;
  enView: AppView | null;
  enPath: string | null;
  isBilingualPair: boolean;
}

export interface PlannedFutureRouteEntry {
  key: string;
  idPath: string;
  plannedEnPath: string;
  status: 'planned' | 'planned_research_pending' | 'published';
  routable: boolean;
  indexable: boolean;
  inSitemap: boolean;
}

export interface AlternateRouteResolution {
  path: string;
  view: AppView;
  targetLocale: SupportedLocale;
  exactMatch: boolean;
  fallbackReason?: 'journal_index' | 'home';
}

/**
 * Single authoritative list of published & indexable English product routes.
 * As of PR03F-06/07, all 50 canonical MANDAI products are published in both
 * Indonesian (/game/:id) and English (/en/game/:id) with verified profiles.
 * Actual gameplay language remains strictly tracked in
 * `productProfiles.languageAvailability.schemaInLanguage`.
 */
export const PUBLISHED_EN_PRODUCT_IDS: readonly string[] = PRODUCT_CATALOG_LITE_LIST.map(
  (profile) => profile.id
);

export const PUBLISHED_EN_PRODUCT_ID_SET: ReadonlySet<string> = new Set(
  PUBLISHED_EN_PRODUCT_IDS.map((id) => id.toLowerCase())
);

/**
 * Safe URL slug decoding. Never throws on malformed percent sequences.
 */
export const safeDecodeSlug = (slug: string): string => {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
};

/**
 * Idempotent single-pass URL slug encoding.
 * Decodes first so already-encoded legacy space IDs (e.g. `Aksi%20Ambulans`)
 * never become double-encoded (`Aksi%2520Ambulans`).
 */
export const safeEncodeSlug = (slug: string): string => {
  const decoded = safeDecodeSlug(slug);
  return encodeURIComponent(decoded);
};

export const CANONICAL_PRODUCT_ROUTES: readonly CanonicalProductRouteEntry[] = PRODUCT_CATALOG_LITE_LIST.map(
  (profile) => {
    const encodedId = safeEncodeSlug(profile.id);
    const isEnPublished = PUBLISHED_EN_PRODUCT_ID_SET.has(profile.id.toLowerCase());
    return {
      id: profile.id,
      encodedId,
      idPath: `/game/${encodedId}`,
      enPath: `/en/game/${encodedId}`,
      hasEnglishProfile: profile.hasEnglishProfile,
      idPublicationStatus: 'published',
      enPublicationStatus: isEnPublished ? 'published' : 'development_unindexed',
      gameplaySchemaInLanguage: profile.schemaInLanguage,
      verificationStatus: profile.verificationStatus,
    };
  }
);

export const CANONICAL_PRODUCT_MAP: ReadonlyMap<string, CanonicalProductRouteEntry> = new Map(
  CANONICAL_PRODUCT_ROUTES.map((entry) => [entry.id.toLowerCase(), entry])
);

export const resolveCanonicalProductEntry = (rawId: string): CanonicalProductRouteEntry | null => {
  if (!rawId) return null;
  const decoded = safeDecodeSlug(rawId).trim();
  if (!decoded) return null;
  return CANONICAL_PRODUCT_MAP.get(decoded.toLowerCase()) ?? null;
};

export const isPublishedProductRoute = (rawId: string, locale: SupportedLocale): boolean => {
  const entry = resolveCanonicalProductEntry(rawId);
  if (!entry) return false;
  return locale === 'en'
    ? entry.enPublicationStatus === 'published'
    : entry.idPublicationStatus === 'published';
};

export const resolveCanonicalProductRoute = (
  rawId: string,
  locale: SupportedLocale
): CanonicalProductResolution | null => {
  const entry = resolveCanonicalProductEntry(rawId);
  if (!entry) return null;
  const isPublishedInLocale =
    locale === 'en'
      ? entry.enPublicationStatus === 'published'
      : entry.idPublicationStatus === 'published';
  const publicationStatus: ProductPublicationStatus =
    locale === 'en' ? entry.enPublicationStatus : entry.idPublicationStatus;

  return {
    canonicalId: entry.id,
    encodedId: entry.encodedId,
    idPath: entry.idPath,
    enPath: entry.enPath,
    canonicalPath: locale === 'en' ? entry.enPath : entry.idPath,
    publicPath: locale === 'en' && isPublishedInLocale ? entry.enPath : entry.idPath,
    isPublishedInLocale,
    hasEnglishProfile: entry.hasEnglishProfile,
    publicationStatus,
  };
};

/**
 * Public client-side product route builder.
 * Routes to `/en/game/:id` only when locale === 'en' AND route is published in English;
 * otherwise routes safely to the canonical Indonesian product page `/game/:id`.
 */
export const getProductNavigationPath = (rawId: string, locale: SupportedLocale): string => {
  const resolved = resolveCanonicalProductRoute(rawId, locale);
  if (resolved) {
    return resolved.publicPath;
  }
  const encodedId = safeEncodeSlug(rawId);
  return `/game/${encodedId}`;
};

export interface CanonicalRouteMatrixRow {
  id: string;
  locale: SupportedLocale;
  path: string;
  publicationStatus: ProductPublicationStatus;
  hasEnglishProfile: boolean;
}

/**
 * Returns the complete 100-entry canonical product route matrix (50 ID + 50 EN)
 * with explicit publication status for PR03F-06/07 international SEO staging.
 */
export const getAllCanonicalProductRouteMatrix = (): readonly CanonicalRouteMatrixRow[] =>
  CANONICAL_PRODUCT_ROUTES.flatMap((entry) => [
    {
      id: entry.id,
      locale: 'id' as const,
      path: entry.idPath,
      publicationStatus: entry.idPublicationStatus,
      hasEnglishProfile: entry.hasEnglishProfile,
    },
    {
      id: entry.id,
      locale: 'en' as const,
      path: entry.enPath,
      publicationStatus: entry.enPublicationStatus,
      hasEnglishProfile: entry.hasEnglishProfile,
    },
  ]);

/**
 * Controlled local-development preview gate for unpublished `/en/game/:id` routes.
 * Active ONLY on loopback (`localhost` / `127.0.0.1`) with explicit `?dev_preview=1`.
 * Public/production hosts ALWAYS return false.
 */
export const isLocalDevPreviewEnabled = (): boolean => {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  const isLoopback = host === '127.0.0.1' || host === 'localhost';
  if (!isLoopback) return false;
  try {
    return new URLSearchParams(window.location.search).get('dev_preview') === '1';
  } catch {
    return false;
  }
};

/**
 * Authoritative registry of all 59 active Teacher Journal articles
 * (19 verified reciprocal ID <-> EN pairs including the bilingual flagship guide + 21 Indonesian-only articles).
 * Synchronized with `seo/article-registry.json`.
 */
export const ARTICLE_ROUTE_REGISTRY: readonly ArticleRouteEntry[] = [
  // Flagship Bilingual ID <-> EN Guide (PR03F-06/07)
  {
    key: 'flagshipIfpInteractiveWhiteboardGames',
    idView: 'articleGameIfpId',
    idPath: '/jurnal-guru/game-ifp',
    enView: 'articleInteractiveWhiteboardGamesEn',
    enPath: '/en/journal/interactive-whiteboard-games',
    isBilingualPair: true,
  },
  // 18 Verified Bilingual ID <-> EN Pairs
  {
    key: 'gamification',
    idView: 'articleGamificationIfp',
    idPath: '/jurnal-guru/gamifikasi-pembelajaran-menggunakan-ifp',
    enView: 'articleGamificationIfpEn',
    enPath: '/en/journal/gamification-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'steam',
    idView: 'articleSteamIfp',
    idPath: '/jurnal-guru/pembelajaran-steam-menggunakan-ifp',
    enView: 'articleSteamIfpEn',
    enPath: '/en/journal/steam-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'pse',
    idView: 'articlePseIfp',
    idPath: '/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp',
    enView: 'articlePseIfpEn',
    enPath: '/en/journal/social-emotional-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'inquiry',
    idView: 'articleInkuiriIfp',
    idPath: '/jurnal-guru/pembelajaran-berbasis-inkuiri-menggunakan-ifp',
    enView: 'articleInkuiriIfpEn',
    enPath: '/en/journal/inquiry-based-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'flipped',
    idView: 'articleFlippedIfp',
    idPath: '/jurnal-guru/flipped-classroom-menggunakan-ifp',
    enView: 'articleFlippedIfpEn',
    enPath: '/en/journal/flipped-classroom-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'stationRotation',
    idView: 'articleStationRotationIfp',
    idPath: '/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp',
    enView: 'articleStationRotationIfpEn',
    enPath: '/en/journal/blended-learning-station-rotation-using-ifp',
    isBilingualPair: true,
  },
  {
    key: 'visual',
    idView: 'articleVisualIfp',
    idPath: '/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp',
    enView: 'articleVisualIfpEn',
    enPath: '/en/journal/visual-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'formativeAssessment',
    idView: 'articleAssessmentIfp',
    idPath: '/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas',
    enView: 'articleAssessmentIfpEn',
    enPath: '/en/journal/formative-assessment-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'collaborative',
    idView: 'articleCollaborativeIfp',
    idPath: '/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas',
    enView: 'articleCollaborativeIfpEn',
    enPath: '/en/journal/collaborative-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'classroomManagement',
    idView: 'articleClassroomManagementIfp',
    idPath: '/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp',
    enView: 'articleClassroomManagementIfpEn',
    enPath: '/en/journal/classroom-management-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'differentiated',
    idView: 'articleDifferentiatedIfp',
    idPath: '/jurnal-guru/pembelajaran-berdiferensiasi-menggunakan-ifp-di-kelas',
    enView: 'articleDifferentiatedIfpEn',
    enPath: '/en/journal/differentiated-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'deepLearning',
    idView: 'articleDeepLearningIfp',
    idPath: '/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas',
    enView: 'articleDeepLearningIfpEn',
    enPath: '/en/journal/meaningful-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'pjbl',
    idView: 'articlePjblIfp',
    idPath: '/jurnal-guru/pembelajaran-berbasis-proyek-menggunakan-ifp',
    enView: 'articlePjblIfpEn',
    enPath: '/en/journal/project-based-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'diagnosticAssessment',
    idView: 'articleDiagnosticIfp',
    idPath: '/jurnal-guru/asesmen-diagnostik-menggunakan-ifp-di-kelas',
    enView: 'articleDiagnosticIfpEn',
    enPath: '/en/journal/diagnostic-assessment-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'reflectiveLearning',
    idView: 'articleReflectionIfp',
    idPath: '/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas',
    enView: 'articleReflectiveLearningIfpEn',
    enPath: '/en/journal/reflective-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'authenticAssessment',
    idView: 'articleAuthenticAssessmentIfp',
    idPath: '/jurnal-guru/asesmen-autentik-menggunakan-ifp-di-kelas',
    enView: 'articleAuthenticAssessmentIfpEn',
    enPath: '/en/journal/authentic-assessment-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'pbl',
    idView: 'articlePblIfp',
    idPath: '/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp',
    enView: 'articlePblIfpEn',
    enPath: '/en/journal/problem-based-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },
  {
    key: 'cooperative',
    idView: 'articleCooperativeIfp',
    idPath: '/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp',
    enView: 'articleCooperativeIfpEn',
    enPath: '/en/journal/cooperative-learning-using-interactive-flat-panel',
    isBilingualPair: true,
  },

  // 21 Indonesian-Only Teacher Journal Articles
  {
    key: 'ifpMedia',
    idView: 'articleIfpMedia',
    idPath: '/jurnal-guru/memaksimalkan-ifp-sebagai-media-pembelajaran-interaktif',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'guideIfpArticle',
    idView: 'articleGuideIfp',
    idPath: '/jurnal-guru/panduan-menggunakan-ifp-untuk-pembelajaran-interaktif-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'ifpActivities',
    idView: 'articleIfpActivities',
    idPath: '/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'mathIfp',
    idView: 'articleMathIfp',
    idPath: '/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'matematikaIfp',
    idView: 'articleMatematikaIfp',
    idPath: '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'ipaIfp',
    idView: 'articleIpaIfp',
    idPath: '/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'bahasaIfp',
    idView: 'articleBahasaIfp',
    idPath: '/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'bahasaIndonesiaIfp',
    idView: 'articleBahasaIndonesiaIfp',
    idPath: '/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'englishIfp',
    idView: 'articleEnglishIfp',
    idPath: '/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'ipsIfp',
    idView: 'articleIpsIfp',
    idPath: '/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'aktivitasIpsIfp',
    idView: 'articleAktivitasIpsIfp',
    idPath: '/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'ifpFeatures',
    idView: 'articleIfpFeatures',
    idPath: '/jurnal-guru/fitur-ifp-untuk-pembelajaran-interaktif',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'chooseIfp',
    idView: 'articleChooseIfp',
    idPath: '/jurnal-guru/cara-memilih-ifp-untuk-pembelajaran-di-sekolah',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'moduleIfp',
    idView: 'articleModuleIfp',
    idPath: '/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'inclusiveIfp',
    idView: 'articleInclusiveIfp',
    idPath: '/jurnal-guru/pembelajaran-inklusif-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'digitalLiteracyIfp',
    idView: 'articleDigitalLiteracyIfp',
    idPath: '/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'seniRupaIfp',
    idView: 'articleSeniRupaIfp',
    idPath: '/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'pjokIfp',
    idView: 'articlePjokIfp',
    idPath: '/jurnal-guru/game-pjok-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'pancasilaIfp',
    idView: 'articlePancasilaIfp',
    idPath: '/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'kkaIfp',
    idView: 'articleKkaIfp',
    idPath: '/jurnal-guru/game-koding-kecerdasan-artifisial-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
  {
    key: 'paiIfp',
    idView: 'articlePaiIfp',
    idPath: '/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp',
    enView: null,
    enPath: null,
    isBilingualPair: false,
  },
] as const;

/**
 * Promoted Bilingual Supporting Routes (PR03F-06/07).
 * Previously planned in PR03F-03; now active, routable, indexable, and in sitemap.
 */
export const PLANNED_FUTURE_ROUTES: readonly PlannedFutureRouteEntry[] = [
  {
    key: 'hubKids',
    idPath: '/game-edukasi-anak',
    plannedEnPath: '/en/educational-games-for-kids',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
  {
    key: 'hubLogic',
    idPath: '/game-logika',
    plannedEnPath: '/en/logic-educational-games',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
  {
    key: 'guideKids',
    idPath: '/panduan/memilih-game-edukasi-anak',
    plannedEnPath: '/en/guides/choosing-educational-games-for-kids',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
  {
    key: 'about',
    idPath: '/about',
    plannedEnPath: '/en/about',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
  {
    key: 'contact',
    idPath: '/contact',
    plannedEnPath: '/en/contact',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
  {
    key: 'privacy',
    idPath: '/privacy-policy',
    plannedEnPath: '/en/privacy-policy',
    status: 'published',
    routable: true,
    indexable: true,
    inSitemap: true,
  },
] as const;

/**
 * Bilingual Flagship IFP & Interactive Whiteboard Article Route Contract (PR03F-06/07).
 * Uses the canonical `/en/journal/` architecture. Published, routable, and in sitemap.
 */
export const FUTURE_FLAGSHIP_ARTICLE_CONTRACT: PlannedFutureRouteEntry = {
  key: 'flagshipIfpInteractiveWhiteboardGames',
  idPath: '/jurnal-guru/game-ifp',
  plannedEnPath: '/en/journal/interactive-whiteboard-games',
  status: 'published',
  routable: true,
  indexable: true,
  inSitemap: true,
};

// Fast lookup maps derived from ARTICLE_ROUTE_REGISTRY
const ID_ARTICLE_BY_PATH = new Map<string, ArticleRouteEntry>();
const EN_ARTICLE_BY_PATH = new Map<string, ArticleRouteEntry>();
const ARTICLE_BY_VIEW = new Map<AppView, ArticleRouteEntry>();

for (const entry of ARTICLE_ROUTE_REGISTRY) {
  ID_ARTICLE_BY_PATH.set(entry.idPath, entry);
  ARTICLE_BY_VIEW.set(entry.idView, entry);
  if (entry.enPath && entry.enView) {
    EN_ARTICLE_BY_PATH.set(entry.enPath, entry);
    ARTICLE_BY_VIEW.set(entry.enView, entry);
  }
}

export const isArticleView = (view: AppView): boolean => ARTICLE_BY_VIEW.has(view);

/**
 * Normalizes a pathname by stripping query/hash and collapsing duplicate slashes.
 */
export const normalizePathname = (rawPath: string): string => {
  if (!rawPath) return '/';
  const withoutQueryOrHash = rawPath.split(/[?#]/)[0] || '/';
  const collapsed = withoutQueryOrHash.replace(/\/{2,}/g, '/');
  if (!collapsed.startsWith('/')) return `/${collapsed}`;
  return collapsed;
};

/**
 * Authoritative URL-based locale resolution.
 * Never reads browser language, Accept-Language, geolocation, or cookies.
 */
export const resolveLocaleFromPath = (pathname: string): SupportedLocale => {
  const normalized = normalizePathname(pathname);
  const parts = normalized.split('/').filter(Boolean);
  return parts[0] === 'en' ? 'en' : 'id';
};

/**
 * Deterministically parses any pathname into locale + canonical route type.
 */
export const parseLocalizedRoute = (pathname: string): ParsedRoute => {
  const normalizedPath = normalizePathname(pathname);
  const parts = normalizedPath.split('/').filter(Boolean);

  let locale: SupportedLocale = 'id';
  let rest = parts;

  if (parts[0] === 'en') {
    locale = 'en';
    rest = parts.slice(1);
  }

  const pathType = rest.length > 0 ? rest.join('/') : '';

  if (pathType === '' || pathType === 'index.html') {
    return { locale, type: 'home', normalizedPath: locale === 'en' ? '/en/' : '/' };
  }

  if (rest[0] === 'game' && rest.length === 2 && rest[1]) {
    return { locale, type: 'gameDetail', slug: rest[1], normalizedPath };
  }

  // Static bilingual & ID-only routes
  if (locale === 'id') {
    switch (pathType) {
      case 'game-edukasi-anak':
        return { locale, type: 'hubKids', normalizedPath };
      case 'game-logika':
        return { locale, type: 'hubLogic', normalizedPath };
      case 'game-edukasi-ifp':
        return { locale, type: 'hubIfp', normalizedPath };
      case 'privacy-policy':
        return { locale, type: 'privacy', normalizedPath };
      case 'contact':
        return { locale, type: 'contact', normalizedPath };
      case 'about':
        return { locale, type: 'about', normalizedPath };
      case 'jurnal-guru':
        return { locale, type: 'blog', normalizedPath };
      case 'panduan/penggunaan-ifp-papan-interaktif-digital':
        return { locale, type: 'guideIfp', normalizedPath };
      case 'panduan/memilih-game-edukasi-anak':
        return { locale, type: 'guideKids', normalizedPath };
      default: {
        const canonicalLookup = `/${pathType}`;
        const article = ID_ARTICLE_BY_PATH.get(canonicalLookup);
        if (article) {
          return { locale, type: article.idView as ParsedRouteType, normalizedPath: article.idPath };
        }
        return { locale, type: 'unknown', normalizedPath };
      }
    }
  }

  // English routes (`/en/*`)
  switch (pathType) {
    case 'educational-games-for-interactive-flat-panels':
      return { locale, type: 'hubIfp', normalizedPath: '/en/educational-games-for-interactive-flat-panels' };
    case 'educational-games-for-kids':
      return { locale, type: 'hubKids', normalizedPath: '/en/educational-games-for-kids' };
    case 'logic-educational-games':
      return { locale, type: 'hubLogic', normalizedPath: '/en/logic-educational-games' };
    case 'journal':
      return { locale, type: 'blogEn', normalizedPath: '/en/journal' };
    case 'guides/using-educational-games-on-interactive-flat-panels':
      return {
        locale,
        type: 'guideIfp',
        normalizedPath: '/en/guides/using-educational-games-on-interactive-flat-panels',
      };
    case 'guides/choosing-educational-games-for-kids':
      return {
        locale,
        type: 'guideKids',
        normalizedPath: '/en/guides/choosing-educational-games-for-kids',
      };
    case 'about':
      return { locale, type: 'about', normalizedPath: '/en/about' };
    case 'contact':
      return { locale, type: 'contact', normalizedPath: '/en/contact' };
    case 'privacy-policy':
      return { locale, type: 'privacy', normalizedPath: '/en/privacy-policy' };
    default: {
      const canonicalLookup = `/en/${pathType}`;
      const article = EN_ARTICLE_BY_PATH.get(canonicalLookup);
      if (article && article.enView) {
        return {
          locale,
          type: article.enView as ParsedRouteType,
          normalizedPath: article.enPath || canonicalLookup,
        };
      }
      return { locale, type: 'unknown', normalizedPath };
    }
  }
};

export interface ResolveRouteOptions {
  allowUnpublishedPreview?: boolean;
}

/**
 * Resolves a pathname into complete React App state synchronously.
 * Preserves `locale = 'en'` on unknown or unpublished `/en/*` paths so
 * localized 404 renders in English instead of flickering/reverting to Indonesian.
 * Unpublished `/en/game/:id` routes only render when `allowUnpublishedPreview` is explicitly true.
 */
export const resolveRouteState = (
  pathname: string,
  options?: ResolveRouteOptions
): ResolvedRouteState => {
  const parsed = parseLocalizedRoute(pathname);

  if (parsed.type === 'gameDetail' && parsed.slug) {
    const decodedSlug = safeDecodeSlug(parsed.slug);
    const canonicalEntry = resolveCanonicalProductEntry(decodedSlug);

    if (!canonicalEntry) {
      return {
        locale: parsed.locale,
        view: 'notfound',
        selectedGameId: null,
        isNotFound: true,
        normalizedPath: parsed.normalizedPath,
      };
    }

    if (
      parsed.locale === 'en' &&
      canonicalEntry.enPublicationStatus !== 'published' &&
      !options?.allowUnpublishedPreview
    ) {
      return {
        locale: 'en',
        view: 'notfound',
        selectedGameId: null,
        isNotFound: true,
        normalizedPath: parsed.normalizedPath,
      };
    }

    return {
      locale: parsed.locale,
      view: 'gameDetail',
      selectedGameId: canonicalEntry.id,
      isNotFound: false,
      normalizedPath: parsed.locale === 'en' ? canonicalEntry.enPath : canonicalEntry.idPath,
    };
  }

  if (parsed.type === 'unknown') {
    return {
      locale: parsed.locale,
      view: 'notfound',
      selectedGameId: null,
      isNotFound: true,
      normalizedPath: parsed.normalizedPath,
    };
  }

  return {
    locale: parsed.locale,
    view: parsed.type,
    selectedGameId: null,
    isNotFound: false,
    normalizedPath: parsed.normalizedPath,
  };
};

/**
 * Zero-flicker synchronous initial route resolver for `App.tsx` `useState` initializer.
 */
export const resolveInitialRouteState = (): ResolvedRouteState => {
  if (typeof window === 'undefined') {
    return {
      locale: DEFAULT_LOCALE,
      view: 'home',
      selectedGameId: null,
      isNotFound: false,
      normalizedPath: '/',
    };
  }
  return resolveRouteState(window.location.pathname, {
    allowUnpublishedPreview: isLocalDevPreviewEnabled(),
  });
};

export type RouteBuildKey =
  | 'home'
  | 'journal'
  | 'hubIfp'
  | 'guideIfp'
  | 'hubKids'
  | 'hubLogic'
  | 'guideKids'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'product';

/**
 * Deterministic localized path builder for internal navigation.
 */
export const buildLocalizedPath = (
  routeKey: RouteBuildKey,
  locale: SupportedLocale,
  params?: { productId?: string }
): string => {
  switch (routeKey) {
    case 'home':
      return locale === 'en' ? '/en/' : '/';
    case 'journal':
      return locale === 'en' ? '/en/journal' : '/jurnal-guru';
    case 'hubIfp':
      return locale === 'en'
        ? '/en/educational-games-for-interactive-flat-panels'
        : '/game-edukasi-ifp';
    case 'guideIfp':
      return locale === 'en'
        ? '/en/guides/using-educational-games-on-interactive-flat-panels'
        : '/panduan/penggunaan-ifp-papan-interaktif-digital';
    case 'hubKids':
      return locale === 'en' ? '/en/educational-games-for-kids' : '/game-edukasi-anak';
    case 'hubLogic':
      return locale === 'en' ? '/en/logic-educational-games' : '/game-logika';
    case 'guideKids':
      return locale === 'en'
        ? '/en/guides/choosing-educational-games-for-kids'
        : '/panduan/memilih-game-edukasi-anak';
    case 'about':
      return locale === 'en' ? '/en/about' : '/about';
    case 'contact':
      return locale === 'en' ? '/en/contact' : '/contact';
    case 'privacy':
      return locale === 'en' ? '/en/privacy-policy' : '/privacy-policy';
    case 'product':
      return getProductNavigationPath(params?.productId || '', locale);
  }
};

/**
 * Resolves the target URL when a user switches language (`id` <-> `en`).
 * Preserves exact page identity across all verified bilingual routes, and
 * falls back transparently to a safe target-language landing route when no
 * verified equivalent exists (never broken 404, never an unrelated article).
 */
export const resolveAlternateUrl = (
  currentPath: string,
  targetLocale: SupportedLocale
): AlternateRouteResolution => {
  const state = resolveRouteState(currentPath);

  // Already in target locale on a valid route
  if (state.locale === targetLocale && !state.isNotFound) {
    return {
      path: state.normalizedPath,
      view: state.view,
      targetLocale,
      exactMatch: true,
    };
  }

  // 404 / unknown route -> navigate cleanly to target locale home
  if (state.isNotFound) {
    return {
      path: buildLocalizedPath('home', targetLocale),
      view: 'home',
      targetLocale,
      exactMatch: false,
      fallbackReason: 'home',
    };
  }

  // Home <-> Home
  if (state.view === 'home') {
    return {
      path: buildLocalizedPath('home', targetLocale),
      view: 'home',
      targetLocale,
      exactMatch: true,
    };
  }

  // Teacher Journal index <-> EN Journal index
  if (state.view === 'blog' || state.view === 'blogEn') {
    return {
      path: buildLocalizedPath('journal', targetLocale),
      view: targetLocale === 'en' ? 'blogEn' : 'blog',
      targetLocale,
      exactMatch: true,
    };
  }

  // IFP Hub <-> EN IFP Hub
  if (state.view === 'hubIfp') {
    return {
      path: buildLocalizedPath('hubIfp', targetLocale),
      view: 'hubIfp',
      targetLocale,
      exactMatch: true,
    };
  }

  // IFP Guide <-> EN IFP Guide
  if (state.view === 'guideIfp') {
    return {
      path: buildLocalizedPath('guideIfp', targetLocale),
      view: 'guideIfp',
      targetLocale,
      exactMatch: true,
    };
  }

  // Kids Hub <-> EN Kids Hub
  if (state.view === 'hubKids') {
    return {
      path: buildLocalizedPath('hubKids', targetLocale),
      view: 'hubKids',
      targetLocale,
      exactMatch: true,
    };
  }

  // Logic Hub <-> EN Logic Hub
  if (state.view === 'hubLogic') {
    return {
      path: buildLocalizedPath('hubLogic', targetLocale),
      view: 'hubLogic',
      targetLocale,
      exactMatch: true,
    };
  }

  // Kids Guide <-> EN Kids Guide
  if (state.view === 'guideKids') {
    return {
      path: buildLocalizedPath('guideKids', targetLocale),
      view: 'guideKids',
      targetLocale,
      exactMatch: true,
    };
  }

  // About <-> EN About
  if (state.view === 'about') {
    return {
      path: buildLocalizedPath('about', targetLocale),
      view: 'about',
      targetLocale,
      exactMatch: true,
    };
  }

  // Contact <-> EN Contact
  if (state.view === 'contact') {
    return {
      path: buildLocalizedPath('contact', targetLocale),
      view: 'contact',
      targetLocale,
      exactMatch: true,
    };
  }

  // Privacy Policy <-> EN Privacy Policy
  if (state.view === 'privacy') {
    return {
      path: buildLocalizedPath('privacy', targetLocale),
      view: 'privacy',
      targetLocale,
      exactMatch: true,
    };
  }

  // Product detail pages
  if (state.view === 'gameDetail' && state.selectedGameId) {
    const resolved = resolveCanonicalProductRoute(state.selectedGameId, targetLocale);
    if (resolved && resolved.isPublishedInLocale) {
      return {
        path: resolved.canonicalPath,
        view: 'gameDetail',
        targetLocale,
        exactMatch: true,
      };
    }
    return {
      path: buildLocalizedPath('home', targetLocale),
      view: 'home',
      targetLocale,
      exactMatch: false,
      fallbackReason: 'home',
    };
  }

  // Teacher Journal articles (18 reciprocal pairs + 21 ID-only)
  const articleEntry = ARTICLE_BY_VIEW.get(state.view);
  if (articleEntry) {
    if (targetLocale === 'id') {
      return {
        path: articleEntry.idPath,
        view: articleEntry.idView,
        targetLocale: 'id',
        exactMatch: true,
      };
    }
    if (articleEntry.enPath && articleEntry.enView) {
      return {
        path: articleEntry.enPath,
        view: articleEntry.enView,
        targetLocale: 'en',
        exactMatch: true,
      };
    }
    // ID-only article -> safe EN Teacher Journal index (never an unrelated article)
    return {
      path: '/en/journal',
      view: 'blogEn',
      targetLocale: 'en',
      exactMatch: false,
      fallbackReason: 'journal_index',
    };
  }

  // Indonesian-only hubs, guides, legal/info pages -> safe EN home
  return {
    path: buildLocalizedPath('home', targetLocale),
    view: 'home',
    targetLocale,
    exactMatch: false,
    fallbackReason: 'home',
  };
};

/**
 * Checks whether the given path has a verified exact equivalent in `targetLocale`.
 */
export const isLocalizedRouteAvailable = (
  pathname: string,
  targetLocale: SupportedLocale
): boolean => {
  return resolveAlternateUrl(pathname, targetLocale).exactMatch;
};
