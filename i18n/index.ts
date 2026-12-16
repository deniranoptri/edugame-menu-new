import { SupportedLocale } from '../localeEngine';
import { idTranslations } from './id';
import { enTranslations } from './en';
import {
  LocaleDictionaries,
  TranslationDictionary,
  TranslationKey,
  TranslationParams,
} from './types';

export type { TranslationDictionary, TranslationKey, TranslationParams };

export const TRANSLATIONS: LocaleDictionaries = {
  id: idTranslations,
  en: enTranslations,
};

export function resolveI18nLocale(locale: SupportedLocale | string | undefined): SupportedLocale {
  return locale === 'en' ? 'en' : 'id';
}

export function getTranslations(locale: SupportedLocale | string = 'id'): TranslationDictionary {
  return resolveI18nLocale(locale) === 'en' ? TRANSLATIONS.en : TRANSLATIONS.id;
}

export function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(params, key)) {
      return String(params[key]);
    }
    return match;
  });
}

function getByDotPath(obj: unknown, path: string): unknown {
  const segments = path.split('.');
  let cursor: unknown = obj;
  for (const segment of segments) {
    if (cursor && typeof cursor === 'object' && segment in (cursor as Record<string, unknown>)) {
      cursor = (cursor as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return cursor;
}

export function t(
  locale: SupportedLocale | string,
  key: TranslationKey | string,
  params?: TranslationParams
): string {
  const dict = getTranslations(locale);
  const raw = getByDotPath(dict, key);
  if (typeof raw !== 'string') {
    const fallbackRaw = getByDotPath(TRANSLATIONS.id, key);
    if (typeof fallbackRaw === 'string') {
      return interpolate(fallbackRaw, params);
    }
    return `[MISSING_I18N_KEY:${key}]`;
  }
  return interpolate(raw, params);
}

export function pluralizeCount(
  locale: SupportedLocale | string,
  count: number,
  oneKey: TranslationKey,
  manyKey: TranslationKey
): string {
  const key = count === 1 ? oneKey : manyKey;
  return t(locale, key, { count });
}

export function flattenDictionaryKeys(
  dict: Record<string, unknown>,
  prefix = ''
): string[] {
  const keys: string[] = [];
  for (const [k, value] of Object.entries(dict)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenDictionaryKeys(value as Record<string, unknown>, fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys.sort();
}

export interface DictionaryParityReport {
  valid: boolean;
  idCount: number;
  enCount: number;
  missingInEn: string[];
  missingInId: string[];
  emptyValues: string[];
}

export function verifyDictionaryParity(): DictionaryParityReport {
  const idKeys = flattenDictionaryKeys(TRANSLATIONS.id as unknown as Record<string, unknown>);
  const enKeys = flattenDictionaryKeys(TRANSLATIONS.en as unknown as Record<string, unknown>);
  const idSet = new Set(idKeys);
  const enSet = new Set(enKeys);

  const missingInEn = idKeys.filter((k) => !enSet.has(k));
  const missingInId = enKeys.filter((k) => !idSet.has(k));
  const emptyValues: string[] = [];

  for (const k of idKeys) {
    const val = getByDotPath(TRANSLATIONS.id, k);
    if (typeof val !== 'string' || val.trim().length === 0) {
      emptyValues.push(`id:${k}`);
    }
  }
  for (const k of enKeys) {
    const val = getByDotPath(TRANSLATIONS.en, k);
    if (typeof val !== 'string' || val.trim().length === 0) {
      emptyValues.push(`en:${k}`);
    }
  }

  return {
    valid: missingInEn.length === 0 && missingInId.length === 0 && emptyValues.length === 0,
    idCount: idKeys.length,
    enCount: enKeys.length,
    missingInEn,
    missingInId,
    emptyValues,
  };
}

const GAME_TAG_TRANSLATIONS: Record<string, { id: string; en: string }> = {
  '🐝 bahasa inggris': { id: '🐝 Bahasa Inggris', en: '🐝 English' },
  '🐝 inggris': { id: '🐝 Bahasa Inggris', en: '🐝 English' },
  '🔢 numerasi': { id: '🔢 Numerasi', en: '🔢 Numeracy' },
  '🔢 matematika': { id: '🔢 Matematika', en: '🔢 Mathematics' },
  '📚 literasi': { id: '📚 Literasi', en: '📚 Literacy' },
  '🎯 ice breaking': { id: '🎯 Ice Breaking', en: '🎯 Ice Breaking' },
  '🧠 logika': { id: '🧠 Logika', en: '🧠 Logic' },
  '🕌 agama': { id: '🕌 Agama', en: '🕌 Religion' },
  '🕌 religion': { id: '🕌 Agama', en: '🕌 Religion' },
  '🏀 olahraga': { id: '🏀 Olahraga', en: '🏀 Sports' },
  '🏀 sport': { id: '🏀 Olahraga', en: '🏀 Sports' },
  '🎨 seni & kreativitas': { id: '🎨 Seni & Kreativitas', en: '🎨 Arts & Creativity' },
  '🔬 sains': { id: '🔬 Sains', en: '🔬 Science' },
  '🔬 ipa': { id: '🔬 IPA', en: '🔬 Science' },
  '🌍 ips': { id: '🌍 IPS', en: '🌍 Social Studies' },
  '🇮🇩 pancasila': { id: '🇮🇩 Pendidikan Pancasila', en: '🇮🇩 Pancasila Education' },
  '🧒 paud & tk': { id: '🧒 PAUD & TK', en: '🧒 Early Childhood' },
  '🧒 paud': { id: '🧒 PAUD', en: '🧒 Early Childhood' },
};

export function translateGameTag(tag: string, locale: SupportedLocale | string): string {
  const safeLocale = resolveI18nLocale(locale);
  const normalized = tag.trim().toLowerCase();
  const mapped = GAME_TAG_TRANSLATIONS[normalized];
  if (mapped) return mapped[safeLocale];
  if (safeLocale === 'en') {
    return tag
      .replace(/\bNumerasi\b/gi, 'Numeracy')
      .replace(/\bMatematika\b/gi, 'Mathematics')
      .replace(/\bLiterasi\b/gi, 'Literacy')
      .replace(/\bLogika\b/gi, 'Logic')
      .replace(/\bBahasa Inggris\b/gi, 'English')
      .replace(/\bBahasa Indonesia\b/gi, 'Indonesian Language')
      .replace(/\bAgama\b/gi, 'Religion')
      .replace(/\bOlahraga\b/gi, 'Sports')
      .replace(/\bKreativitas\b/gi, 'Creativity')
      .replace(/\bSeni\b/gi, 'Arts')
      .replace(/\bSains\b/gi, 'Science')
      .replace(/\bBudaya\b/gi, 'Culture')
      .replace(/\bAnak\b/gi, 'Kids');
  }
  return tag
    .replace(/\bReligion\b/gi, 'Agama')
    .replace(/\bSports?\b/gi, 'Olahraga');
}

export function formatCopyStatus(
  locale: SupportedLocale | string,
  status: 'idle' | 'success' | 'error'
): string {
  if (status === 'success') return t(locale, 'gameDetail.copySuccess');
  if (status === 'error') return t(locale, 'gameDetail.copyFailed');
  return t(locale, 'gameDetail.copyLink');
}
