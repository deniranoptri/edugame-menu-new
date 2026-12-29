/**
 * MANDAI GLOBAL SEO 2.0 — PHASE 10C-R2
 * Pure ESM Bilingual Teacher-First Universal Search & Discovery Engine (v1.0.0-r2)
 * Preserves R1 (v1.0.0) untouched for exact rollback and reproducible comparison.
 */
import {
  normalizeText,
  sanitizeFilterObject,
  tokenizeIndexField,
} from './normalizer.mjs';
import { GENERIC_STOPWORDS, parseQueryIntent } from './intent-parser.mjs';
import { findFuzzyMatches } from './fuzzy-matcher.mjs';

export const RANKING_WEIGHTS_VERSION = '2.0.0-r2.1';

export const RANKING_WEIGHTS = Object.freeze({
  exactEntityIdOrTitle: 160,
  exactAlternateName: 145,
  phraseInTitle: 100,
  prefixTitle: 72,
  titleTokenExact: 34,
  titleTokenPrefix: 20,
  alternateNameTokenExact: 28,
  verifiedTopicMatch: 38,
  verifiedSubjectMatch: 28,
  verifiedGradeMatch: 20,
  explicitGradeEvidenceBonus: 12,
  verifiedStageMatch: 14,
  verifiedCategoryMatch: 24,
  verifiedModeMatch: 18,
  verifiedFourPlayerBonus: 22,
  verifiedDeviceMatch: 12,
  verifiedTeacherPurposeMatch: 20,
  keywordOrAliasExact: 18,
  descriptionTokenExact: 8,
  goalsTokenExact: 7,
  fuzzyTitleMatch: 14,
  fuzzyOtherMatch: 6,
  fuzzyPenaltyPerDistance: -6,
  requestedLocaleBonus: 4,
  alternateLocaleFallbackPenalty: -2,
  allQueryTokensMatchedBonus: 18,
});

const CATEGORY_ORDER = [
  'educational_games',
  'interactive_learning_media',
  'virtual_laboratories',
  'interactive_cinema',
  'teaching_tools',
  'teacher_journal',
];

const GRADE_ANCHOR_TOKENS = new Set(['kelas', 'kls', 'grade', 'gr']);
const ROMAN_GRADE_TOKENS = Object.freeze({
  1: 'i', 2: 'ii', 3: 'iii', 4: 'iv', 5: 'v', 6: 'vi',
  7: 'vii', 8: 'viii', 9: 'ix', 10: 'x', 11: 'xi', 12: 'xii',
});

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function lowerBound(arr, target) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function overlaps(docArr, filterArr) {
  if (!Array.isArray(docArr) || docArr.length === 0) return false;
  for (let i = 0; i < filterArr.length; i++) {
    if (docArr.includes(filterArr[i])) return true;
  }
  return false;
}

// MC10D: OR within each facet, AND across facets within the same target.
const ACADEMIC_KEYS = ['stageIds','gradeIds','subjectIds'];
function matchingAcademicGroups(doc, filters, skipFacetKey = null, textual = null) {
  if (!Array.isArray(doc.academicTargets)) return null;
  return doc.academicTargets.filter(group => ACADEMIC_KEYS.every(key =>
    (key === skipFacetKey || !filters?.[key] || overlaps(group[key], filters[key])) &&
    (!textual?.[key]?.length || overlaps(group[key], textual[key]))
  ));
}
export function matchesAcademicTargets(doc, filters, skipFacetKey = null, textual = null) {
  const groups = matchingAcademicGroups(doc, filters, skipFacetKey, textual);
  return groups === null || groups.length > 0;
}
export function academicFacetValues(doc, filters, key, textual = null) {
  const groups = matchingAcademicGroups(doc, filters, key, textual);
  return groups === null ? (doc[key] || []) :
    [...new Set(groups.flatMap(group => group[key] || []))];
}
export function matchesHardFilters(doc, filters, skipFacetKey = null) {
  if (!matchesAcademicTargets(doc, filters, skipFacetKey)) return false;
  if (!filters) return true;
  if (skipFacetKey !== 'categories' && filters.categories) {
    if (!filters.categories.includes(doc.primaryCategory)) return false;
  }
  if (skipFacetKey !== 'entityKinds' && filters.entityKinds) {
    if (!filters.entityKinds.includes(doc.entityKind)) return false;
  }
  if (skipFacetKey !== 'stageIds' && filters.stageIds) {
    if (!overlaps(doc.stageIds, filters.stageIds)) return false;
  }
  if (skipFacetKey !== 'gradeIds' && filters.gradeIds) {
    if (!overlaps(doc.gradeIds, filters.gradeIds)) return false;
  }
  if (skipFacetKey !== 'subjectIds' && filters.subjectIds) {
    if (!overlaps(doc.subjectIds, filters.subjectIds)) return false;
  }
  if (skipFacetKey !== 'topicIds' && filters.topicIds) {
    if (!overlaps(doc.topicIds, filters.topicIds)) return false;
  }
  if (skipFacetKey !== 'modes' && filters.modes) {
    if (!overlaps(doc.verifiedModes, filters.modes)) return false;
  }
  if (skipFacetKey !== 'devices' && filters.devices) {
    if (!overlaps(doc.verifiedDevices, filters.devices)) return false;
  }
  if (skipFacetKey !== 'locales' && filters.locales) {
    if (!overlaps(doc.availableLocales, filters.locales)) return false;
  }
  if (skipFacetKey !== 'teacherUseCases' && filters.teacherUseCases) {
    if (!overlaps(doc.teachingUseCaseIds, filters.teacherUseCases)) return false;
  }
  if (skipFacetKey !== 'fourPlayerOnly' && filters.fourPlayerOnly === true) {
    if (doc.verifiedFourPlayer !== true) return false;
  }
  return true;
}

function resolveProjection(doc, uiLocale, localeId, localeEn, allowLocaleFallback) {
  const idProj = localeId?.projections?.[doc.entityId] || null;
  const enProj = localeEn?.projections?.[doc.entityId] || null;

  if (uiLocale === 'en') {
    if (enProj) return { projection: enProj, displayLocale: 'en', localeFallbackUsed: false };
    if (allowLocaleFallback && idProj) return { projection: idProj, displayLocale: 'id', localeFallbackUsed: true };
    return null;
  }
  if (idProj) return { projection: idProj, displayLocale: 'id', localeFallbackUsed: false };
  if (allowLocaleFallback && enProj) return { projection: enProj, displayLocale: 'en', localeFallbackUsed: true };
  return null;
}

