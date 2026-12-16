import { SupportedLocale } from '../localeEngine';

export interface JuniorShelfCopy {
  badge: string;
  title: string;
  description: string;
}

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
    acronym: string;
    creatorName: string;
    creatorRole: string;
    copyright: string;
  };
  localeSwitcher: {
    groupAriaLabel: string;
    activeId: string;
    switchToId: string;
    activeEn: string;
    switchToEn: string;
    switchToEnJournal: string;
    switchToEnHome: string;
    idCode: string;
    enCode: string;
  };
  greetings: {
    default: string;
    morning: string;
    afternoon: string;
    evening: string;
    night: string;
  };
  modeSwitcher: {
    prompt: string;
    general: string;
    junior: string;
    checkHere: string;
    generalAriaLabel: string;
    juniorAriaLabel: string;
  };
  search: {
    srLabel: string;
    ariaLabel: string;
    placeholder: string;
    resultsCountOne: string;
    resultsCountMany: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
  };
  categories: {
    srHeading: string;
    filterAriaLabel: string;
    all: string;
    english: string;
    numeracy: string;
    literacy: string;
    iceBreaking: string;
    logic: string;
    religion: string;
    sport: string;
  };
  catalog: {
    srGamesHeading: string;
    juniorShelves: {
      waterRescue: JuniorShelfCopy;
      chickenRacing: JuniorShelfCopy;
      otherJunior: JuniorShelfCopy;
    };
  };
  dailyChallenge: {
    label: string;
    cta: string;
  };
  menuCard: {
    play: string;
    soon: string;
    soonBadge: string;
    camera: string;
    cameraShort: string;
    hotBadge: string;
    logicBadge: string;
    logicNodesTitle: string;
    shareAriaLabel: string;
    shareWhatsAppText: string;
    indonesianOnlyBadge: string;
    indonesianOnlyTooltip: string;
    fallbackIconAlt: string;
    tarikTambangAlt: string;
    colorLinkAlt: string;
    kataGolAlt: string;
    wonderMathAlt: string;
    juniorRaceAlt: string;
    gebukGulingAlt: string;
    chickenRaceAlt: string;
    waterHeroAlt: string;
    bawalJuniorAlt: string;
  };
  qrWidget: {
    openAriaLabel: string;
    clickToEnlarge: string;
    modalTitle: string;
    modalSubtitle: string;
    qrImageAlt: string;
    closeAriaLabel: string;
    closeButton: string;
  };
  sidebar: {
    joinChannel: string;
    joinChannelAriaLabel: string;
    teacherJournal: string;
    teacherJournalAriaLabel: string;
    developerLabel: string;
    developerProfileAriaLabel: string;
    socialAriaLabel: string;
    mainNavAriaLabel: string;
    mobileCategoriesAriaLabel: string;
    mobileMoreAriaLabel: string;
    fullscreenEnterAriaLabel: string;
    fullscreenExitAriaLabel: string;
    galleryLoading: string;
  };
  nav: {
    home: string;
    kidsHub: string;
    kidsHubShort: string;
    logicHub: string;
    logicHubShort: string;
    ifpHub: string;
    about: string;
    aboutShort: string;
    privacy: string;
    privacyShort: string;
    contact: string;
    contactShort: string;
    kidsGuide: string;
    ifpGuide: string;
    indonesianOnlySuffix: string;
  };
  statistics: {
    eyebrow: string;
    heading: string;
    schoolsLabel: string;
    teachersLabel: string;
    mediaLabel: string;
  };
  community: {
    livePrefix: string;
    activeUsers: string;
    heading: string;
    subheading: string;
    namePlaceholder: string;
    nameAriaLabel: string;
    messagePlaceholder: string;
    messageAriaLabel: string;
    submitIdle: string;
    submitSending: string;
    loadingMessages: string;
    emptyState: string;
    loadError: string;
    retryButton: string;
    validationRequired: string;
    submitSuccess: string;
    submitError: string;
    fallbackAuthor: string;
  };
  gallery: {
    heading: string;
    subheading: string;
    imageAlt: string;
    swipeHint: string;
  };
  profile: {
    closeAriaLabel: string;
    badge: string;
    roleSubtitle: string;
    bioParagraph1: string;
    bioParagraph2: string;
    achievementsHeading: string;
    achievement1: string;
    achievement2: string;
    achievement3: string;
    communityHeading: string;
    joinWhatsapp: string;
    closeButton: string;
  };
  gameDetail: {
    backToHome: string;
    backToHomeAriaLabel: string;
    alsoKnownAs: string;
    ifpBadge: string;
    kidsBadge: string;
    logicBadge: string;
    targetAudienceHeading: string;
    subjectHeading: string;
    learningFocusHeading: string;
    overviewHeading: string;
    mechanicsHeading: string;
    confirmedModesHeading: string;
    classroomHeading: string;
    howToPlayHeading: string;
    learningBenefitsHeading: string;
    learningObjectivesHeading: string;
    compatibilityHeading: string;
    devicesInputHeading: string;
    inputPrefix: string;
    languageAvailabilityHeading: string;
    relatedProductsAriaLabel: string;
    relatedProductsHeading: string;
    promotionalTagsHeading: string;
    relatedCollectionsAriaLabel: string;
    relatedCollectionsHeading: string;
    playNow: string;
    comingSoon: string;
    copyLink: string;
    copyLinkAriaLabel: string;
    copySuccess: string;
    copyFailed: string;
    indonesianOnlyNotice: string;
  };
  hubIfp: {
    back: string;
    badge: string;
    breadcrumbAriaLabel: string;
    home: string;
    currentPage: string;
  };
  guideIfp: {
    back: string;
    breadcrumbAriaLabel: string;
    home: string;
    currentPage: string;
  };
  journal: {
    backToHome: string;
    backToHomeAriaLabel: string;
    readGuide: string;
  };
  notFound: {
    docTitle: string;
    heading: string;
    description: string;
    returnHome: string;
  };
  common: {
    indonesianOnlyTag: string;
    indonesianOnlyPageHint: string;
  };
}

type Join<K, P> = K extends string | number
  ? P extends string | number
    ? `${K}.${P}`
    : never
  : never;

type LeafPaths<T> = T extends string
  ? never
  : {
      [K in keyof T]: T[K] extends string ? K & string : Join<K & string, LeafPaths<T[K]>>;
    }[keyof T];

export type TranslationKey = LeafPaths<TranslationDictionary>;
export type TranslationParams = Record<string, string | number>;
export type LocaleDictionaries = Record<SupportedLocale, TranslationDictionary>;
