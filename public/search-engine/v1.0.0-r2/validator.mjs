/**
 * MANDAI GLOBAL SEO 2.0 — PHASE 10C-R2
 * Contract, Freshness, Safety & Strict Constraint Validator (Pure ESM)
 */
import { isSafeRoutePath, isSafeObservedUrl } from './normalizer.mjs';
import { matchesHardFilters } from './engine.mjs';

export const EXPECTED_UPSTREAM_HASHES = Object.freeze({
  baseShadowRegistrySha256: '39764e6095aafd7cf752d373e9caee26432bc6602d09d7871e73b0f981dc516f',
  taxonomyOverlaySha256: 'f33debe7e1b291e7facd64008b2b8c5e8214849e14f173118aeb6e1e6f36ec2b',
  governanceOverlaySha256: '5bb98e1de992b89e73a58f20aa7db0a8381337c3c6858222d72e3adbdc84b357',
  seoOverlaySha256: 'e67b4e57a7905c3ad9baabd3b24ffe66b0aaabd3d75b11445581843d4495f85f',
  publicationOverlaySha256: 'e7d1d1c984dda6b7fb5d6c5ba0aa714dc35d876c9e589769db00aa6af696a898',
});

export const FORBIDDEN_FUTURE_PRODUCTS = [
  'jelajah tubuh', 'jelajah-tubuh',
  'hijaiyah builder', 'hijaiyah-builder',
  'garuda race', 'garuda-race',
  'eco world lab', 'eco-world-lab',
  'bungas world', 'bungas-world',
  'dream job city', 'dream-job-city',
  'my amazing self', 'my-amazing-self',
];

export function validateSearchResponseR2(response, docById = null) {
  const errors = [];
  if (!response || response.schemaVersion !== '1.0.0-r2' || !Array.isArray(response.results)) {
    return { valid: false, errors: ['INVALID_SEARCH_RESPONSE_R2'] };
  }
  if (!Array.isArray(response.broaderSuggestions)) {
    errors.push('MISSING_BROADER_SUGGESTIONS_ARRAY');
  }

  const seen = new Set();
  for (let i = 0; i < response.results.length; i++) {
    const r = response.results[i];
    if (seen.has(r.entityId)) errors.push(`DUPLICATE_ENTITY_IN_RESULTS:${r.entityId}`);
    seen.add(r.entityId);

    if (i > 0) {
      const prev = response.results[i - 1];
      if (prev.score < r.score) {
        errors.push(`UNSORTED_SCORE:${prev.entityId}(${prev.score})<${r.entityId}(${r.score})`);
      } else if (prev.score === r.score) {
        const cmp = prev.entityId.localeCompare(r.entityId, 'en', { sensitivity: 'base' });
        if (cmp > 0) errors.push(`UNSTABLE_TIE_BREAK:${prev.entityId}>${r.entityId}`);
      }
    }

    if (response.appliedFilters?.categories && !response.appliedFilters.categories.includes(r.primaryCategory)) {
      errors.push(`HARD_FILTER_VIOLATION_CATEGORY:${r.entityId}`);
    } else if (docById) {
      const doc = docById.get(r.entityId);
      if (doc && !matchesHardFilters(doc, response.appliedFilters, null)) {
        errors.push(`HARD_FILTER_VIOLATION:${r.entityId}`);
      }
    }

    if (response.intent?.hardConstraints?.fourPlayerRequired && r.verifiedFourPlayer !== true) {
      errors.push(`UNVERIFIED_FOUR_PLAYER_LEAK:${r.entityId}`);
    }
    if (response.intent?.hardConstraints?.excludeJournals && r.entityKind === 'article_resource') {
      errors.push(`JOURNAL_LEAKED_INTO_STRICT_GAME_RESULTS:${r.entityId}`);
    }
    if (!isSafeRoutePath(r.routePath)) {
      errors.push(`UNSAFE_RESULT_ROUTE:${r.entityId}:${r.routePath}`);
    }
    if (r.observedUrl && !isSafeObservedUrl(r.observedUrl)) {
      errors.push(`UNSAFE_OBSERVED_URL:${r.entityId}:${r.observedUrl}`);
    }
  }

  return { valid: errors.length === 0, errors };
}