function buildTeacherSummary(doc, matchedFields, intent, fuzzyCorrections, totalScore) {
  const partsId = [];
  const partsEn = [];
  if (matchedFields.includes('exact_title') || matchedFields.includes('exact_alias')) {
    partsId.push('Cocok persis dengan nama produk/artikel');
    partsEn.push('Exact match on product/article title or alias');
  } else if (matchedFields.includes('phrase_title') || matchedFields.includes('prefix_title') || matchedFields.includes('title_token')) {
    partsId.push('Judul cocok langsung dengan kata kunci');
    partsEn.push('Direct title keyword match');
  }
  if (matchedFields.includes('topic')) {
    partsId.push('Sesuai topik terverifikasi');
    partsEn.push('Verified topic match');
  }
  if (matchedFields.includes('subject')) {
    partsId.push('Sesuai mata pelajaran terverifikasi');
    partsEn.push('Verified subject match');
  }
  if (matchedFields.includes('grade') || matchedFields.includes('stage')) {
    partsId.push(doc.gradeDerivationType === 'EXPLICIT_RANGE_OR_AGE' ? 'Sesuai rentang kelas eksplisit' : 'Sesuai jenjang/kelas');
    partsEn.push(doc.gradeDerivationType === 'EXPLICIT_RANGE_OR_AGE' ? 'Explicit verified grade range' : 'Verified grade/stage match');
  }
  if (matchedFields.includes('four_player')) {
    partsId.push('Terverifikasi 4 pemain / 2v2');
    partsEn.push('Verified 4-player / 2v2 support');
  }
  if (matchedFields.includes('teacher_purpose') || matchedFields.includes('category')) {
    partsId.push('Sesuai kebutuhan kategori/guru');
    partsEn.push('Matches educator purpose/category');
  }
  if (fuzzyCorrections.length > 0) {
    const corr = fuzzyCorrections.map((c) => `${c.from}→${c.to}`).join(', ');
    partsId.push(`Toleransi ejaan (${corr})`);
    partsEn.push(`Spelling recovery (${corr})`);
  }
  if (partsId.length === 0) {
    if (doc && intent && intent.tokens.length === 0) {
      partsId.push('Jelajah katalog terverifikasi');
      partsEn.push('Verified catalog browse');
    } else {
      partsId.push('Kecocokan deskripsi/kata kunci terverifikasi');
      partsEn.push('Verified keyword/description match');
    }
  }
  return {
    teacherSummaryId: `${partsId.join(' · ')} (skor=${totalScore})`,
    teacherSummaryEn: `${partsEn.join(' · ')} (score=${totalScore})`,
  };
}

