/**
 * MANDAI GLOBAL SEO 2.0 — PHASE 10C-R2
 * Pure ESM Text Normalizer, Sanitizer & Route Safety Guards
 */

export const MAX_QUERY_LENGTH = 200;
export const MAX_QUERY_TOKENS = 24;

export const FORBIDDEN_KEYS = new Set([
  '__proto__',
  'constructor',
  'prototype',
  'tostring',
  'valueof',
]);

const BIDI_AND_CONTROL_RE = /[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const HTML_TAG_RE = /<[^>]*>/g;
const COMBINING_MARKS_RE = /[\u0300-\u036f]/g;

export function sanitizeRawQuery(input) {
  const raw = typeof input === 'string' ? input : '';
  const stripped = raw
    .normalize('NFC')
    .replace(BIDI_AND_CONTROL_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const truncated = stripped.length > MAX_QUERY_LENGTH;
  const bounded = truncated ? stripped.slice(0, MAX_QUERY_LENGTH).trimEnd() : stripped;
  return { raw, bounded, truncated };
}

export function normalizeText(input, { keepOriginalTokens = false } = {}) {
  if (typeof input !== 'string' || !input) return '';
  let text = input
    .normalize('NFC')
    .replace(BIDI_AND_CONTROL_RE, ' ');
  if (!keepOriginalTokens) {
    text = text.replace(HTML_TAG_RE, ' ');
  }
  return text
    .normalize('NFD')
    .replace(COMBINING_MARKS_RE, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeQuery(rawInput) {
  const { bounded, truncated } = sanitizeRawQuery(rawInput);
  const cleanedForTokens = bounded
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(HTML_TAG_RE, ' ')
    .normalize('NFD')
    .replace(COMBINING_MARKS_RE, '')
    .toLowerCase()
    .replace(/__proto__/g, ' ')
    .replace(/[^a-z0-9.\-&]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const rawTokens = cleanedForTokens ? cleanedForTokens.split(' ') : [];
  const tokens = [];
  for (const rawTok of rawTokens) {
    const subParts = rawTok.split(/[^a-z0-9]+/).filter(Boolean);
    for (const part of subParts) {
      if (FORBIDDEN_KEYS.has(part)) continue;
      if (part === 'constructor' || part === 'prototype') continue;
      tokens.push(part);
      if (tokens.length >= MAX_QUERY_TOKENS) break;
    }
    if (tokens.length >= MAX_QUERY_TOKENS) break;
  }

  return {
    boundedQuery: bounded,
    normalizedQuery: tokens.join(' '),
    truncated,
    tokens,
  };
}

export function tokenizeIndexField(text) {
  if (typeof text !== 'string' || !text) return [];
  const folded = text
    .normalize('NFC')
    .replace(BIDI_AND_CONTROL_RE, ' ')
    .normalize('NFD')
    .replace(COMBINING_MARKS_RE, '')
    .toLowerCase();

  const out = [];
  const seen = new Set();
  for (const part of folded.split(/[^a-z0-9]+/)) {
    if (!part || FORBIDDEN_KEYS.has(part)) continue;
    if (!seen.has(part)) {
      seen.add(part);
      out.push(part);
    }
  }
  return out;
}

export function sanitizeFilterObject(rawFilters) {
  const safe = Object.create(null);
  if (!rawFilters || typeof rawFilters !== 'object' || Array.isArray(rawFilters)) {
    return safe;
  }
  const allowedKeys = [
    'categories',
    'entityKinds',
    'stageIds',
    'gradeIds',
    'subjectIds',
    'topicIds',
    'modes',
    'devices',
    'locales',
    'teacherUseCases',
  ];
  for (const key of allowedKeys) {
    if (!Object.prototype.hasOwnProperty.call(rawFilters, key)) continue;
    const val = rawFilters[key];
    if (!Array.isArray(val)) continue;
    const cleaned = [];
    for (const item of val) {
      if (typeof item !== 'string') continue;
      const trimmed = item.trim();
      if (!trimmed || FORBIDDEN_KEYS.has(trimmed.toLowerCase())) continue;
      if (!cleaned.includes(trimmed)) cleaned.push(trimmed);
    }
    if (cleaned.length > 0) {
      safe[key] = cleaned;
    }
  }
  if (Object.prototype.hasOwnProperty.call(rawFilters, 'fourPlayerOnly') && rawFilters.fourPlayerOnly === true) {
    safe.fourPlayerOnly = true;
  }
  return safe;
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeRoutePath(routePath) {
  if (typeof routePath !== 'string' || !routePath.startsWith('/')) return false;
  if (routePath.startsWith('//')) return false;
  if (routePath.includes('..') || routePath.includes('\\') || routePath.includes('\0')) return false;
  if (/^(javascript|data|vbscript|file):/i.test(routePath)) return false;
  return true;
}

export function isSafeObservedUrl(urlStr) {
  if (typeof urlStr !== 'string' || !urlStr) return false;
  if (/^(javascript|data|vbscript|file):/i.test(urlStr)) return false;
  try {
    const parsed = new URL(urlStr);
    return parsed.protocol === 'https:' && parsed.hostname === 'papaninteraktif.com';
  } catch {
    return false;
  }
}
