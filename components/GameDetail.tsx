import React, { useEffect, useState } from 'react';
import { GameConfigWithTags } from '../types';
import { AdSenseInArticle } from './AdSenseInArticle';
import { applySEOMetadata, HreflangEntry } from '../seo';
import {
  AlternateRouteResolution,
  isPublishedProductRoute,
  safeEncodeSlug,
} from '../localeEngine';
import { resolveProductDetailData } from '../productIntelligence';
import LanguageSwitcher from './LanguageSwitcher';
import { formatCopyStatus, getTranslations, translateGameTag } from '../i18n';

interface GameDetailProps {
  locale?: 'id' | 'en';
  game: GameConfigWithTags;
  onBack: () => void;
  onSwitchLocale?: (resolution: AlternateRouteResolution) => void;
}

const IFP_BADGE_IDS = new Set([
  'nusaboard',
  'doodle',
  'adu-tarik-dino',
  'puzzle',
  'banua-fruit-blast',
  'traditional',
  'color-link-junior',
  'tarik-tambang',
  'chicken-race-junior',
  'water-hero-junior',
]);

const CONTAIN_IMAGE_IDS = new Set([
  'color-link-junior',
  'kata-gol',
  'junior-race-academy',
  'gebuk-guling-matematika',
  'tarik-tambang',
  'chicken-race-junior',
  'water-hero-junior',
]);

const NON_GAME_APP_IDS = new Set(['nusaboard', 'rimba-pedia', 'mewarnai', 'belajar-angka']);

const EN_SIBLING_PRODUCT_LINKS: Array<{ id: string; href: string; label: string }> = [
  { id: 'bawal-junior', href: '/en/game/bawal-junior', label: 'BAWAL JUNIOR — Early Learning River Adventure' },
  { id: 'sciencelink', href: '/en/game/sciencelink', label: 'SCIENCELINK — Science Logic Puzzle' },
  { id: 'banua-fruit-blast', href: '/en/game/banua-fruit-blast', label: 'Fruit Blast — Fast Mental Math' },
  { id: 'puzzle', href: '/en/game/puzzle', label: 'Photo Puzzle — Interactive Jigsaw' },
  { id: 'doodle', href: '/en/game/doodle', label: 'Doodle AI — Draw & Guess' },
  { id: 'adu-tarik-dino', href: '/en/game/adu-tarik-dino', label: 'Dino Tug-of-War — Split-Screen Math' },
  { id: 'nusaboard', href: '/en/game/nusaboard', label: 'NusaBoard — Digital Whiteboard & Mind Map' },
  { id: 'traditional', href: '/en/game/traditional', label: 'Lomba 17an — Indonesian Traditional Games' },
];

function formatDeviceLabel(device: string, isEn: boolean): string {
  if (!isEn) return device;
  return device
    .replace(/HP \(Browser Web Modern\)/gi, 'Smartphone (Modern Web Browser)')
    .replace(/Komputer\s*&\s*Laptop/gi, 'Laptop & Desktop')
    .replace(/Papan Interaktif/gi, 'Interactive Flat Panel');
}

function formatInputLabel(input: string, isEn: boolean): string {
  if (!isEn) return input;
  return input
    .replace(/Layar sentuh \(Touch \/ Pinch-Zoom\)/gi, 'Touchscreen (Touch / Pinch-Zoom)')
    .replace(/Layar sentuh \(Touch\)/gi, 'Touchscreen')
    .replace(/Layar sentuh/gi, 'Touchscreen')
    .replace(/Sentuh/gi, 'Touch');
}

function formatModeLabel(mode: string, isEn: boolean): string {
  if (!isEn) return mode;
  return mode
    .replace(/Mode Solo/gi, 'Solo Mode')
    .replace(/Mode Duel/gi, 'Duel Mode')
    .replace(/Mode Guru/gi, 'Teacher Mode')
    .replace(/\bLatihan\b/g, 'Practice')
    .replace(/\((\d+)\s*Pemain\)/gi, '($1 Players)')
    .replace(/(\d+)\s*Pemain/gi, '$1 Players');
}

function navigateSpa(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  window.history.pushState({}, '', href);
  window.dispatchEvent(new Event('popstate'));
}

