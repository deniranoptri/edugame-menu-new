/**
 * MANDAI / Papan Interaktif — Lightweight Bilingual Product Card & Search Resolver
 *
 * Uses `data/productCatalogLite.ts` (~65 kB raw / ~14 kB gzip) instead of the full
 * ~407 kB `data/productProfiles.ts` prose dataset so the homepage and hubs never
 * download full GameDetail copy on initial load.
 */

import { GameConfigWithTags } from './types';
import {
  ProductCatalogLiteEntry,
  getProductCatalogLite,
} from './data/productCatalogLite';
import { SupportedLocale, isPublishedProductRoute } from './localeEngine';
import { getTranslations, interpolate, resolveI18nLocale, translateGameTag } from './i18n';

export interface ResolvedProductCardData {
  id: string;
  locale: SupportedLocale;
  contentLocale: SupportedLocale;
  officialName: string;
  subtitle: string;
  subject: string;
  gradeRange: string;
  localizedTags: string[];
  accessibleName: string;
  imageAlt: string;
  gameModes: string[];
  isIndonesianOnlyRoute: boolean;
  profile?: ProductCatalogLiteEntry;
}

function nonEmpty(value: string | undefined | null): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : '';
}

function resolveCanonicalLiteSubtitle(
  config: GameConfigWithTags,
  profile: ProductCatalogLiteEntry | undefined,
  locale: SupportedLocale
): string {
  if (locale === 'en') {
    const profileEn = profile?.en;
    if (profileEn) {
      return (
        nonEmpty(profileEn.subtitle) ||
        nonEmpty(config.en?.subtitle) ||
        nonEmpty(profileEn.subject) ||
        nonEmpty(profileEn.shortDescription)
      );
    }
    return nonEmpty(config.en?.subtitle) || nonEmpty(config.en?.subject) || nonEmpty(config.subtitle);
  }
  return nonEmpty(profile?.subtitle) || nonEmpty(config.subtitle) || nonEmpty(profile?.shortDescription);
}

/**
 * Resolves localized mascot/icon alt text using verified i18n copy and localized tags.
 */
export function resolveProductImageAlt(
  config: GameConfigWithTags,
  officialName: string,
  locale: SupportedLocale
): string {
  const safeLocale = resolveI18nLocale(locale);
  const tr = getTranslations(safeLocale).menuCard;
  switch (config.id) {
    case 'color-link-junior':
      return tr.colorLinkAlt;
    case 'kata-gol':
      return tr.kataGolAlt;
    case 'wonder-math-arena':
      return tr.wonderMathAlt;
    case 'junior-race-academy':
      return tr.juniorRaceAlt;
    case 'gebuk-guling-matematika':
      return tr.gebukGulingAlt;
    case 'tarik-tambang':
      return tr.tarikTambangAlt;
    case 'chicken-race-junior':
      return tr.chickenRaceAlt;
    case 'water-hero-junior':
      return tr.waterHeroAlt;
    case 'bawal-junior':
      return tr.bawalJuniorAlt;
    default: {
      const localizedTags = (config.tags || [])
        .map((tag) => translateGameTag(tag, safeLocale))
        .join(', ');
      return interpolate(tr.fallbackIconAlt, {
        title: officialName,
        tags: localizedTags,
      }).trim();
    }
  }
}

/**
 * Resolves canonical bilingual data for product cards (MenuCard, Hubs, DailyChallenge).
 * Canonical `profile.en` ALWAYS overrides legacy `config.en` on English routes.
 */
export function resolveProductCardData(
  config: GameConfigWithTags,
  locale: SupportedLocale | string = 'id'
): ResolvedProductCardData {
  const safeLocale = resolveI18nLocale(locale);
  const profile = getProductCatalogLite(config.id);
  const hasCanonicalEnglish = Boolean(profile?.en);
  const useEn = safeLocale === 'en' && (hasCanonicalEnglish || Boolean(config.en));
  const contentLocale: SupportedLocale = useEn ? 'en' : 'id';

  const officialName = useEn
    ? nonEmpty(profile?.en?.officialName) || nonEmpty(profile?.officialName) || nonEmpty(config.en?.title) || config.title
    : nonEmpty(profile?.officialName) || config.title;

  const subtitle = resolveCanonicalLiteSubtitle(config, profile, contentLocale);

  const subject = useEn
    ? nonEmpty(profile?.en?.subject) || nonEmpty(config.en?.subject) || nonEmpty(profile?.subject) || nonEmpty(config.subject)
    : nonEmpty(profile?.subject) || nonEmpty(config.subject);

  const gradeRange = useEn
    ? nonEmpty(profile?.en?.gradeRange) || nonEmpty(config.en?.audience) || nonEmpty(profile?.gradeRange) || nonEmpty(config.audience)
    : nonEmpty(profile?.gradeRange) || nonEmpty(config.audience);

  const localizedTags = (config.tags || []).map((tag) => translateGameTag(tag, safeLocale));
  const accessibleName = subtitle ? `${officialName} - ${subtitle}` : officialName;
  const imageAlt = resolveProductImageAlt(config, officialName, safeLocale);
  const isIndonesianOnlyRoute = safeLocale === 'en' && !isPublishedProductRoute(config.id, 'en');

  return {
    id: config.id,
    locale: safeLocale,
    contentLocale,
    officialName,
    subtitle,
    subject,
    gradeRange,
    localizedTags,
    accessibleName,
    imageAlt,
    gameModes: profile?.gameModes ? [...profile.gameModes] : [],
    isIndonesianOnlyRoute,
    profile,
  };
}

/**
 * Builds a deterministic, locale-aware search haystack combining official name,
 * aliases, canonical localized subtitle, subject, grade range, short description,
 * localized tags, and verified keywords.
 */
export function getLocalizedSearchHaystack(
  config: GameConfigWithTags,
  locale: SupportedLocale | string = 'id'
): string {
  const safeLocale = resolveI18nLocale(locale);
  const card = resolveProductCardData(config, safeLocale);
  const profile = card.profile;

  const parts: string[] = [
    config.id,
    config.title,
    card.officialName,
    card.subtitle,
    card.subject,
    card.gradeRange,
    ...card.localizedTags,
    ...(config.tags || []),
    ...(config.hashtags || []),
    ...(config.keywords || []),
    ...(profile?.alternateNames || []),
    ...(profile?.keywords || []),
  ];

  if (safeLocale === 'en') {
    parts.push(
      profile?.en?.shortDescription || '',
      profile?.en?.mechanics || '',
      config.en?.learningFocus || ''
    );
  } else {
    parts.push(
      config.subtitle || '',
      profile?.shortDescription || config.description || '',
      config.learningFocus || ''
    );
  }

  return parts.filter(Boolean).join(' ').toLowerCase();
}
