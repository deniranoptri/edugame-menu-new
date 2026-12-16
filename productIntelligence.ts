/**
 * MANDAI / Papan Interaktif — Universal Bilingual Product Field Precedence Resolver
 * Phase: PR03F-05
 *
 * Explicit Field Ownership & Precedence Contract:
 * 1. Canonical Product Intelligence (`data/productProfiles.ts`) is the SINGLE
 *    AUTHORITATIVE SOURCE for all verified educational and product metadata:
 *    - officialName, subtitle (when defined), shortDescription, fullDescription,
 *      subject, gradeRange, mechanics, howToPlay, learningBenefits,
 *      learningObjectives, gameModes, languageAvailability, deviceCompatibility,
 *      accessibility, classroomApplication, seoTitle, metaDescription,
 *      verificationStatus.
 * 2. Runtime Catalog Configuration (`App.tsx` / `GameConfigWithTags`) owns ONLY
 *    runtime and presentation properties:
 *    - url (official launch URL), image (mascot/icon asset), bgColor, variant,
 *      isNew, isComingSoon, requiresCamera, tags, categoryKeys, hashtags,
 *      educationLevel, plus legacy fallback subtitle/learningFocus when not
 *      specified in the canonical profile.
 *
 * Never allows stale legacy `game.en` fields to shadow verified `profile.en`
 * canonical fields. Transparently separates:
 *   A. Portal UI language (`locale`)
 *   B. Product information language (`contentLocale`)
 *   C. Actual gameplay language (`profile.languageAvailability.schemaInLanguage`)
 */

import { GameConfigWithTags } from './types';
import { CanonicalProductProfile, getProductProfile } from './data/productProfiles';
import { SupportedLocale, isPublishedProductRoute } from './localeEngine';
import { resolveI18nLocale, translateGameTag } from './i18n';
import { resolveProductImageAlt } from './productCardIntelligence';

export {
  getLocalizedSearchHaystack,
  resolveProductCardData,
  resolveProductImageAlt,
} from './productCardIntelligence';
export type { ResolvedProductCardData } from './productCardIntelligence';

export type FieldAuthority = 'canonical_profile' | 'runtime_config';

export const PRODUCT_FIELD_OWNERSHIP: Readonly<Record<string, FieldAuthority>> = {
  officialName: 'canonical_profile',
  shortDescription: 'canonical_profile',
  fullDescription: 'canonical_profile',
  subject: 'canonical_profile',
  gradeRange: 'canonical_profile',
  mechanics: 'canonical_profile',
  howToPlay: 'canonical_profile',
  learningBenefits: 'canonical_profile',
  learningObjectives: 'canonical_profile',
  gameModes: 'canonical_profile',
  languageAvailability: 'canonical_profile',
  deviceCompatibility: 'canonical_profile',
  accessibility: 'canonical_profile',
  classroomApplication: 'canonical_profile',
  seoTitle: 'canonical_profile',
  metaDescription: 'canonical_profile',
  verificationStatus: 'canonical_profile',
  url: 'runtime_config',
  image: 'runtime_config',
  bgColor: 'runtime_config',
  variant: 'runtime_config',
  isNew: 'runtime_config',
  isComingSoon: 'runtime_config',
  requiresCamera: 'runtime_config',
  tags: 'runtime_config',
  categoryKeys: 'runtime_config',
  hashtags: 'runtime_config',
  educationLevel: 'runtime_config',
} as const;

export interface ResolvedProductDetailData {
  id: string;
  locale: SupportedLocale;
  contentLocale: SupportedLocale;
  hasCanonicalEnglish: boolean;
  isPublishedInLocale: boolean;
  officialName: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  subject: string;
  audience: string;
  gradeRange: string;
  learningFocus: string;
  mechanics: string;
  howToPlay: string[];
  learningBenefits: string[];
  learningObjectives: string[];
  seoTitle: string;
  metaDescription: string;
  localizedTags: string[];
  imageAlt: string;
  profile?: CanonicalProductProfile;
}

function nonEmpty(value: string | undefined | null): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : '';
}

function nonEmptyArray(value: string[] | undefined | null): string[] | undefined {
  return Array.isArray(value) && value.length > 0 ? value : undefined;
}