export function createSearchEngine({ sharedCore, localeId, localeEn, manifest = null }) {
  if (!sharedCore || !Array.isArray(sharedCore.documents)) {
    throw new Error('INVALID_SEARCH_INDEX: sharedCore.documents missing');
  }

  const docs = sharedCore.documents;
  const docCount = docs.length;
  const precomputed = new Array(docCount);

  const idInverted = localeId?.invertedIndex || {};
  const enInverted = localeEn?.invertedIndex || {};
  const idVocab = localeId?.vocabByLength || {};
  const enVocab = localeEn?.vocabByLength || {};

  const combinedPostings = Object.create(null);
  const addPostingsFrom = (inv) => {
    for (const rawKey of Object.keys(inv)) {
      const idxList = inv[rawKey];
      if (!Array.isArray(idxList)) continue;
      const cleanedParts = tokenizeIndexField(rawKey);
      const keysToIndex = cleanedParts.length > 0 ? cleanedParts : [rawKey.toLowerCase()];
      for (const k of keysToIndex) {
        if (!combinedPostings[k]) combinedPostings[k] = new Set();
        for (let i = 0; i < idxList.length; i++) combinedPostings[k].add(idxList[i]);
      }
      if (!combinedPostings[rawKey.toLowerCase()]) combinedPostings[rawKey.toLowerCase()] = new Set();
      for (let i = 0; i < idxList.length; i++) combinedPostings[rawKey.toLowerCase()].add(idxList[i]);
    }
  };
  addPostingsFrom(idInverted);
  addPostingsFrom(enInverted);

  const mergedVocabByLength = Object.create(null);
  const addVocab = (vb) => {
    for (const lenKey of Object.keys(vb)) {
      if (!mergedVocabByLength[lenKey]) mergedVocabByLength[lenKey] = new Set();
      for (const tok of vb[lenKey]) {
        for (const sub of tokenizeIndexField(tok)) mergedVocabByLength[lenKey].add(sub);
      }
    }
  };
  addVocab(idVocab);
  addVocab(enVocab);

  // Exact brand lookup map: normalized title/id/alias -> doc indices
  const exactBrandMap = Object.create(null);
  const addBrandKey = (key, idx) => {
    if (!key) return;
    if (!exactBrandMap[key]) exactBrandMap[key] = [];
    if (!exactBrandMap[key].includes(idx)) exactBrandMap[key].push(idx);
  };

  for (let i = 0; i < docCount; i++) {
    const doc = docs[i];
    const idP = localeId?.projections?.[doc.entityId] || null;
    const enP = localeEn?.projections?.[doc.entityId] || null;

    const idTitleNorm = idP ? normalizeText(idP.title) : '';
    const enTitleNorm = enP ? normalizeText(enP.title) : '';
    const entityIdNorm = normalizeText(doc.entityId);

    addBrandKey(idTitleNorm, i);
    addBrandKey(enTitleNorm, i);
    addBrandKey(entityIdNorm, i);

    const idTitleTokens = new Set(tokenizeIndexField(idP?.title || ''));
    const enTitleTokens = new Set(tokenizeIndexField(enP?.title || ''));
    const allTitleTokens = new Set([...idTitleTokens, ...enTitleTokens, ...tokenizeIndexField(doc.entityId)]);

    const altNorms = new Set();
    const altTokens = new Set();
    for (const p of [idP, enP]) {
      if (!p || !Array.isArray(p.alternateNames)) continue;
      for (const alt of p.alternateNames) {
        const an = normalizeText(alt);
        if (an) {
          altNorms.add(an);
          addBrandKey(an, i);
        }
        for (const t of tokenizeIndexField(alt)) altTokens.add(t);
      }
    }

    const kwTokens = new Set();
    const descTokens = new Set();
    const goalTokens = new Set();
    for (const p of [idP, enP]) {
      if (!p) continue;
      for (const kw of p.keywords || []) {
        for (const t of tokenizeIndexField(kw)) kwTokens.add(t);
      }
      for (const t of tokenizeIndexField(p.description || '')) descTokens.add(t);
      for (const g of p.learningGoals || []) {
        for (const t of tokenizeIndexField(g)) goalTokens.add(t);
      }
    }

    for (const t of [...allTitleTokens, ...altTokens, ...kwTokens]) {
      if (!combinedPostings[t]) combinedPostings[t] = new Set();
      combinedPostings[t].add(i);
      if (t.length >= 4) {
        const lk = String(t.length);
        if (!mergedVocabByLength[lk]) mergedVocabByLength[lk] = new Set();
        mergedVocabByLength[lk].add(t);
      }
    }

    const sortKey = doc.entityId.toLowerCase();
    const isAsciiId = /^[\x00-\x7F]*$/.test(doc.entityId);

    precomputed[i] = {
      idx: i,
      doc,
      sortKey,
      isAsciiId,
      idTitleNorm,
      enTitleNorm,
      entityIdNorm,
      idTitleTokens,
      enTitleTokens,
      allTitleTokens,
      allTitleTokensArr: Array.from(allTitleTokens),
      altNorms,
      altNormsArr: Array.from(altNorms),
      altTokens,
      kwTokens,
      descTokens,
      goalTokens,
      stageSet: new Set(doc.stageIds || []),
      gradeSet: new Set(doc.gradeIds || []),
      subjectSet: new Set(doc.subjectIds || []),
      topicSet: new Set(doc.topicIds || []),
      modeSet: new Set(doc.verifiedModes || []),
      deviceSet: new Set(doc.verifiedDevices || []),
      tucSet: new Set(doc.teachingUseCaseIds || []),
      primaryCat: doc.primaryCategory,
      catSet: new Set([doc.primaryCategory, ...(doc.secondaryCategories || [])]),
    };
  }

  const addTaxPost = (map, key, idx) => {
    let arr = map[key];
    if (!arr) { arr = []; map[key] = arr; }
    arr.push(idx);
  };
  const taxPostings = {
    byPrimaryCategory: Object.create(null),
    byCategory: Object.create(null),
    bySubject: Object.create(null),
    byTopic: Object.create(null),
    byStage: Object.create(null),
    byGrade: Object.create(null),
    byTuc: Object.create(null),
    byMode: Object.create(null),
    byDevice: Object.create(null),
    fourPlayer: [],
  };
  for (let i = 0; i < docCount; i++) {
    const p = precomputed[i];
    addTaxPost(taxPostings.byPrimaryCategory, p.primaryCat, i);
    for (const c of p.catSet) addTaxPost(taxPostings.byCategory, c, i);
    for (const s of p.subjectSet) addTaxPost(taxPostings.bySubject, s, i);
    for (const t of p.topicSet) addTaxPost(taxPostings.byTopic, t, i);
    for (const st of p.stageSet) addTaxPost(taxPostings.byStage, st, i);
    for (const g of p.gradeSet) addTaxPost(taxPostings.byGrade, g, i);
    for (const u of p.tucSet) addTaxPost(taxPostings.byTuc, u, i);
    for (const m of p.modeSet) addTaxPost(taxPostings.byMode, m, i);
    for (const dv of p.deviceSet) addTaxPost(taxPostings.byDevice, dv, i);
    if (p.doc.verifiedFourPlayer === true) taxPostings.fourPlayer.push(i);
  }

  const vocabArraysByLength = Object.create(null);
  for (const lk of Object.keys(mergedVocabByLength)) {
    vocabArraysByLength[lk] = Array.from(mergedVocabByLength[lk]).sort();
  }
  const allKnownVocabTerms = Object.keys(combinedPostings).sort();

  let highestRequestSeq = 0;

  function computeFacets(scoredEntries, filters) {
    const facets = {
      categories: Object.fromEntries(CATEGORY_ORDER.map((c) => [c, 0])),
      entityKinds: { product_resource: 0, article_resource: 0 },
      stages: {},
      grades: {},
      subjects: {},
      topics: {},
      modes: {},
      devices: {},
      locales: { id: 0, en: 0 },
      teacherUseCases: {},
      fourPlayerCount: 0,
    };

    const inc = (map, key) => { map[key] = (map[key] || 0) + 1; };

    for (let i = 0; i < scoredEntries.length; i++) {
      const { doc, textualAcademic } = scoredEntries[i];
      if (!doc.searchEligible) continue;

      if (matchesAcademicTargets(doc, filters, 'categories', textualAcademic) && matchesHardFilters(doc, filters, 'categories')) inc(facets.categories, doc.primaryCategory);
      if (matchesAcademicTargets(doc, filters, 'entityKinds', textualAcademic) && matchesHardFilters(doc, filters, 'entityKinds')) inc(facets.entityKinds, doc.entityKind);
      if (matchesHardFilters(doc, filters, 'stageIds') && doc.stageIds) {
        for (const value of academicFacetValues(doc, filters, 'stageIds', scoredEntries[i].textualAcademic)) inc(facets.stages, value);
      }
      if (matchesHardFilters(doc, filters, 'gradeIds') && doc.gradeIds) {
        for (const value of academicFacetValues(doc, filters, 'gradeIds', scoredEntries[i].textualAcademic)) inc(facets.grades, value);
      }
      if (matchesHardFilters(doc, filters, 'subjectIds') && doc.subjectIds) {
        for (const value of academicFacetValues(doc, filters, 'subjectIds', scoredEntries[i].textualAcademic)) inc(facets.subjects, value);
      }
      if (matchesAcademicTargets(doc, filters, 'topicIds', textualAcademic) && matchesHardFilters(doc, filters, 'topicIds') && doc.topicIds) {
        for (let j = 0; j < doc.topicIds.length; j++) inc(facets.topics, doc.topicIds[j]);
      }
      if (matchesAcademicTargets(doc, filters, 'modes', textualAcademic) && matchesHardFilters(doc, filters, 'modes') && doc.verifiedModes) {
        for (let j = 0; j < doc.verifiedModes.length; j++) inc(facets.modes, doc.verifiedModes[j]);
      }
      if (matchesAcademicTargets(doc, filters, 'devices', textualAcademic) && matchesHardFilters(doc, filters, 'devices') && doc.verifiedDevices) {
        for (let j = 0; j < doc.verifiedDevices.length; j++) inc(facets.devices, doc.verifiedDevices[j]);
      }
      if (matchesAcademicTargets(doc, filters, 'locales', textualAcademic) && matchesHardFilters(doc, filters, 'locales') && doc.availableLocales) {
        for (let j = 0; j < doc.availableLocales.length; j++) inc(facets.locales, doc.availableLocales[j]);
      }
      if (matchesAcademicTargets(doc, filters, 'teacherUseCases', textualAcademic) && matchesHardFilters(doc, filters, 'teacherUseCases') && doc.teachingUseCaseIds) {
        for (let j = 0; j < doc.teachingUseCaseIds.length; j++) inc(facets.teacherUseCases, doc.teachingUseCaseIds[j]);
      }
      if (matchesAcademicTargets(doc, filters, 'fourPlayerOnly', textualAcademic) && matchesHardFilters(doc, filters, 'fourPlayerOnly') && doc.verifiedFourPlayer === true) {
        facets.fourPlayerCount += 1;
      }
    }

    return facets;
  }

  function suggest(prefixRaw, uiLocale = 'id', limit = 8) {
    const clean = normalizeText(prefixRaw);
    if (!clean) return [];
    const scored = [];
    for (let i = 0; i < docCount; i++) {
      const p = precomputed[i];
      if (!p.doc.searchEligible) continue;
      const resolved = resolveProjection(p.doc, uiLocale, localeId, localeEn, true);
      if (!resolved) continue;
      let s = 0;
      if (p.idTitleNorm === clean || p.enTitleNorm === clean || p.entityIdNorm === clean) s = 200;
      else if (p.idTitleNorm.startsWith(clean) || p.enTitleNorm.startsWith(clean)) s = 140;
      else if (p.altNormsArr.some((a) => a.startsWith(clean))) s = 120;
      else if (p.idTitleNorm.includes(clean) || p.enTitleNorm.includes(clean)) s = 90;
      else if (p.allTitleTokensArr.some((t) => t.startsWith(clean))) s = 70;
      if (s > 0) {
        scored.push({
          entityId: p.doc.entityId,
          title: resolved.projection.title,
          primaryCategory: p.doc.primaryCategory,
          routePath: resolved.projection.routePath,
          displayLocale: resolved.displayLocale,
          score: s,
        });
      }
    }
    scored.sort((a, b) => b.score - a.score || a.entityId.localeCompare(b.entityId, 'en', { sensitivity: 'base' }));
    return scored.slice(0, limit);
  }

  function passesExplicitTextualHardConstraints(p, hc, isExactBrandHit) {
    // Exact brand matches bypass accidental textual constraint misinterpretation (e.g., "Geo Squad")
    if (isExactBrandHit) return true;
    if (!matchesAcademicTargets(p.doc, null, null, hc)) return false;

    if (hc.excludeJournals && p.doc.entityKind === 'article_resource') return false;
    if (hc.categoryIds.length > 0 && !hc.categoryIds.includes(p.primaryCat)) return false;
    if (hc.stageIds.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.stageIds.length; i++) if (p.stageSet.has(hc.stageIds[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.gradeIds.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.gradeIds.length; i++) if (p.gradeSet.has(hc.gradeIds[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.subjectIds.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.subjectIds.length; i++) if (p.subjectSet.has(hc.subjectIds[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.topicIds.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.topicIds.length; i++) if (p.topicSet.has(hc.topicIds[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.modes.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.modes.length; i++) if (p.modeSet.has(hc.modes[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.devices.length > 0) {
      let ok = false;
      for (let i = 0; i < hc.devices.length; i++) if (p.deviceSet.has(hc.devices[i])) { ok = true; break; }
      if (!ok) return false;
    }
    if (hc.fourPlayerRequired && p.doc.verifiedFourPlayer !== true) return false;
    return true;
  }

  function search(rawRequest = {}) {
    const t0 = nowMs();
    const uiLocale = rawRequest.uiLocale === 'en' ? 'en' : 'id';
    const page = rawRequest.page === undefined ? 1 : rawRequest.page;
    const pageSize = rawRequest.pageSize === undefined ? 20 : rawRequest.pageSize;

    if (!Number.isInteger(page) || page < 1) {
      throw new RangeError(`Invalid pagination page=${page}; expected positive integer >= 1`);
    }
    if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
      throw new RangeError(`Invalid pagination pageSize=${pageSize}; expected integer 1..100`);
    }

    const allowLocaleFallback = rawRequest.allowLocaleFallback !== false;
    const reqSeq = Number.isInteger(rawRequest.requestSeq) ? rawRequest.requestSeq : 0;
    let isStaleResponse = false;
    if (reqSeq > 0) {
      if (reqSeq < highestRequestSeq) isStaleResponse = true;
      else highestRequestSeq = reqSeq;
    }

    const rawQuery = typeof rawRequest.query === 'string' ? rawRequest.query : '';
    const appliedFilters = sanitizeFilterObject(rawRequest.filters);
    
    // Dynamic roadmap reconciliation.
    // Only reconcile against eligible indexed documents.
    // Never grant publication or runtime permissions.

    let intent = parseQueryIntent(rawQuery, uiLocale);

    if (intent.isFutureProductQuery) {

      const requested = intent.normalizedQuery;

      const available = requested && precomputed.some(p => {

        if (p.doc.searchEligible !== true) return false;

        if (p.doc.lifecycleState !== "PUBLISHED_OBSERVED")
          return false;

        const names = [
          p.idTitleNorm,
          p.enTitleNorm,
          p.entityIdNorm,
          ...p.altNormsArr
        ].filter(Boolean);

        return names.some(name =>
          name === requested ||
          name.startsWith(requested + " ")
        );
      });

      if (available) {

        intent = {
          ...intent,
          isFutureProductQuery: false,
          recognizedTokens: [],
          residualTopicTokens: [...intent.tokens],
          unsupportedIntentHints: [],
          confidence: "LEXICAL_ONLY"
        };
      }
    }

    const qNorm = intent.normalizedQuery;
    const qTokens = intent.tokens;
    const hc = intent.hardConstraints;
    const recognizedSet = new Set(intent.recognizedTokens);

    // Check explicit conflict between UI filters and textual intent
    if (appliedFilters.categories?.length === 1 && appliedFilters.categories[0] === 'teacher_journal' && hc.fourPlayerRequired) {
      intent.conflictingConstraints.push({
        code: 'CONFLICT_FILTER_JOURNAL_AND_4P',
        messageId: 'Konflik filter: kategori Jurnal Guru tidak mendukung mode 4 pemain.',
        messageEn: 'Conflicting filter: Teacher Journal articles do not support 4-player gameplay.',
      });
    }

    const buildEmptyResponse = (reasonHint, broader = []) => {
      const emptyFacets = computeFacets([], appliedFilters);
      return {
        schemaVersion: '1.0.0-r2',
        engineVersion: '1.0.0-r2',
        query: intent.rawQuery,
        normalizedQuery: intent.normalizedQuery,
        uiLocale,
        didYouMean: null,
        intent,
        appliedFilters,
        totalResults: 0,
        page,
        pageSize,
        totalPages: 1,
        results: [],
        broaderSuggestions: broader,
        facets: emptyFacets,
        emptyStateHint: reasonHint,
        diagnostics: {
          rankingWeightsVersion: RANKING_WEIGHTS_VERSION,
          indexVersion: sharedCore.indexVersion || manifest?.indexVersion || '1.0.0-r2.1',
          indexCombinedSha256: manifest?.combinedIndexSha256,
          queryLatencyMs: Number((nowMs() - t0).toFixed(3)),
          fuzzyCandidateChecks: 0,
          fuzzyCapped: false,
          requestSeq: reqSeq,
          isStaleResponse,
          candidateCountBeforeFilter: 0,
          matchedCountAfterFilter: 0,
        },
      };
    };

    // Short-circuit honest empty states for HOLD future products, conflicts, or unsupported grades
    if (intent.isFutureProductQuery) {
      return buildEmptyResponse(
        uiLocale === 'en'
          ? 'This product is currently unpublished (HOLD on the roadmap) and is excluded from strict search results.'
          : 'Produk ini belum terbit (status HOLD pada roadmap) dan dikecualikan dari hasil pencarian ketat.'
      );
    }
    if (intent.conflictingConstraints.length > 0) {
      return buildEmptyResponse(
        intent.conflictingConstraints.map((c) => (uiLocale === 'en' ? c.messageEn : c.messageId)).join(' ')
      );
    }
    if (hc.explicitUnsupportedGrade) {
      return buildEmptyResponse(
        uiLocale === 'en'
          ? 'No published resources verify that requested grade level. Try clearing or adjusting the grade.'
          : 'Belum ada sumber belajar terbit yang memverifikasi tingkat kelas tersebut. Coba hapus atau ubah kelas.'
      );
    }

    const exactBrandMatches = qNorm && exactBrandMap[qNorm] ? new Set(exactBrandMap[qNorm]) : new Set();
    const isExactBrandQuery = exactBrandMatches.size > 0;

    const fuzzyBudget = { checksUsed: 0 };
    let fuzzyCapped = false;
    const fuzzyPerToken = new Map();
    const didYouMeanTokens = [];
    let hasSuggestionDiff = false;
    let softTypoSubjects = [];
    let softTypoTopics = [];

    let candidateIndices;
    if (qTokens.length === 0) {
      candidateIndices = [];
      for (let i = 0; i < docCount; i++) candidateIndices.push(i);
    } else {
      const unionSet = new Set(exactBrandMatches);
      const hasAnyHardConstraint =
        hc.categoryIds.length > 0 || hc.stageIds.length > 0 || hc.gradeIds.length > 0 ||
        hc.subjectIds.length > 0 || hc.topicIds.length > 0 || hc.modes.length > 0 ||
        hc.devices.length > 0 || hc.fourPlayerRequired;

      for (const tok of qTokens) {
        const direct = combinedPostings[tok];
        const isGeneric = GENERIC_STOPWORDS.has(tok);
        const isRecognized = recognizedSet.has(tok);

        if (direct && !isGeneric) {
          for (const idx of direct) unionSet.add(idx);
        }
        if (tok.length >= 3 && !isGeneric && !isRecognized) {
          let k = lowerBound(allKnownVocabTerms, tok);
          while (k < allKnownVocabTerms.length) {
            const vt = allKnownVocabTerms[k];
            if (!vt.startsWith(tok)) break;
            if (vt !== tok) {
              const pSet = combinedPostings[vt];
              if (pSet) for (const idx of pSet) unionSet.add(idx);
            }
            k += 1;
          }
        }

        // Only run fuzzy when token is NOT exact brand, NOT recognized taxonomy word, and NOT generic stopword
        const allowFuzzy = !isExactBrandQuery && !isRecognized && !isGeneric && (!direct || direct.size < 2);
        if (allowFuzzy) {
          const fRes = findFuzzyMatches(tok, vocabArraysByLength, fuzzyBudget);
          if (fRes.capped) fuzzyCapped = true;
          if (fRes.matches.length > 0) {
            fuzzyPerToken.set(tok, fRes.matches);
            for (const fm of fRes.matches) {
              const pSet = combinedPostings[fm.term];
              if (pSet) for (const idx of pSet) unionSet.add(idx);
            }
            if (!direct || direct.size === 0) {
              const bestCorrection = fRes.matches[0].term;
              didYouMeanTokens.push(bestCorrection);
              hasSuggestionDiff = true;
              // Soft typo-derived intent alignment (e.g. "matemtika" -> subject_matematika, "perkalain" -> topic_multiplication)
              const corrIntent = parseQueryIntent(bestCorrection, uiLocale);
              if (corrIntent.inferredSubjectIds.length > 0) {
                for (const s of corrIntent.inferredSubjectIds) {
                  if (!softTypoSubjects.includes(s)) softTypoSubjects.push(s);
                }
                intent.softPreferences.typoDerivedIntent = true;
              }
              if (corrIntent.inferredTopicIds.length > 0) {
                for (const t of corrIntent.inferredTopicIds) {
                  if (!softTypoTopics.includes(t)) softTypoTopics.push(t);
                }
                intent.softPreferences.typoDerivedIntent = true;
              }
            } else {
              didYouMeanTokens.push(tok);
            }
          } else {
            didYouMeanTokens.push(tok);
          }
        } else {
          didYouMeanTokens.push(tok);
        }
      }

      const addFromTax = (map, ids) => {
        for (let i = 0; i < ids.length; i++) {
          const list = map[ids[i]];
          if (list) for (let j = 0; j < list.length; j++) unionSet.add(list[j]);
        }
      };

      if (hasAnyHardConstraint) {
        addFromTax(taxPostings.byPrimaryCategory, hc.categoryIds);
        addFromTax(taxPostings.bySubject, hc.subjectIds);
        addFromTax(taxPostings.byTopic, hc.topicIds);
        addFromTax(taxPostings.byStage, hc.stageIds);
        addFromTax(taxPostings.byGrade, hc.gradeIds);
        addFromTax(taxPostings.byMode, hc.modes);
        addFromTax(taxPostings.byDevice, hc.devices);
        if (hc.fourPlayerRequired) {
          for (let j = 0; j < taxPostings.fourPlayer.length; j++) unionSet.add(taxPostings.fourPlayer[j]);
        }
      }
      addFromTax(taxPostings.bySubject, intent.softPreferences.subjectIds);
      addFromTax(taxPostings.bySubject, softTypoSubjects);
      addFromTax(taxPostings.byTopic, softTypoTopics);
      addFromTax(taxPostings.byTuc, intent.softPreferences.teacherUseCaseIds);

      candidateIndices = Array.from(unionSet);
    }

    // Build set of grade-anchor lexical tokens so grade phrases score via verifiedGradeMatch
    let parsedGradeTokenSet = null;
    if (intent.inferredGradeIds.length > 0) {
      parsedGradeTokenSet = new Set(GRADE_ANCHOR_TOKENS);
      for (let i = 0; i < intent.inferredGradeIds.length; i++) {
        const num = Number.parseInt(intent.inferredGradeIds[i].replace('grade_', ''), 10);
        if (!Number.isNaN(num)) {
          parsedGradeTokenSet.add(String(num));
          const rom = ROMAN_GRADE_TOKENS[num];
          if (rom) parsedGradeTokenSet.add(rom);
          if (num === 1) parsedGradeTokenSet.add('1st');
          else if (num === 2) parsedGradeTokenSet.add('2nd');
          else if (num === 3) parsedGradeTokenSet.add('3rd');
          else parsedGradeTokenSet.add(`${num}th`);
        }
      }
    }

    const exactQueryActive = qTokens.length > 0;
    const qTokLen = qTokens.length;
    const infTopics = intent.inferredTopicIds.length > 0 ? intent.inferredTopicIds : softTypoTopics;
    const infSubjects = intent.inferredSubjectIds.length > 0 ? intent.inferredSubjectIds : softTypoSubjects;
    const infGrades = intent.inferredGradeIds;
    const infStages = intent.inferredStageIds;
    const infCats = intent.inferredCategoryIds;
    const infModes = intent.inferredModes;
    const infDevices = intent.inferredDevices;
    const infTucs = intent.inferredTeacherUseCases;
    const residualTopicTokens = intent.residualTopicTokens;
    const hasResidualTopicTokens = residualTopicTokens.length > 0;
    const qHasSpace = qNorm.includes(' ');
    const qLenGe3 = qNorm.length >= 3;
    const hasFuzzyMap = fuzzyPerToken.size > 0;
    const hasAnyStructured =
      hc.categoryIds.length > 0 || hc.stageIds.length > 0 || hc.gradeIds.length > 0 ||
      hc.subjectIds.length > 0 || hc.topicIds.length > 0 || hc.modes.length > 0 ||
      hc.devices.length > 0 || hc.fourPlayerRequired ||
      intent.softPreferences.subjectIds.length > 0 || intent.softPreferences.teacherUseCaseIds.length > 0;

    function scorePrecomputed(p, projRes, isExactBrandHit, buildDetails) {
      let hasNonFuzzySignal = false;
      let hasMeaningfulLexicalHit = false;
      let matchedTokenCount = 0;
      let totalScore = 0;
      let hasAnyComponent = false;

      const components = buildDetails ? Object.create(null) : null;
      const matchedFields = buildDetails ? new Set() : null;
      const fuzzyCorrections = buildDetails ? [] : null;

      const exactHit = qNorm && (p.idTitleNorm === qNorm || p.enTitleNorm === qNorm || p.entityIdNorm === qNorm);
      if (exactHit) {
        totalScore += RANKING_WEIGHTS.exactEntityIdOrTitle;
        hasAnyComponent = true; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true;
        if (buildDetails) { components.exactEntityIdOrTitle = RANKING_WEIGHTS.exactEntityIdOrTitle; matchedFields.add('exact_title'); }
      }
      if (qNorm && p.altNorms.has(qNorm)) {
        totalScore += RANKING_WEIGHTS.exactAlternateName;
        hasAnyComponent = true; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true;
        if (buildDetails) { components.exactAlternateName = RANKING_WEIGHTS.exactAlternateName; matchedFields.add('exact_alias'); }
      }
      if (qHasSpace && (p.idTitleNorm.includes(qNorm) || p.enTitleNorm.includes(qNorm))) {
        totalScore += RANKING_WEIGHTS.phraseInTitle;
        hasAnyComponent = true; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true;
        if (buildDetails) { components.phraseInTitle = RANKING_WEIGHTS.phraseInTitle; matchedFields.add('phrase_title'); }
      }
      if (qLenGe3 && !exactHit && (p.idTitleNorm.startsWith(qNorm) || p.enTitleNorm.startsWith(qNorm))) {
        totalScore += RANKING_WEIGHTS.prefixTitle;
        hasAnyComponent = true; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true;
        if (buildDetails) { components.prefixTitle = RANKING_WEIGHTS.prefixTitle; matchedFields.add('prefix_title'); }
      }

      let titleExactCount = 0;
      let titlePrefixCount = 0;
      let altTokCount = 0;
      let kwCount = 0;
      let descCount = 0;
      let goalCount = 0;
      let fuzzyTitleScore = 0;
      let fuzzyOtherScore = 0;
      let fuzzyPenalty = 0;

      for (let ti = 0; ti < qTokLen; ti++) {
        const tok = qTokens[ti];
        let tokMatched = false;
        const isGradeAnchorTok = parsedGradeTokenSet !== null && parsedGradeTokenSet.has(tok);
        const isGenericTok = GENERIC_STOPWORDS.has(tok);

        if (p.allTitleTokens.has(tok) && !isGenericTok) {
          titleExactCount += 1;
          hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
          if (buildDetails) matchedFields.add('title_token');
        } else if (tok.length >= 3 && !isGenericTok && !isGradeAnchorTok) {
          const tArr = p.allTitleTokensArr;
          for (let j = 0; j < tArr.length; j++) {
            if (tArr[j].startsWith(tok)) {
              titlePrefixCount += 1;
              hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
              if (buildDetails) matchedFields.add('title_prefix');
              break;
            }
          }
        }

        if (p.altTokens.has(tok) && !isGenericTok) {
          altTokCount += 1;
          hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
          if (buildDetails) matchedFields.add('alias_token');
        }
        if (!isGradeAnchorTok && !isGenericTok) {
          if (p.kwTokens.has(tok)) {
            kwCount += 1; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
            if (buildDetails) matchedFields.add('keyword');
          }
          if (p.descTokens.has(tok)) {
            descCount += 1; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
            if (buildDetails) matchedFields.add('description');
          }
          if (p.goalTokens.has(tok)) {
            goalCount += 1; hasNonFuzzySignal = true; hasMeaningfulLexicalHit = true; tokMatched = true;
            if (buildDetails) matchedFields.add('learning_goals');
          }
        }

        if (!tokMatched && hasFuzzyMap) {
          const fMatches = fuzzyPerToken.get(tok);
          if (fMatches) {
            let bestDist = Infinity;
            let bestTerm = null;
            let hitTitle = false;
            let hitOther = false;
            for (let fi = 0; fi < fMatches.length; fi++) {
              const fm = fMatches[fi];
              if (p.allTitleTokens.has(fm.term) || p.altTokens.has(fm.term)) {
                hitTitle = true;
                if (fm.distance < bestDist) { bestDist = fm.distance; bestTerm = fm.term; }
              } else if (p.kwTokens.has(fm.term) || p.descTokens.has(fm.term) || p.goalTokens.has(fm.term)) {
                hitOther = true;
                if (fm.distance < bestDist) { bestDist = fm.distance; bestTerm = fm.term; }
              }
            }
            if (bestTerm) {
              tokMatched = true;
              if (buildDetails) fuzzyCorrections.push({ from: tok, to: bestTerm, distance: bestDist });
              if (hitTitle) {
                fuzzyTitleScore += RANKING_WEIGHTS.fuzzyTitleMatch;
                if (buildDetails) matchedFields.add('fuzzy_title');
              } else if (hitOther) {
                fuzzyOtherScore += RANKING_WEIGHTS.fuzzyOtherMatch;
                if (buildDetails) matchedFields.add('fuzzy_other');
              }
              fuzzyPenalty += RANKING_WEIGHTS.fuzzyPenaltyPerDistance * bestDist;
            }
          }
        }

        if (tokMatched || isGenericTok || isGradeAnchorTok) matchedTokenCount += 1;
      }

      // Suppress unrelated noise when an exact brand matched or residual terms weren't matched anywhere
      if (isExactBrandQuery && !isExactBrandHit && titleExactCount === 0 && altTokCount === 0 && !exactHit) {
        return null;
      }
      // If query has NO structured constraints and has meaningful residual tokens, require at least one lexical or fuzzy match
      if (!hasAnyStructured && hasResidualTopicTokens && !hasMeaningfulLexicalHit && fuzzyTitleScore === 0 && fuzzyOtherScore === 0 && softTypoSubjects.length === 0 && softTypoTopics.length === 0) {
        return null;
      }

      if (titleExactCount > 0) { const v = (titleExactCount > 3 ? 3 : titleExactCount) * RANKING_WEIGHTS.titleTokenExact; totalScore += v; hasAnyComponent = true; if (buildDetails) components.titleTokenExact = v; }
      if (titlePrefixCount > 0) { const v = (titlePrefixCount > 2 ? 2 : titlePrefixCount) * RANKING_WEIGHTS.titleTokenPrefix; totalScore += v; hasAnyComponent = true; if (buildDetails) components.titleTokenPrefix = v; }
      if (altTokCount > 0) { const v = (altTokCount > 2 ? 2 : altTokCount) * RANKING_WEIGHTS.alternateNameTokenExact; totalScore += v; hasAnyComponent = true; if (buildDetails) components.alternateNameTokenExact = v; }
      if (kwCount > 0) { const v = (kwCount > 3 ? 3 : kwCount) * RANKING_WEIGHTS.keywordOrAliasExact; totalScore += v; hasAnyComponent = true; if (buildDetails) components.keywordOrAliasExact = v; }
      if (descCount > 0) { const v = (descCount > 4 ? 4 : descCount) * RANKING_WEIGHTS.descriptionTokenExact; totalScore += v; hasAnyComponent = true; if (buildDetails) components.descriptionTokenExact = v; }
      if (goalCount > 0) { const v = (goalCount > 3 ? 3 : goalCount) * RANKING_WEIGHTS.goalsTokenExact; totalScore += v; hasAnyComponent = true; if (buildDetails) components.goalsTokenExact = v; }
      if (fuzzyTitleScore > 0) { totalScore += fuzzyTitleScore; hasAnyComponent = true; if (buildDetails) components.fuzzyTitleMatch = fuzzyTitleScore; }
      if (fuzzyOtherScore > 0) { totalScore += fuzzyOtherScore; hasAnyComponent = true; if (buildDetails) components.fuzzyOtherMatch = fuzzyOtherScore; }
      if (fuzzyPenalty < 0) { totalScore += fuzzyPenalty; hasAnyComponent = true; if (buildDetails) components.fuzzyPenalty = fuzzyPenalty; }

      if (infTopics.length > 0) {
        let m = 0;
        for (let i = 0; i < infTopics.length; i++) if (p.topicSet.has(infTopics[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedTopicMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedTopicMatch = v; matchedFields.add('topic'); }
        }
      }
      if (infSubjects.length > 0) {
        let m = 0;
        for (let i = 0; i < infSubjects.length; i++) if (p.subjectSet.has(infSubjects[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedSubjectMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedSubjectMatch = v; matchedFields.add('subject'); }
        }
      }
      if (infGrades.length > 0) {
        let m = 0;
        for (let i = 0; i < infGrades.length; i++) if (p.gradeSet.has(infGrades[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedGradeMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedGradeMatch = v; matchedFields.add('grade'); }
          if (p.doc.gradeDerivationType === 'EXPLICIT_RANGE_OR_AGE') {
            totalScore += RANKING_WEIGHTS.explicitGradeEvidenceBonus;
            if (buildDetails) components.explicitGradeEvidenceBonus = RANKING_WEIGHTS.explicitGradeEvidenceBonus;
          }
        }
      }
      if (infStages.length > 0) {
        let m = 0;
        for (let i = 0; i < infStages.length; i++) if (p.stageSet.has(infStages[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedStageMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedStageMatch = v; matchedFields.add('stage'); }
        }
      }
      if (infCats.length > 0) {
        let m = 0;
        for (let i = 0; i < infCats.length; i++) if (infCats[i] === p.primaryCat) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedCategoryMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedCategoryMatch = v; matchedFields.add('category'); }
        }
      }
      if (infModes.length > 0) {
        let m = 0;
        for (let i = 0; i < infModes.length; i++) if (p.modeSet.has(infModes[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedModeMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedModeMatch = v; matchedFields.add('mode'); }
        }
      }
      if (hc.fourPlayerRequired && p.doc.verifiedFourPlayer === true) {
        totalScore += RANKING_WEIGHTS.verifiedFourPlayerBonus;
        hasAnyComponent = true; hasNonFuzzySignal = true;
        if (buildDetails) { components.verifiedFourPlayerBonus = RANKING_WEIGHTS.verifiedFourPlayerBonus; matchedFields.add('four_player'); }
      }
      if (infDevices.length > 0) {
        let m = 0;
        for (let i = 0; i < infDevices.length; i++) if (p.deviceSet.has(infDevices[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedDeviceMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedDeviceMatch = v; matchedFields.add('device'); }
        }
      }
      if (infTucs.length > 0) {
        let m = 0;
        for (let i = 0; i < infTucs.length; i++) if (p.tucSet.has(infTucs[i])) m += 1;
        if (m > 0) {
          const v = m * RANKING_WEIGHTS.verifiedTeacherPurposeMatch;
          totalScore += v; hasAnyComponent = true; hasNonFuzzySignal = true;
          if (buildDetails) { components.verifiedTeacherPurposeMatch = v; matchedFields.add('teacher_purpose'); }
        }
      }

      if (!hasAnyComponent) return null;

      // Filter out weak fuzzy-only noise when it has zero title/alias/intent signal
      if (!hasNonFuzzySignal && fuzzyTitleScore === 0 && totalScore <= 2) return null;

      if (matchedTokenCount === qTokLen && hasNonFuzzySignal) {
        totalScore += RANKING_WEIGHTS.allQueryTokensMatchedBonus;
        if (buildDetails) components.allQueryTokensMatchedBonus = RANKING_WEIGHTS.allQueryTokensMatchedBonus;
      }

      if (projRes.localeFallbackUsed) {
        totalScore += RANKING_WEIGHTS.alternateLocaleFallbackPenalty;
        if (buildDetails) components.alternateLocaleFallbackPenalty = RANKING_WEIGHTS.alternateLocaleFallbackPenalty;
      } else {
        totalScore += RANKING_WEIGHTS.requestedLocaleBonus;
        if (buildDetails) components.requestedLocaleBonus = RANKING_WEIGHTS.requestedLocaleBonus;
      }

      if (!hasNonFuzzySignal && totalScore > 15) totalScore = 15;
      if (totalScore <= 0) totalScore = 1;

      if (!buildDetails) return totalScore;

      const matchedFieldsArr = Array.from(matchedFields).sort();
      return {
        score: totalScore,
        explanation: {
          scoreComponents: components,
          matchedFields: matchedFieldsArr,
          fuzzyCorrections,
          ...buildTeacherSummary(p.doc, matchedFieldsArr, intent, fuzzyCorrections, totalScore),
        },
      };
    }

    const scoredCandidates = [];
    for (let c = 0; c < candidateIndices.length; c++) {
      const p = precomputed[candidateIndices[c]];
      const doc = p.doc;
      if (!doc.searchEligible || doc.lifecycleState !== 'PUBLISHED_OBSERVED') continue;

      const isExactBrandHit = exactBrandMatches.has(p.idx);
      if (exactQueryActive && !passesExplicitTextualHardConstraints(p, hc, isExactBrandHit)) continue;

      const projRes = resolveProjection(doc, uiLocale, localeId, localeEn, allowLocaleFallback);
      if (!projRes) continue;

      if (!exactQueryActive) {
        scoredCandidates.push({ p, doc, projRes, score: 100, isExactBrandHit: false });
        continue;
      }

      const score = scorePrecomputed(p, projRes, isExactBrandHit, false);
      if (score === null) continue;
      scoredCandidates.push({ p, doc, projRes, score, isExactBrandHit, textualAcademic: isExactBrandHit ? null : hc });
    }

    const facets = computeFacets(scoredCandidates, appliedFilters);

    const filtered = [];
    for (let i = 0; i < scoredCandidates.length; i++) {
      const entry = scoredCandidates[i];
      if (!matchesAcademicTargets(entry.doc, appliedFilters, null, entry.textualAcademic)) continue;
      if (!matchesHardFilters(entry.doc, appliedFilters, null)) continue;
      filtered.push(entry);
    }

    filtered.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (a.p.isAsciiId && b.p.isAsciiId) {
        if (a.p.sortKey < b.p.sortKey) return -1;
        if (a.p.sortKey > b.p.sortKey) return 1;
        return 0;
      }
      return a.doc.entityId.localeCompare(b.doc.entityId, 'en', { sensitivity: 'base' });
    });

    const totalResults = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalResults / pageSize));
    const start = (page - 1) * pageSize;
    const paged = filtered.slice(start, start + pageSize);

    const results = paged.map((entry) => {
      const d = entry.doc;
      const p = entry.projRes.projection;
      const explanation = exactQueryActive
        ? scorePrecomputed(entry.p, entry.projRes, entry.isExactBrandHit, true).explanation
        : {
            scoreComponents: { catalogBrowse: 100 },
            matchedFields: ['browse'],
            fuzzyCorrections: [],
            ...buildTeacherSummary(d, [], intent, [], 100),
          };
      return {
        entityId: d.entityId,
        entityKind: d.entityKind,
        primaryCategory: d.primaryCategory,
        primaryType: d.primaryType,
        score: entry.score,
        displayLocale: entry.projRes.displayLocale,
        localeFallbackUsed: entry.projRes.localeFallbackUsed,
        availableLocales: d.availableLocales,
        isIndonesianOnlyArticle: d.isIndonesianOnlyArticle,
        runtimeLanguageEvidence: d.runtimeLanguageEvidence,
        hasUnverifiedOpqBlocker: d.hasUnverifiedOpqBlocker,
        verifiedFourPlayer: Boolean(d.verifiedFourPlayer),
        fourPlayerEvidence: d.fourPlayerEvidence || null,
        gradeDerivationType: d.gradeDerivationType || 'NONE',
        overlayCorrectionsApplied: d.overlayCorrectionsApplied || [],
        title: p.title,
        description: p.description,
        routePath: p.routePath,
        observedUrl: p.observedUrl,
        gradeDisplay: p.gradeDisplay,
        subjectDisplay: p.subjectDisplay,
        ...(Array.isArray(d.academicTargets) ? { academicTargets: d.academicTargets } : {}),
        stageIds: d.stageIds,
        gradeIds: d.gradeIds,
        subjectIds: d.subjectIds,
        topicIds: d.topicIds,
        verifiedModes: d.verifiedModes,
        verifiedDevices: d.verifiedDevices,
        teachingUseCaseIds: d.teachingUseCaseIds,
        explanation,
      };
    });

    // Optional Broader Suggestions (NEVER counted in totalResults or facets!)
    const broaderSuggestions = [];
    if (totalResults === 0 && exactQueryActive && !intent.isFutureProductQuery && intent.conflictingConstraints.length === 0 && (hc.topicIds.length > 0 || hc.subjectIds.length > 0 || hc.categoryIds.includes('teaching_tools'))) {
      const broadPool = [];
      const seen = new Set();
      const pushPool = (list) => {
        if (!list) return;
        for (const idx of list) {
          if (seen.has(idx)) continue;
          seen.add(idx);
          const pr = precomputed[idx];
          if (!pr.doc.searchEligible || (hc.excludeJournals && pr.doc.entityKind === 'article_resource')) continue;
          broadPool.push(pr);
        }
      };
      for (const t of hc.topicIds) pushPool(taxPostings.byTopic[t]);
      for (const s of hc.subjectIds) pushPool(taxPostings.bySubject[s]);
      broadPool.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
      for (const bp of broadPool.slice(0, 5)) {
        const pr = resolveProjection(bp.doc, uiLocale, localeId, localeEn, allowLocaleFallback);
        if (!pr) continue;
        broaderSuggestions.push({
          entityId: bp.doc.entityId,
          title: pr.projection.title,
          primaryCategory: bp.doc.primaryCategory,
          routePath: pr.projection.routePath,
          gradeDisplay: pr.projection.gradeDisplay,
          suggestionReason: uiLocale === 'en'
            ? 'Broader match (relaxed grade/mode constraint — NOT a strict result)'
            : 'Saran lebih luas (melonggarkan filter kelas/mode — BUKAN hasil ketat)',
        });
      }
    }

    const didYouMean = hasSuggestionDiff ? didYouMeanTokens.join(' ') : null;
    let emptyStateHint = null;
    if (totalResults === 0) {
      if (appliedFilters.categories?.includes('virtual_laboratories') || appliedFilters.categories?.includes('interactive_cinema')) {
        emptyStateHint = uiLocale === 'en'
          ? 'This discovery category currently has 0 published items (unpublished future products remain excluded).'
          : 'Kategori ini saat ini memiliki 0 produk terbit (produk masa depan yang belum terbit tetap dikecualikan).';
      } else {
        emptyStateHint = uiLocale === 'en'
          ? 'No strict verified matching resources found. Try clearing filters or trying another Indonesian/English keyword.'
          : 'Tidak ditemukan sumber belajar terverifikasi yang cocok secara ketat. Coba hapus filter atau gunakan kata kunci lain.';
      }
    }

    const queryLatencyMs = Number((nowMs() - t0).toFixed(3));

    return {
      schemaVersion: '1.0.0-r2',
      engineVersion: '1.0.0-r2',
      query: intent.rawQuery,
      normalizedQuery: intent.normalizedQuery,
      uiLocale,
      didYouMean,
      intent,
      appliedFilters,
      totalResults,
      page,
      pageSize,
      totalPages,
      results,
      broaderSuggestions,
      facets,
      emptyStateHint,
      diagnostics: {
        rankingWeightsVersion: RANKING_WEIGHTS_VERSION,
        indexVersion: sharedCore.indexVersion || manifest?.indexVersion || '1.0.0-r2.1',
        indexCombinedSha256: manifest?.combinedIndexSha256,
        queryLatencyMs,
        fuzzyCandidateChecks: fuzzyBudget.checksUsed,
        fuzzyCapped,
        requestSeq: reqSeq,
        isStaleResponse,
        candidateCountBeforeFilter: candidateIndices.length,
        matchedCountAfterFilter: totalResults,
      },
    };
  }

  return { search, suggest };
}
