/**
 * MANDAI GLOBAL — PHASE 10D-01
 * Read-Only Published Catalog Projection Adapter
 *
 * Guarantees:
 * - Strictly allowlists lifecycleState === 'PUBLISHED_OBSERVED' (never exposes HOLD/future/draft items)
 * - Strictly separates product_resource (50) from article_resource (40)
 * - Preserves NusaBoard and Ruang.io under teaching_tools
 * - Preserves canonical route paths and legacy encoded slugs unmodified
 * - Distinguishes first-party subdomains from external destinations (e.g. Google Apps Script)
 * - Never fabricates missing products, grades, ratings, usage counts, or English translations
 */
import { PRIMARY_CATEGORY_ORDER } from './i18n.mjs';

const FORBIDDEN_FUTURE_TOKENS = /\b(bungas[\s_-]+world|my[\s_-]+amazing[\s_-]+self|hijaiyah[\s_-]+builder|eco[\s_-]+world[\s_-]+lab|garuda[\s_-]+race|dream[\s_-]+job[\s_-]+city)\b/i;

export function isEligiblePublishedDoc(doc) {
  if (!doc || typeof doc !== 'object') return false;
  if (doc.lifecycleState !== 'PUBLISHED_OBSERVED') return false;
  if (doc.searchEligible === false) return false;
  if (!doc.entityId || typeof doc.entityId !== 'string') return false;
  if (doc.entityKind !== 'product_resource' && doc.entityKind !== 'article_resource') return false;
  if (FORBIDDEN_FUTURE_TOKENS.test(doc.entityId)) return false;
  return true;
}