function resolveCanonicalSubtitle(
  config: GameConfigWithTags,
  profile: CanonicalProductProfile | undefined,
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
 * Resolves canonical bilingual data for Product Detail pages (`GameDetail.tsx`).
 * Canonical `profile.en` ALWAYS overrides stale legacy `game.en` on English routes;
 * canonical `profile` ALWAYS overrides stale legacy `game` fields on Indonesian routes.
 */
export function resolveProductDetailData(
  config: GameConfigWithTags,
  locale: SupportedLocale | string = 'id'
): ResolvedProductDetailData {
  const safeLocale = resolveI18nLocale(locale);
  const profile = getProductProfile(config.id);
  const hasCanonicalEnglish = Boolean(profile?.en);
  const useEn = safeLocale === 'en' && (hasCanonicalEnglish || Boolean(config.en));
  const contentLocale: SupportedLocale = useEn ? 'en' : 'id';
  const isPublishedInLocale = isPublishedProductRoute(config.id, safeLocale);

  const officialName = useEn
    ? nonEmpty(profile?.en?.officialName) || nonEmpty(profile?.officialName) || nonEmpty(config.en?.title) || config.title
    : nonEmpty(profile?.officialName) || config.title;

  const subtitle = resolveCanonicalSubtitle(config, profile, contentLocale);

  const shortDescription = useEn
    ? nonEmpty(profile?.en?.shortDescription) || nonEmpty(config.en?.description) || ''
    : nonEmpty(profile?.shortDescription) || nonEmpty(config.description) || '';

  const fullDescription = useEn
    ? nonEmpty(profile?.en?.fullDescription) || shortDescription
    : nonEmpty(profile?.fullDescription) || shortDescription;

  const subject = useEn
    ? nonEmpty(profile?.en?.subject) || nonEmpty(config.en?.subject) || ''
    : nonEmpty(profile?.subject) || nonEmpty(config.subject) || '';

  const gradeRange = useEn
    ? nonEmpty(profile?.en?.gradeRange) || nonEmpty(config.en?.audience) || ''
    : nonEmpty(profile?.gradeRange) || nonEmpty(config.audience) || '';

  const audience = gradeRange || (useEn ? nonEmpty(config.en?.audience) : nonEmpty(config.audience));

  const learningFocus = useEn
    ? nonEmpty(config.en?.learningFocus) || nonEmpty(profile?.en?.subject) || ''
    : nonEmpty(config.learningFocus) || nonEmpty(profile?.subject) || '';

  const mechanics = useEn
    ? nonEmpty(profile?.en?.mechanics) || ''
    : nonEmpty(profile?.mechanics) || '';

  const howToPlay = useEn
    ? nonEmptyArray(profile?.en?.howToPlay) || nonEmptyArray(config.en?.howToPlay) || []
    : nonEmptyArray(profile?.howToPlay) || nonEmptyArray(config.howToPlay) || [];

  const learningBenefits = useEn
    ? nonEmptyArray(profile?.en?.learningBenefits) || nonEmptyArray(config.en?.educationalBenefits) || []
    : nonEmptyArray(profile?.learningBenefits) || nonEmptyArray(config.educationalBenefits) || [];

  const learningObjectives = useEn
    ? nonEmptyArray(profile?.en?.learningObjectives) || []
    : nonEmptyArray(profile?.learningObjectives) || [];

  const seoTitle = useEn
    ? nonEmpty(profile?.en?.seoTitle) || `${officialName} | Interactive Educational Games | Papan Interaktif`
    : nonEmpty(profile?.seoTitle) || nonEmpty(config.seoTitle) || `${officialName} | Game Edukasi Interaktif | Papan Interaktif`;

  const metaDescription = useEn
    ? nonEmpty(profile?.en?.metaDescription) || shortDescription || `${officialName} - Interactive educational game on Papan Interaktif.`
    : nonEmpty(profile?.metaDescription) || nonEmpty(config.seoDescription) || shortDescription || `${officialName} - ${subtitle}. Game edukasi di Papan Interaktif.`;

  const localizedTags = (config.tags || []).map((tag) => translateGameTag(tag, safeLocale));
  const imageAlt = resolveProductImageAlt(config, officialName, safeLocale);

  return {
    id: config.id,
    locale: safeLocale,
    contentLocale,
    hasCanonicalEnglish,
    isPublishedInLocale,
    officialName,
    subtitle,
    shortDescription,
    fullDescription,
    subject,
    audience,
    gradeRange,
    learningFocus,
    mechanics,
    howToPlay,
    learningBenefits,
    learningObjectives,
    seoTitle,
    metaDescription,
    localizedTags,
    imageAlt,
    profile,
  };
}