const GameDetail: React.FC<GameDetailProps> = ({ game, onBack, locale = 'id', onSwitchLocale }) => {
  const [hasImgError, setHasImgError] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    setHasImgError(false);
    setCopyStatus('idle');
  }, [game.id, locale]);

  const isEnLocale = locale === 'en';
  const activeLocale = isEnLocale ? 'en' : 'id';
  const detailData = resolveProductDetailData(game, activeLocale);
  const profile = detailData.profile;
  const i18nCopy = getTranslations(activeLocale);
  const detailCopy = i18nCopy.gameDetail;
  const cardCopy = i18nCopy.menuCard;
  const isEn = detailData.contentLocale === 'en';
  const isUnpublishedEnPreview = isEnLocale && !isPublishedProductRoute(game.id, 'en');

  const handleCopyLink = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareUrl);
        setCopyStatus('success');
        return;
      }
      setCopyStatus('error');
    } catch {
      setCopyStatus('error');
    }
  };

  const displayTitle = detailData.officialName;
  const displaySubtitle = detailData.subtitle;
  const displayDescription = detailData.shortDescription;
  const displayFullDescription = detailData.fullDescription;
  const displaySubject = detailData.subject;
  const displayAudience = detailData.audience;
  const displayGradeRange = detailData.gradeRange;
  const displayLearningFocus = detailData.learningFocus;
  const displayHowToPlay = detailData.howToPlay;
  const displayEducationalBenefits = detailData.learningBenefits;
  const displayMechanics = detailData.mechanics;

  const distinctAliases = (profile?.alternateNames || []).filter(
    (alias) => alias.trim().toLowerCase() !== displayTitle.trim().toLowerCase()
  );

  const rawLearningObjectives = detailData.learningObjectives;

  const distinctLearningObjectives =
    rawLearningObjectives.length > 0
      ? rawLearningObjectives.filter(
          (obj) =>
            !(displayEducationalBenefits || []).some(
              (ben) => ben.trim().toLowerCase() === obj.trim().toLowerCase()
            )
        )
      : [];

  useEffect(() => {
    const docTitle = detailData.seoTitle;
    const descriptionText = detailData.metaDescription;

    const baseUrl = 'https://papaninteraktif.com';
    const encodedId = safeEncodeSlug(game.id);
    const idPath = `/game/${encodedId}`;
    const enPath = `/en/game/${encodedId}`;
    const currentUrl = baseUrl + (isEnLocale ? enPath : idPath);

    const hreflangs: HreflangEntry[] = isPublishedProductRoute(game.id, 'en')
      ? [
          { lang: 'id', href: baseUrl + idPath },
          { lang: 'en', href: baseUrl + enPath },
          { lang: 'x-default', href: baseUrl + idPath },
        ]
      : [];

    const isNonGameApp = profile ? profile.productKind === 'LearningResource' : NON_GAME_APP_IDS.has(game.id);
    const verifiedSubject = displaySubject || profile?.subject || game.subject;
    const descriptionForLocale = isEn
      ? (profile?.en?.metaDescription || displayDescription || `${displayTitle} - Interactive educational app on Papan Interaktif.`)
      : descriptionText;
    const canonicalProductId = `${baseUrl}${idPath}#app`;
    const breadcrumbId = `${currentUrl}#breadcrumb`;
    const audienceLabel = displayAudience || game.audience || 'student';
    const cleanLaunchUrl = game.url ? game.url.replace(/([^:]\/)\/+$/, '$1') : '';
    const appSchemaLanguage = profile ? profile.languageAvailability.schemaInLanguage : 'id';

    const productEntity: Record<string, any> = {
      '@type': isNonGameApp ? ['WebApplication', 'LearningResource'] : ['VideoGame', 'WebApplication'],
      '@id': canonicalProductId,
      name: displayTitle,
      description: descriptionForLocale,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires HTML5 and JavaScript',
      inLanguage: appSchemaLanguage,
      isAccessibleForFree: true,
      educationalUse: displayLearningFocus || game.learningFocus || 'Interactive Learning',
      educationalLevel: audienceLabel,
      audience: {
        '@type': 'EducationalAudience',
        educationalRole: 'student',
        audienceType: audienceLabel,
      },
      brand: {
        '@id': 'https://papaninteraktif.com/#brand-mandai',
      },
      creator: {
        '@id': 'https://papaninteraktif.com/#founder',
      },
      publisher: {
        '@id': 'https://papaninteraktif.com/#organization',
      },
      isPartOf: {
        '@id': 'https://papaninteraktif.com/#website',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: isEnLocale ? 'USD' : 'IDR',
        availability: 'https://schema.org/InStock',
      },
      url: currentUrl,
      mainEntityOfPage: {
        '@id': currentUrl,
      },
    };

    if (!isNonGameApp) {
      productEntity.gamePlatform = 'Web Browser';
    }

    if (rawLearningObjectives.length > 0) {
      productEntity.teaches = rawLearningObjectives;
    }

    if (distinctAliases.length === 1) {
      productEntity.alternateName = distinctAliases[0];
    } else if (distinctAliases.length > 1) {
      productEntity.alternateName = distinctAliases;
    }

    if (isNonGameApp && profile?.learningResourceType) {
      productEntity.learningResourceType = isEnLocale
        ? profile.learningResourceType.en
        : profile.learningResourceType.id;
    }

    if (cleanLaunchUrl) {
      productEntity.potentialAction = {
        '@type': isNonGameApp ? 'UseAction' : 'PlayAction',
        target: cleanLaunchUrl,
      };
    }

    if (verifiedSubject) {
      productEntity.about = {
        '@type': 'Thing',
        name: verifiedSubject,
      };
    }

    if (game.image) {
      productEntity.image = game.image;
    }

    const breadcrumbItems = isEnLocale
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://papaninteraktif.com/en/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name:
              game.educationLevel === 'paud'
                ? 'Educational Games for Kids'
                : 'Educational Games for Interactive Flat Panels',
            item:
              game.educationLevel === 'paud'
                ? 'https://papaninteraktif.com/en/educational-games-for-kids'
                : 'https://papaninteraktif.com/en/educational-games-for-interactive-flat-panels',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: displayTitle,
            item: currentUrl,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Papan Interaktif',
            item: 'https://papaninteraktif.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: game.educationLevel === 'paud' ? 'Game Edukasi Anak' : 'Game Edukasi IFP',
            item:
              game.educationLevel === 'paud'
                ? 'https://papaninteraktif.com/game-edukasi-anak'
                : 'https://papaninteraktif.com/game-edukasi-ifp',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: displayTitle,
            item: currentUrl,
          },
        ];

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': currentUrl,
          url: currentUrl,
          name: docTitle,
          description: descriptionForLocale,
          inLanguage: isEnLocale ? 'en' : 'id',
          isPartOf: { '@id': 'https://papaninteraktif.com/#website' },
          publisher: { '@id': 'https://papaninteraktif.com/#organization' },
          mainEntity: { '@id': canonicalProductId },
          breadcrumb: { '@id': breadcrumbId },
        },
        productEntity,
        {
          '@type': 'BreadcrumbList',
          '@id': breadcrumbId,
          itemListElement: breadcrumbItems,
        },
      ],
    };

    applySEOMetadata({
      lang: locale,
      title: docTitle,
      description: descriptionForLocale,
      canonical: currentUrl,
      hreflangs,
      robots: isUnpublishedEnPreview ? { noindex: true, nofollow: true } : undefined,
      openGraph: {
        type: 'website',
        title: docTitle,
        description: descriptionForLocale,
        url: currentUrl,
        locale: isEnLocale ? 'en_US' : 'id_ID',
        image: game.image || undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: docTitle,
        description: descriptionForLocale,
        image: game.image || undefined,
      },
      jsonLd: schemaData,
    });
  }, [game, locale, isEn, isEnLocale, isUnpublishedEnPreview, detailData.seoTitle, detailData.metaDescription, displayTitle, displayDescription, displaySubject, displayAudience, displayLearningFocus]);

  const ifpNote = isEn
    ? (profile?.deviceCompatibility.ifpNoteEn || profile?.deviceCompatibility.ifpNoteId)
    : profile?.deviceCompatibility.ifpNoteId;

  const languageNote = isEn
    ? (profile?.languageAvailability.verifiedInterfaceNoteEn || profile?.languageAvailability.verifiedInterfaceNoteId)
    : profile?.languageAvailability.verifiedInterfaceNoteId;

  const accessNote = isEn
    ? (profile?.accessibility.accessNoteEn || profile?.accessibility.accessNoteId)
    : profile?.accessibility.accessNoteId;

  const limitations = isEn
    ? (profile?.accessibility.limitationsEn || profile?.accessibility.limitationsId || [])
    : (profile?.accessibility.limitationsId || []);

  const classroomAppText = isEn
    ? profile?.classroomApplication?.en
    : profile?.classroomApplication?.id;

  const relatedProductLinks = isEn
    ? EN_SIBLING_PRODUCT_LINKS.filter((item) => item.id !== game.id).slice(0, 4)
    : (profile?.relatedProducts || []);
  const relatedArticleLinks = isEn
    ? [
        {
          href: '/en/journal/interactive-whiteboard-games',
          label: 'Interactive Whiteboard & Smartboard Games for Teachers',
        },
        {
          href: '/en/journal/collaborative-learning-using-interactive-flat-panel',
          label: 'Collaborative Learning Using Interactive Flat Panels',
        },
      ]
    : (profile?.relatedArticles || []);

  return (
    <article className="max-w-4xl mx-auto p-4 md:p-8 animate-fadeIn">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <a
          href={isEnLocale ? '/en/' : '/'}
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
          className="flex items-center gap-2 text-[#0C1A69] font-bold hover:underline"
          aria-label={detailCopy.backToHomeAriaLabel}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          {detailCopy.backToHome}
        </a>
        {onSwitchLocale && (
          <LanguageSwitcher
            currentLocale={isEnLocale ? 'en' : 'id'}
            currentPath={isEnLocale ? `/en/game/${safeEncodeSlug(game.id)}` : `/game/${safeEncodeSlug(game.id)}`}
            onSelectLocale={onSwitchLocale}
          />
        )}
      </div>

      <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-lg border-2 border-white">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3 flex justify-center">
            <div
              className="w-full aspect-square max-w-[240px] rounded-3xl p-4 shadow-inner flex items-center justify-center border-4"
              style={{ background: game.bgColor, borderColor: 'rgba(255,255,255,0.5)' }}
            >
              {game.id === 'tarik-tambang' && hasImgError ? (
                <div
                  role="img"
                  aria-label={cardCopy.tarikTambangAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-white text-center"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="w-20 h-20 drop-shadow-md"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M8 32h48" />
                    <path d="M26 24l-8 8 8 8" />
                    <path d="M38 24l8 8-8 8" />
                    <circle cx="32" cy="32" r="5" fill="#FACC15" stroke="white" strokeWidth="2.5" />
                  </svg>
                  <span className="mt-2 text-xs font-black uppercase tracking-widest">MANDAI TARIK TAMBANG</span>
                </div>
              ) : game.id === 'chicken-race-junior' && hasImgError ? (
                <div
                  role="img"
                  aria-label={cardCopy.chickenRaceAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-white text-center"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="w-20 h-20 drop-shadow-md"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="32" cy="36" r="18" fill="#FACC15" stroke="white" />
                    <path d="M26 16c0-3 3-5 6-5s6 2 6 5" fill="#EF4444" stroke="white" />
                    <polygon points="28,38 36,38 32,44" fill="#EA580C" stroke="white" strokeWidth="2" />
                  </svg>
                  <span className="mt-2 text-xs font-black uppercase tracking-widest">CHICKEN RACE JUNIOR</span>
                </div>
              ) : game.id === 'water-hero-junior' && hasImgError ? (
                <div
                  role="img"
                  aria-label={cardCopy.waterHeroAlt}
                  className="w-full h-full flex flex-col items-center justify-center p-4 text-white text-center"
                >
                  <svg
                    viewBox="0 0 64 64"
                    className="w-20 h-20 drop-shadow-md"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M32 10C32 10 14 29 14 40a18 18 0 0 0 36 0C50 29 32 10 32 10Z" fill="#38BDF8" stroke="white" />
                  </svg>
                  <span className="mt-2 text-xs font-black uppercase tracking-widest">WATER HERO JUNIOR</span>
                </div>
              ) : (
                game.image && (
                  <img
                    src={game.image}
                    alt={detailData.imageAlt}
                    width={
                      game.id === 'chicken-race-junior' || game.id === 'water-hero-junior'
                        ? 1254
                        : game.id === 'bawal-junior'
                          ? 1536
                          : 256
                    }
                    height={
                      game.id === 'chicken-race-junior' || game.id === 'water-hero-junior'
                        ? 1254
                        : game.id === 'bawal-junior'
                          ? 1024
                          : 256
                    }
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={`w-full h-full ${CONTAIN_IMAGE_IDS.has(game.id) ? 'object-contain p-2' : 'object-cover'} rounded-xl drop-shadow-md`}
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (
                        game.id === 'tarik-tambang' ||
                        game.id === 'chicken-race-junior' ||
                        game.id === 'water-hero-junior'
                      ) {
                        setHasImgError(true);
                      }
                    }}
                  />
                )
              )}
            </div>
          </div>

          <div className="w-full md:w-2/3 flex flex-col gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-[#0C1A69] mb-2">{displayTitle}</h1>
              <p className="text-lg md:text-xl font-bold text-[#0C1A69]/70">{displaySubtitle}</p>
              {distinctAliases.length > 0 && (
                <p className="mt-1.5 text-xs md:text-sm font-semibold text-[#0C1A69]/65">
                  {detailCopy.alsoKnownAs}
                  <span>{distinctAliases.join(' · ')}</span>
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 my-2">
              {!isEn && game.educationLevel === 'paud' && (
                <a
                  href="/game-edukasi-anak"
                  onClick={(e) => navigateSpa(e, '/game-edukasi-anak')}
                  className="px-3 py-1 bg-[#FFEBEE] text-[#B71C1C] text-xs font-black uppercase rounded-full tracking-wider hover:bg-[#ffcdd2] transition-colors cursor-pointer border-2 border-transparent hover:border-[#ef9a9a]"
                >
                  {detailCopy.kidsBadge}
                </a>
              )}
              {!isEn && game.categoryKeys?.includes('logic') && (
                <a
                  href="/game-logika"
                  onClick={(e) => navigateSpa(e, '/game-logika')}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-black uppercase rounded-full tracking-wider hover:bg-indigo-200 transition-colors cursor-pointer border-2 border-transparent hover:border-indigo-300"
                >
                  {detailCopy.logicBadge}
                </a>
              )}
              {IFP_BADGE_IDS.has(game.id) && (
                <a
                  href={isEn ? '/en/educational-games-for-interactive-flat-panels' : '/game-edukasi-ifp'}
                  onClick={(e) =>
                    navigateSpa(
                      e,
                      isEn ? '/en/educational-games-for-interactive-flat-panels' : '/game-edukasi-ifp'
                    )
                  }
                  className="px-3 py-1 bg-teal-100 text-teal-800 text-xs font-black uppercase rounded-full tracking-wider hover:bg-teal-200 transition-colors cursor-pointer border-2 border-transparent hover:border-teal-300"
                >
                  {detailCopy.ifpBadge}
                </a>
              )}
              {game.tags?.map((tag) => {
                if (tag === '🧠 Logika' || tag === '🎯 Ice Breaking') return null;
                return (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-bold uppercase rounded-full tracking-wider"
                  >
                    {translateGameTag(tag, activeLocale)}
                  </span>
                );
              })}
            </div>

            {displayDescription && (
              <section className="mt-2">
                <p className="text-[#0C1A69]/85 leading-relaxed font-medium">{displayDescription}</p>
              </section>
            )}

            {(displayAudience || displayLearningFocus || displaySubject) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {displayAudience && (
                  <section className="bg-white/60 p-4 rounded-2xl border border-white">
                    <h2 className="text-sm font-black text-[#0C1A69] uppercase tracking-widest mb-1">
                      {detailCopy.targetAudienceHeading}
                    </h2>
                    <p className="text-sm text-[#0C1A69]/85 font-bold">{displayAudience}</p>
                    {displayGradeRange &&
                      displayGradeRange.trim().toLowerCase() !== displayAudience.trim().toLowerCase() && (
                        <p className="text-xs text-[#0C1A69]/70 font-semibold mt-1">{displayGradeRange}</p>
                      )}
                  </section>
                )}

                {displaySubject && (
                  <section className="bg-white/60 p-4 rounded-2xl border border-white">
                    <h2 className="text-sm font-black text-[#0C1A69] uppercase tracking-widest mb-1">
                      {detailCopy.subjectHeading}
                    </h2>
                    <p className="text-sm text-[#0C1A69]/85 font-bold">{displaySubject}</p>
                  </section>
                )}

                {displayLearningFocus && (
                  <section className="bg-white/60 p-4 rounded-2xl border border-white sm:col-span-2">
                    <h2 className="text-sm font-black text-[#0C1A69] uppercase tracking-widest mb-1">
                      {detailCopy.learningFocusHeading}
                    </h2>
                    <p className="text-sm text-[#0C1A69]/85 font-bold">{displayLearningFocus}</p>
                  </section>
                )}
              </div>
            )}

            {/* CANONICAL PRODUCT PROFILE — OVERVIEW, MECHANICS & VERIFIED MODES */}
            {profile && (
              <section className="mt-4 bg-blue-50/75 p-6 rounded-3xl border-2 border-blue-100 shadow-sm space-y-4">
                <h2 className="text-lg font-black text-[#0C1A69] uppercase tracking-wider">
                  {detailCopy.overviewHeading}
                </h2>
                {displayFullDescription &&
                  displayFullDescription.trim().toLowerCase() !== displayDescription.trim().toLowerCase() && (
                    <p className="text-[#0C1A69]/85 leading-relaxed font-medium text-sm md:text-base">
                      {displayFullDescription}
                    </p>
                  )}
                {displayMechanics && (
                  <div className="bg-white/80 p-4 rounded-2xl border border-blue-100">
                    <h3 className="text-xs font-black text-[#0C1A69] uppercase tracking-widest mb-1">
                      {detailCopy.mechanicsHeading}
                    </h3>
                    <p className="text-sm text-[#0C1A69]/85 font-medium leading-relaxed">{displayMechanics}</p>
                  </div>
                )}
                {profile.gameModes.length > 0 && (
                  <div className="bg-white/80 p-4 rounded-2xl border border-blue-100">
                    <h3 className="text-xs font-black text-[#0C1A69] uppercase tracking-widest mb-2">
                      {detailCopy.confirmedModesHeading}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {profile.gameModes.map((mode) => (
                        <li
                          key={mode}
                          className="px-3 py-1 rounded-xl bg-blue-100/90 text-[#0C1A69] text-xs font-black tracking-wide border border-blue-200"
                        >
                          {formatModeLabel(mode, isEn)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {classroomAppText && (
                  <div className="bg-white/80 p-4 rounded-2xl border border-blue-100">
                    <h3 className="text-xs font-black text-[#0C1A69] uppercase tracking-widest mb-1">
                      {detailCopy.classroomHeading}
                    </h3>
                    <p className="text-sm text-[#0C1A69]/85 font-medium leading-relaxed">{classroomAppText}</p>
                  </div>
                )}
              </section>
            )}

            {displayHowToPlay && displayHowToPlay.length > 0 && (
              <section className="mt-4 bg-white/55 p-6 rounded-3xl border-2 border-white shadow-sm">
                <h2 className="text-lg font-black text-[#0C1A69] uppercase tracking-widest mb-4">
                  {detailCopy.howToPlayHeading}
                </h2>
                <ol className="list-decimal list-outside ml-5 space-y-2 text-[#0C1A69]/85 font-medium">
                  {displayHowToPlay.map((step, index) => (
                    <li key={index} className="pl-1 leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {displayEducationalBenefits && displayEducationalBenefits.length > 0 && (
              <section className="mt-4 bg-white/55 p-6 rounded-3xl border-2 border-white shadow-sm">
                <h2 className="text-lg font-black text-[#0C1A69] uppercase tracking-widest mb-4">
                  {detailCopy.learningBenefitsHeading}
                </h2>
                <ul className="list-disc list-outside ml-5 space-y-2 text-[#0C1A69]/85 font-medium">
                  {displayEducationalBenefits.map((benefit, index) => (
                    <li key={index} className="pl-1 leading-relaxed">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {distinctLearningObjectives.length > 0 && (
              <section className="mt-4 bg-white/55 p-6 rounded-3xl border-2 border-white shadow-sm">
                <h2 className="text-lg font-black text-[#0C1A69] uppercase tracking-widest mb-4">
                  {detailCopy.learningObjectivesHeading}
                </h2>
                <ul className="list-disc list-outside ml-5 space-y-2 text-[#0C1A69]/85 font-medium">
                  {distinctLearningObjectives.map((objective, index) => (
                    <li key={index} className="pl-1 leading-relaxed">
                      {objective}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* DEVICE COMPATIBILITY, LANGUAGE AVAILABILITY & ACCESSIBILITY NOTES */}
            {profile && (
              <section className="mt-4 bg-teal-50/85 p-6 rounded-3xl border-2 border-teal-100 shadow-sm space-y-4">
                <h2 className="text-lg font-black text-teal-950 uppercase tracking-wider">
                  {detailCopy.compatibilityHeading}
                </h2>
                {ifpNote && (
                  <p className="text-teal-900/90 leading-relaxed font-medium text-sm md:text-base">
                    {ifpNote}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/85 p-4 rounded-2xl border border-teal-100">
                    <h3 className="text-xs font-black text-teal-950 uppercase tracking-widest mb-1">
                      {detailCopy.devicesInputHeading}
                    </h3>
                    <p className="text-teal-900/85 font-medium leading-relaxed">
                      {profile.deviceCompatibility.verifiedDevices.map((d) => formatDeviceLabel(d, isEn)).join(', ')}.{' '}
                      {detailCopy.inputPrefix}
                      {profile.deviceCompatibility.inputMethods.map((m) => formatInputLabel(m, isEn)).join(', ')}.
                    </p>
                  </div>
                  <div className="bg-white/85 p-4 rounded-2xl border border-teal-100">
                    <h3 className="text-xs font-black text-teal-950 uppercase tracking-widest mb-1">
                      {detailCopy.languageAvailabilityHeading}
                    </h3>
                    <p className="text-teal-900/85 font-medium leading-relaxed">
                      {languageNote}
                    </p>
                  </div>
                </div>
                {(accessNote || limitations.length > 0) && (
                  <div className="bg-white/80 p-4 rounded-2xl border border-teal-100 space-y-2 text-xs md:text-sm text-teal-950/85">
                    {accessNote && <p className="font-semibold">{accessNote}</p>}
                    {limitations.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-1 font-medium">
                        {limitations.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* RELATED PRODUCTS & ARTICLES FROM CANONICAL PROFILE */}
            {(relatedProductLinks.length > 0 || relatedArticleLinks.length > 0) && (
              <nav
                aria-label={detailCopy.relatedProductsAriaLabel}
                className="mt-4 bg-white/65 p-5 rounded-3xl border-2 border-white shadow-sm space-y-3"
              >
                <h2 className="text-xs font-black text-[#0C1A69] uppercase tracking-widest">
                  {detailCopy.relatedProductsHeading}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[...relatedProductLinks, ...relatedArticleLinks].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => navigateSpa(e, link.href)}
                      className="inline-flex items-center rounded-xl bg-white hover:bg-blue-50 px-3.5 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </nav>
            )}

            {/* PROMOTIONAL HASHTAGS SECTION */}
            {game.hashtags && game.hashtags.length > 0 && (
              <section className="mt-4 bg-amber-50/80 p-5 rounded-2xl border border-amber-200/80">
                <h2 className="text-xs font-black text-amber-900 uppercase tracking-widest mb-2">
                  {detailCopy.promotionalTagsHeading}
                </h2>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-amber-800">
                  {game.hashtags.map((tag, idx) => (
                    <span key={idx} className="bg-amber-100/90 px-2.5 py-1 rounded-md border border-amber-300/60">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* CONTEXTUAL HUB & GUIDE NAVIGATION (ALL 49 ID & 7 EN GAMES) */}
            {(() => {
              const cats = game.categoryKeys || [];
              const navLinks: Array<{ href: string; label: string }> = isEn
                ? [
                    { href: '/en/', label: 'Papan Interaktif Home' },
                    ...(game.educationLevel === 'paud'
                      ? [
                          { href: '/en/educational-games-for-kids', label: 'Educational Games for Kids (Early Years)' },
                          { href: '/en/guides/choosing-educational-games-for-kids', label: 'Guide: Choosing Kids Educational Games' },
                        ]
                      : []),
                    ...(cats.includes('logic')
                      ? [{ href: '/en/logic-educational-games', label: 'Logic & Problem-Solving Games' }]
                      : []),
                    {
                      href: '/en/educational-games-for-interactive-flat-panels',
                      label: 'Interactive Whiteboard & IFP Games',
                    },
                    {
                      href: '/en/journal/interactive-whiteboard-games',
                      label: 'Teacher Guide: Interactive Whiteboard Games',
                    },
                    {
                      href: '/en/guides/using-educational-games-on-interactive-flat-panels',
                      label: 'Classroom IFP Guide',
                    },
                    { href: '/en/journal', label: 'Teacher Journal (EN)' },
                  ]
                : [
                    { href: '/', label: 'Beranda Papan Interaktif' },
                    ...(game.educationLevel === 'paud'
                      ? [
                          { href: '/game-edukasi-anak', label: 'Koleksi Game Edukasi Anak (PAUD & TK)' },
                          { href: '/panduan/memilih-game-edukasi-anak', label: 'Panduan Memilih Game Anak' },
                        ]
                      : []),
                    ...(cats.includes('logic')
                      ? [{ href: '/game-logika', label: 'Koleksi Game Logika & Asah Otak' }]
                      : []),
                    { href: '/game-edukasi-ifp', label: 'Koleksi Game Edukasi IFP' },
                    ...(cats.includes('numeracy')
                      ? [
                          {
                            href: '/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp',
                            label: 'Jurnal: Matematika Interaktif di IFP',
                          },
                        ]
                      : []),
                    ...(cats.includes('literacy')
                      ? [
                          {
                            href: '/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp',
                            label: 'Jurnal: Bahasa Indonesia Interaktif di IFP',
                          },
                        ]
                      : []),
                    ...(cats.includes('english')
                      ? [
                          {
                            href: '/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp',
                            label: 'Jurnal: Bahasa Inggris Interaktif di IFP',
                          },
                        ]
                      : []),
                    ...(cats.includes('religion')
                      ? [
                          {
                            href: '/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp',
                            label: 'Jurnal: Game PAI Interaktif di IFP',
                          },
                        ]
                      : []),
                    ...(cats.includes('sport')
                      ? [
                          {
                            href: '/jurnal-guru/game-pjok-interaktif-menggunakan-ifp',
                            label: 'Jurnal: Game PJOK Interaktif di IFP',
                          },
                        ]
                      : []),
                    { href: '/jurnal-guru', label: 'Jurnal Guru IFP' },
                  ];

              return (
                <nav
                  aria-label={detailCopy.relatedCollectionsAriaLabel}
                  className="mt-4 bg-white/60 p-5 rounded-3xl border-2 border-white shadow-sm"
                >
                  <h2 className="text-xs font-black text-[#0C1A69] uppercase tracking-widest mb-3">
                    {detailCopy.relatedCollectionsHeading}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => navigateSpa(e, link.href)}
                        className="inline-flex items-center rounded-xl bg-blue-50/90 hover:bg-blue-100 px-3.5 py-2 text-xs md:text-sm font-bold text-[#0C1A69] border border-blue-200/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C1A69]"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </nav>
              );
            })()}

            <AdSenseInArticle />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {game.url && !game.isComingSoon ? (
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto text-center px-8 py-4 bg-[#0C1A69] text-white rounded-2xl font-black uppercase tracking-widest shadow-lg hover:scale-105 hover:bg-blue-900 transition-all"
                >
                  {detailCopy.playNow}
                </a>
              ) : (
                <span className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto text-center px-8 py-4 bg-gray-400 text-white rounded-2xl font-black uppercase tracking-widest shadow-inner cursor-not-allowed">
                  {detailCopy.comingSoon}
                </span>
              )}

              <button
                type="button"
                onClick={handleCopyLink}
                data-testid="copy-link-button"
                aria-label={detailCopy.copyLinkAriaLabel}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3.5 bg-white text-[#0C1A69] rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider border-2 border-[#0C1A69]/20 shadow-sm hover:bg-blue-50 hover:border-[#0C1A69]/40 transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                  <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                </svg>
                {detailCopy.copyLink}
              </button>

              {copyStatus !== 'idle' && (
                <span
                  role="status"
                  aria-live="polite"
                  data-testid="copy-link-feedback"
                  className={`text-xs font-extrabold px-3 py-1.5 rounded-xl border ${
                    copyStatus === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border-rose-200'
                  }`}
                >
                  {formatCopyStatus(activeLocale, copyStatus)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default GameDetail;