export function isSafeCanonicalRoute(routePath) {
  if (!routePath || typeof routePath !== 'string') return false;
  if (!routePath.startsWith('/')) return false;
  if (routePath.startsWith('//') || routePath.includes('..') || /[<>'"]/.test(routePath)) return false;
  if (/^(javascript|data|vbscript):/i.test(routePath)) return false;
  return true;
}

/**
 * Projects read-only R2 shared-core + locale shards + optional destination metadata
 * into a clean view model for the isolated Dashboard Foundation.
 */
export function buildCatalogProjection({ sharedCore, localeId, localeEn, destinationMetaById = {}, approvalRegister = null }) {
  const docs = Array.isArray(sharedCore?.documents) ? sharedCore.documents : [];
  const approvedIds = new Set(
    (approvalRegister?.decisions || [])
      .filter((d) => d.decision === 'APPROVED')
      .map((d) => `${d.entityId}:${d.correctionId}`)
  );

  const rejectedCount = { total: 0, reasons: {} };
  const products = [];
  const articles = [];

  for (const doc of docs) {
    if (!isEligiblePublishedDoc(doc)) {
      rejectedCount.total += 1;
      const reason = doc?.lifecycleState !== 'PUBLISHED_OBSERVED' ? 'NON_PUBLISHED_LIFECYCLE' : 'INVALID_OR_FUTURE_ENTITY';
      rejectedCount.reasons[reason] = (rejectedCount.reasons[reason] || 0) + 1;
      continue;
    }

    const pId = localeId?.projections?.[doc.entityId] || null;
    const pEn = localeEn?.projections?.[doc.entityId] || null;
    const dest = destinationMetaById[doc.entityId] || null;

    const idRoute = pId?.routePath || '';
    const enRoute = pEn?.routePath || '';
    if (!isSafeCanonicalRoute(idRoute)) {
      rejectedCount.total += 1;
      rejectedCount.reasons.UNSAFE_OR_MISSING_ROUTE = (rejectedCount.reasons.UNSAFE_OR_MISSING_ROUTE || 0) + 1;
      continue;
    }

    // Refuse accidental HOLD titles leaking through projections
    const titleCombined = `${pId?.title || ''} ${pEn?.title || ''}`;
    
    const releasedHijaiyah =
      doc.entityId === "21d93873-8f57-45f7-a8e0-0940cd08b6e6" &&
      doc.lifecycleState === 'PUBLISHED_OBSERVED' &&
      doc.searchEligible === true &&
      doc.primaryCategory === 'interactive_learning_media' &&
      doc.stageIds.includes('stage_sd') &&
      idRoute === "/learning/hijaiyah-builder-belajar-28-huruf-hijaiyah-interaktif" &&
      enRoute === "/en/learning/hijaiyah-builder-interactive-arabic-alphabet-for-kids";

    if (FORBIDDEN_FUTURE_TOKENS.test(titleCombined) &&
        !releasedHijaiyah) {
      rejectedCount.total += 1;
      rejectedCount.reasons.FORBIDDEN_FUTURE_TITLE = (rejectedCount.reasons.FORBIDDEN_FUTURE_TITLE || 0) + 1;
      continue;
    }

    const hostingClassification = dest?.hostingClassification || (doc.entityKind === 'article_resource' ? 'FIRST_PARTY_PORTAL_ROUTE' : 'UNKNOWN');
    const isExternal = hostingClassification !== 'FIRST_PARTY_SUBDOMAIN_INDEPENDENT' && hostingClassification !== 'FIRST_PARTY_PORTAL_ROUTE';
    const supportsFreeNoLoginNoInstall =
      !isExternal &&
      dest?.isFreeClaimed === true &&
      dest?.requiresLogin === false &&
      dest?.requiresInstallation === false;

    const appliedCorrections = Array.isArray(doc.overlayCorrectionsApplied) ? doc.overlayCorrectionsApplied : [];
    const ownerApprovedCorrections = appliedCorrections.filter((cid) => approvedIds.has(`${doc.entityId}:${cid}`));

    const item = {
      entityId: doc.entityId,
      entityKind: doc.entityKind,
      primaryCategory: doc.primaryCategory,
      secondaryCategories: Array.isArray(doc.secondaryCategories) ? doc.secondaryCategories : [],
      ...(Array.isArray(doc.academicTargets) ? {academicTargets: doc.academicTargets} : {}),
      stageIds: Array.isArray(doc.stageIds) ? doc.stageIds : [],
      gradeIds: Array.isArray(doc.gradeIds) ? doc.gradeIds : [],
      subjectIds: Array.isArray(doc.subjectIds) ? doc.subjectIds : [],
      topicIds: Array.isArray(doc.topicIds) ? doc.topicIds : [],
      verifiedModes: Array.isArray(doc.verifiedModes) ? doc.verifiedModes : [],
      verifiedFourPlayer: Boolean(doc.verifiedFourPlayer),
      gradeDerivationType: doc.gradeDerivationType || 'NONE',
      hasVerifiedStudentGrade: Boolean(doc.hasVerifiedStudentGrade),
      evidenceState: doc.evidenceState || 'UNVERIFIED',
      ownerApprovedCorrections,
      availableLocales: Array.isArray(doc.availableLocales) ? doc.availableLocales : ['id'],
      isIndonesianOnly: Boolean(doc.isIndonesianOnlyArticle) || !pEn || pEn.isAlternateLocaleFallback === true,
      hostingClassification,
      isExternalDestination: isExternal,
      supportsFreeNoLoginNoInstall,
      healthCheckStatus: dest?.healthCheckStatus || 'UNVERIFIED',
      localized: {
        id: {
          title: pId?.title || doc.entityId,
          description: pId?.description || '',
          routePath: idRoute,
          observedUrl: pId?.observedUrl || '',
          gradeDisplay: pId?.gradeDisplay || '',
          subjectDisplay: pId?.subjectDisplay || '',
          hasNativeLocale: Boolean(pId && !pId.isAlternateLocaleFallback),
        },
        en: {
          title: (pEn && !pEn.isAlternateLocaleFallback ? pEn.title : pId?.title) || doc.entityId,
          description: (pEn && !pEn.isAlternateLocaleFallback ? pEn.description : pId?.description) || '',
          routePath: isSafeCanonicalRoute(enRoute) ? enRoute : idRoute,
          observedUrl: (pEn && !pEn.isAlternateLocaleFallback ? pEn.observedUrl : pId?.observedUrl) || '',
          gradeDisplay: (pEn && !pEn.isAlternateLocaleFallback ? pEn.gradeDisplay : '') || '',
          subjectDisplay: (pEn && !pEn.isAlternateLocaleFallback ? pEn.subjectDisplay : '') || '',
          hasNativeLocale: Boolean(pEn && !pEn.isAlternateLocaleFallback),
        },
      },
    };

    if (doc.entityKind === 'product_resource') products.push(item);
    else articles.push(item);
  }

  products.sort((a, b) => a.localized.id.title.localeCompare(b.localized.id.title, 'id'));
  articles.sort((a, b) => a.localized.id.title.localeCompare(b.localized.id.title, 'id'));

  const categoryCounts = {};
  for (const catId of PRIMARY_CATEGORY_ORDER) {
    categoryCounts[catId] = 0;
  }
  for (const p of products) {
    if (p.primaryCategory in categoryCounts) categoryCounts[p.primaryCategory] += 1;
  }
  for (const a of articles) {
    if (a.primaryCategory in categoryCounts) categoryCounts[a.primaryCategory] += 1;
  }

  const stageCounts = {};
  const subjectCounts = {};
  for (const p of products) {
    for (const s of p.stageIds) stageCounts[s] = (stageCounts[s] || 0) + 1;
    for (const sub of p.subjectIds) subjectCounts[sub] = (subjectCounts[sub] || 0) + 1;
  }

  return {
    schemaVersion: '1.0.0',
    sourceIndexVersion: sharedCore?.indexVersion || 'unknown',
    sourceSchemaVersion: sharedCore?.schemaVersion || 'unknown',
    totals: {
      observedEligible: products.length + articles.length,
      products: products.length,
      articles: articles.length,
      rejected: rejectedCount.total,
      unknownGradeProducts: products.filter((p) => p.gradeIds.length === 0).length,
      externalDestinations: products.filter((p) => p.isExternalDestination).length,
      firstPartyClaimedFree: products.filter((p) => p.supportsFreeNoLoginNoInstall).length,
      idOnlyArticles: articles.filter((a) => a.isIndonesianOnly).length,
    },
    rejectedDetails: rejectedCount,
    categoryCounts,
    stageCounts,
    subjectCounts,
    products,
    articles,
    teachingTools: products.filter((p) => p.primaryCategory === 'teaching_tools'),
  };
}
