
/* MP20_ACADEMIC_BRIDGE_START */
const mandaiAcademicMapping = Object.freeze(
  {
  "dream-job-city": {
    "profile": "foundation",
    "elementIds": [
      "cp_foundation_values",
      "cp_foundation_identity",
      "cp_foundation_steam_literacy"
    ],
    "status": "EDITORIAL_PROPOSED",
    "officialCertification": false,
    "locales": {
      "id": {
        "approach": "Pembelajaran Tematik Terpadu",
        "elements": [
          {
            "label": "Nilai Agama dan Budi Pekerti",
            "rationale": "Menghargai peran dan pekerjaan orang lain."
          },
          {
            "label": "Jati Diri",
            "rationale": "Mengenali cita-cita dan tanggung jawab."
          },
          {
            "label": "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni",
            "rationale": "Mengenal profesi, alat dan tempat kerja."
          }
        ]
      },
      "en": {
        "approach": "Integrated Thematic Learning",
        "elements": [
          {
            "label": "Religious Values and Character",
            "rationale": "Respecting the roles and work of others."
          },
          {
            "label": "Identity and Self-Development",
            "rationale": "Exploring aspirations and responsibility."
          },
          {
            "label": "Foundations of Literacy, Mathematics, Science, Technology, Engineering and Arts",
            "rationale": "Exploring careers, tools and workplaces."
          }
        ]
      }
    }
  },
  "my-amazing-self": {
    "profile": "foundation",
    "elementIds": [
      "cp_foundation_values",
      "cp_foundation_identity",
      "cp_foundation_steam_literacy"
    ],
    "status": "EDITORIAL_PROPOSED",
    "officialCertification": false,
    "locales": {
      "id": {
        "approach": "Pembelajaran Tematik Terpadu",
        "elements": [
          {
            "label": "Nilai Agama dan Budi Pekerti",
            "rationale": "Menghargai diri sendiri dan orang lain."
          },
          {
            "label": "Jati Diri",
            "rationale": "Mengenali identitas, emosi dan kebiasaan sehat."
          },
          {
            "label": "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni",
            "rationale": "Mengamati anggota tubuh dan fungsinya."
          }
        ]
      },
      "en": {
        "approach": "Integrated Thematic Learning",
        "elements": [
          {
            "label": "Religious Values and Character",
            "rationale": "Respecting oneself and others."
          },
          {
            "label": "Identity and Self-Development",
            "rationale": "Exploring identity, emotions and healthy habits."
          },
          {
            "label": "Foundations of Literacy, Mathematics, Science, Technology, Engineering and Arts",
            "rationale": "Exploring body parts and their functions."
          }
        ]
      }
    }
  },
  "my-happy-family": {
    "profile": "foundation",
    "elementIds": [
      "cp_foundation_values",
      "cp_foundation_identity",
      "cp_foundation_steam_literacy"
    ],
    "status": "EDITORIAL_PROPOSED",
    "officialCertification": false,
    "locales": {
      "id": {
        "approach": "Pembelajaran Tematik Terpadu",
        "elements": [
          {
            "label": "Nilai Agama dan Budi Pekerti",
            "rationale": "Mengenal kasih sayang dan sikap saling menghargai."
          },
          {
            "label": "Jati Diri",
            "rationale": "Mengenali identitas dan peran dalam keluarga."
          },
          {
            "label": "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni",
            "rationale": "Mengenal lingkungan dan aktivitas keluarga."
          }
        ]
      },
      "en": {
        "approach": "Integrated Thematic Learning",
        "elements": [
          {
            "label": "Religious Values and Character",
            "rationale": "Exploring kindness and mutual respect."
          },
          {
            "label": "Identity and Self-Development",
            "rationale": "Understanding identity and family roles."
          },
          {
            "label": "Foundations of Literacy, Mathematics, Science, Technology, Engineering and Arts",
            "rationale": "Exploring family environments and activities."
          }
        ]
      }
    }
  }
}
);

function mandaiAcademicForRoute(route) {
  if (typeof route !== 'string') return null;

  const match = route.match(
    /^\/(?:en\/)?learning\/([a-z0-9-]+)\/?$/
  );

  if (!match) return null;

  return Object.prototype.hasOwnProperty.call(
    mandaiAcademicMapping,match[1]
  ) ? mandaiAcademicMapping[match[1]] : null;
}

function mandaiAcademicRows(record,lang) {
  if (!record || !record.locales?.[lang]) return [];

  const loc = record.locales[lang];
  const id = lang === 'id';

  return [
    [
      id ? 'Relevansi pembelajaran (pemetaan pedagogis)'
         : 'Learning relevance (pedagogical mapping)',
      loc.elements.map(
        e=>e.label+' - '+e.rationale
      )
    ],
    [
      id ? 'Pendekatan pembelajaran'
         : 'Learning approach',
      [loc.approach]
    ]
  ];
}
/* MP20_ACADEMIC_BRIDGE_END */


const mandaiAcademicThemeIndex = Object.freeze(
  {
  "id:Profesi dan Cita-cita": "/learning/dream-job-city",
  "en:Careers and Aspirations": "/en/learning/dream-job-city",
  "id:Diri Sendiri": "/learning/my-amazing-self",
  "en:Myself": "/en/learning/my-amazing-self",
  "id:Keluargaku": "/learning/my-happy-family",
  "en:My Family": "/en/learning/my-happy-family",
  "en:All About Me": "/en/learning/my-amazing-self"
}
);


let mandaiLatestDataPromise;
let mandaiLatestRenderVersion = 0;

function mandaiLoadDynamicLatest() {
  if (!mandaiLatestDataPromise) {
    mandaiLatestDataPromise = fetch(
      '/data/latest-content-v2.json',
      {signal:AbortSignal.timeout(5000)}
    ).then(response => {
      if (!response.ok) {
        throw new Error('Latest registry unavailable');
      }
      return response.json();
    }).then(data => {
      if (!Array.isArray(data.items)) {
        throw new Error('Invalid Latest registry');
      }
      return data.items;
    }).catch(error => {
      mandaiLatestDataPromise = undefined;
      throw error;
    });
  }
  return mandaiLatestDataPromise;
}

async function mandaiRenderDynamicLatest(en, host) {
  const version = ++mandaiLatestRenderVersion;
  const lang = en ? 'en' : 'id';

  try {
    
    const feedItems = await mandaiLoadDynamicLatest();
    const creatorItems = creatorLatestItems().map(item => ({
      id: item.id,
      categoryId: item.kind === 'game'
        ? 'educational_games'
        : 'interactive_learning_media',
      title: item.title,
      routes: {
        id: creatorRouteFor(item.id,'id'),
        en: creatorRouteFor(item.id,'en')
      },
      categoryLabels: item.kind === 'game'
        ? {id:'Game edukasi',en:'Educational game'}
        : {id:'Multimedia interaktif',en:'Interactive learning media'},
      thumbnail: item.thumbnail,
      sequence: item.sequence,
      publishedAt: item.publishedAt,
      visibility: 'published'
    })).filter(item => item.routes.id && item.routes.en);

    
// R10A-12S-06C: Latest publication thumbnail parity.
    const validLatestThumb = value =>
      typeof value === 'string' &&
      /^\/assets\/[a-zA-Z0-9_./-]+$/.test(value) &&
      !value.includes('..');

    const allLatestItems = [...creatorItems,...feedItems];

    const harmonizedLatestItems = allLatestItems.map(item => {
      // R10A-12S-06D-R2: Authoritative latest artwork.
      const authoritative = feedItems.find(other =>
        other.visibility === 'published' &&
        validLatestThumb(other.thumbnail) &&
        item.routes?.id &&
        item.routes?.en &&
        other.routes?.id === item.routes.id &&
        other.routes?.en === item.routes.en
      );

      if (authoritative) {
        return {...item, thumbnail: authoritative.thumbnail};
      }

      if (validLatestThumb(item.thumbnail)) return item;

      const routes = Object.values(item.routes || {})
        .filter(Boolean);

      const matching = allLatestItems.find(other =>
        other !== item &&
        ['published','legacy_observed'].includes(other.visibility) &&
        validLatestThumb(other.thumbnail) &&
        (
          other.id === item.id ||
          Object.values(other.routes || {}).some(
            route => route && routes.includes(route)
          )
        )
      );

      return matching
        ? {...item, thumbnail: matching.thumbnail}
        : item;
    });

    const seenIds = new Set();
    const seenRoutes = new Set();

    const items = harmonizedLatestItems.filter(item => {
      const routes = Object.values(item.routes || {});
      if (seenIds.has(item.id) ||
          routes.some(route => seenRoutes.has(route))) return false;
      seenIds.add(item.id);
      routes.forEach(route => seenRoutes.add(route));
      return true;
    });

    if (version !== mandaiLatestRenderVersion) return;

    const rows = items.filter(item => {
      const route = item.routes?.[lang];

      return typeof route === 'string' &&
        /^\/(?!\/)/.test(route) &&
        !/[\\<>"'?#]/.test(route) &&
        !route.includes('..') &&
        typeof item.title?.[lang] === 'string' &&
        ['legacy_observed','published'].includes(
          item.visibility
        );
    }).sort((a,b) => {
      const at = Date.parse(a.publishedAt);
      const bt = Date.parse(b.publishedAt);

      const ad = Number.isFinite(at);
      const bd = Number.isFinite(bt);

      if (ad && bd && at !== bt) return bt-at;
      if (ad !== bd) return ad ? -1 : 1;

      return (b.sequence ?? -1) -
        (a.sequence ?? -1);
    }).slice(0,5);

    const nodes = rows.map(item => {
      const a = document.createElement('a');
      a.className = 'r10-explore-item';
      a.href = item.routes[lang];

      if (
        typeof item.thumbnail === 'string' &&
        item.thumbnail.startsWith('/assets/') &&
        !item.thumbnail.includes('..')
      ) {
        const img = document.createElement('img');

        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = mandaiDiscoveryThumb(item.thumbnail);
        img.alt = '';
        img.width = 96;
        img.height = 54;

        a.append(img);
      }

      const body = document.createElement('span');
      const title = document.createElement('strong');
      const type = document.createElement('small');

      title.textContent = item.title[lang];

      type.textContent =
        item.categoryLabels?.[lang] ||
        item.categoryId;

      body.append(title,type);
      a.append(body);

      return a;
    });

    host.replaceChildren(...nodes);

  } catch (error) {
    console.warn(
      'MANDAI Latest registry:',
      error.message
    );
  }
}

/**

 * MANDAI GLOBAL — PHASE 10D-01V

 * Isolated Grand Premium Dashboard Controller

 *

 * - Safe DOM construction only (zero innerHTML, zero external requests)

 * - Zero cookies, zero localStorage, zero telemetry, zero login

 * - Asset contract swaps cleanly to real local AVIFs when /data/asset-availability.json reports present

 * - Frozen R2.1 search engine connected read-only (zero ranking changes)

 * - Universal Smart Share across all 6 categories and detail modal (zero PII)

 */

import { createSearchEngine, matchesAcademicTargets } from '/search-engine/v1.0.0-r2/engine.mjs?mc10d=1';

import { I18N, PRIMARY_CATEGORY_ORDER, CATEGORY_CANONICAL_PATHS, CATEGORY_ACCENTS } from '/i18n.mjs';

import { buildCatalogProjection } from '/catalog-adapter.mjs?mc10d=1';
import { mergeCreatorCatalog, creatorEntryFor, creatorRouteFor, creatorLatestItems } from '/creator-catalog.mjs';

import { buildSharePayload, invokeNativeShare, copyLinkText } from '/share.mjs';



const STAGE_ORDER = ['stage_paud', 'stage_tk', 'stage_sd', 'stage_smp', 'stage_sma', 'stage_umum'];

const SUBJECT_ORDER = [

  'subject_matematika',

  'subject_bahasa_indonesia',

  'subject_bahasa_inggris',

  'subject_ipas',

  'subject_ipa',

  'subject_ips',

  'subject_pendidikan_pancasila',

  'subject_pai_budi_pekerti',

  'subject_informatika',

  'subject_kka_coding_ai',

];



const state = {

  locale: document.documentElement.lang === 'en' ? 'en' : 'id',

  selectedCategory: (['/','/en/'].includes(location.pathname) && new URLSearchParams(location.search).get('category') === 'virtual_laboratories') ? 'virtual_laboratories' : null,

  selectedStage: null,

  selectedSubject: null,

  journalExpanded: false,

  lastQuery: '',

  projection: null,

  assetAvailability: null,

  itemById: new Map(),

  searchEngine: null,

  activeDetailItem: null,

  activeSharePayload: null,

  loading: true,

  error: null,

};



function el(tag, className, text) {

  const node = document.createElement(tag);

  if (className) node.className = className;

  if (text !== undefined && text !== null) node.textContent = String(text);

  return node;

}



function clearNode(node) {

  while (node.firstChild) node.removeChild(node.firstChild);

}



function makeCategorySvg(catId) {

  const ns = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(ns, 'svg');

  svg.setAttribute('viewBox', '0 0 24 24');

  svg.setAttribute('fill', 'none');

  svg.setAttribute('stroke', 'currentColor');

  svg.setAttribute('stroke-width', '1.9');

  svg.setAttribute('stroke-linecap', 'round');

  svg.setAttribute('stroke-linejoin', 'round');

  svg.setAttribute('aria-hidden', 'true');

  svg.classList.add('category-icon-svg');



  const path = document.createElementNS(ns, 'path');

  const dMap = {

    educational_games: 'M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z',

    interactive_learning_media: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 16h8M12 17v4M10 9l4 2.5L10 14V9Z',

    virtual_laboratories: 'M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-9V3M8 15h8',

    interactive_cinema: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3 0v12M17 6v12M3 10h4M17 10h4M3 14h4M17 14h4',

    teaching_tools: 'M4 4h16v12H4zM8 20h8M12 16v4M8 9h8M8 12h5',

    teacher_journal: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h11M9 8h6M9 11h4',

  };

  path.setAttribute('d', dMap[catId] || dMap.educational_games);

  svg.appendChild(path);

  return svg;

}



function t() {

  return I18N[state.locale];

}



function formatCount(n) {

  const dict = t();

  if (n === 0) return dict.zeroItemsLabel;

  if (n === 1) return dict.itemCountSingle;

  return dict.itemCountPlural.replace('{n}', String(n));

}




// MANDAI_ADAPTIVE_AVIF_START

const MANDAI_AVIF_LITE_MAP = Object.freeze(
    {
    "/assets/mandai-global/hero/hero-mobile.avif": "/assets/mandai-global/hero/hero-mobile-lite.avif",
    "/assets/mandai-global/categories/educational-games.avif": "/assets/mandai-global/categories/educational-games-lite.avif",
    "/assets/mandai-global/categories/interactive-media.avif": "/assets/mandai-global/categories/interactive-media-lite.avif",
    "/assets/mandai-global/categories/virtual-laboratories.avif": "/assets/mandai-global/categories/virtual-laboratories-lite.avif",
    "/assets/mandai-global/categories/interactive-cinema.avif": "/assets/mandai-global/categories/interactive-cinema-lite.avif",
    "/assets/mandai-global/categories/teaching-tools.avif": "/assets/mandai-global/categories/teaching-tools-lite.avif",
    "/assets/mandai-global/categories/teacher-journal.avif": "/assets/mandai-global/categories/teacher-journal-lite.avif"
}
);

function mandaiLiteAsset(url) {
    return MANDAI_AVIF_LITE_MAP[url] || null;
}

// MANDAI_ADAPTIVE_AVIF_END

function renderHeroVisual() {
  const dict = t();
  const wrapper = document.getElementById('heroArtWrapper');
  const frame = document.getElementById('heroPictureFrame');
  const caption = document.getElementById('heroArtCaption');

  if (!wrapper || !frame) return;

  const picture = frame.querySelector('#mandaiNativeHero');

  if (!picture) return;

  const img = picture.querySelector('img');

  if (img) {
    img.alt = document.documentElement.lang
      .toLowerCase().startsWith('en')
      ? 'MANDAI interactive educational learning banner'
      : 'Banner pembelajaran edukatif interaktif MANDAI';
  }

  wrapper.setAttribute(
    'data-asset-status',
    'available_local_avif'
  );

  if (caption) {
    caption.textContent = dict.heroArtCaptionReady;
  }
}

function updateStaticChrome() {

  const dict = t();

  document.documentElement.lang = dict.htmlLang;

  document.getElementById('skipLink').textContent = dict.skipToContent;

  document.getElementById('brandWordmark').textContent = dict.brandWordmark;

  document.getElementById('navCategories').textContent = dict.navCategories;

  document.getElementById('navExplore').textContent = dict.navExplore;

  document.getElementById('navTools').textContent = dict.navTools;

  document.getElementById('navJournal').textContent = dict.navJournal;

  document.getElementById('navAbout').textContent = dict.navAbout;



  const locBtn = document.getElementById('localeToggleBtn');

  locBtn.textContent = dict.localeButtonLabel;

  locBtn.setAttribute('aria-label', dict.localeButtonAria);



  document.getElementById('heroKicker').textContent = dict.heroKicker;

  document.getElementById('heroTitle').textContent = dict.heroTitle;

  document.getElementById('heroSubtitle').textContent = dict.heroSubtitle;

  document.getElementById('heroTagline').textContent = dict.heroTagline;

  renderHeroVisual();



  document.getElementById('searchLabel').textContent = dict.searchLabel;

  document.getElementById('searchInput').setAttribute('placeholder', dict.searchPlaceholder);

  document.getElementById('searchSubmitBtn').textContent = dict.searchSubmit;

  document.getElementById('searchClearBtn').textContent = dict.searchClear;

  document.getElementById('searchPreviewHeading').textContent = dict.searchPreviewHeading;

  document.getElementById('searchPreviewMeta').textContent = dict.searchPreviewMeta;

  document.getElementById('searchBroaderHeading').textContent = dict.searchBroaderHeading;



  document.getElementById('categoriesHeading').textContent = dict.categoriesHeading;

  document.getElementById('categoriesSubtitle').textContent = dict.categoriesSubtitle;

  document.getElementById('popularHeading').textContent = dict.discoveryPopularHeading;

  document.getElementById('popularSubtitle').textContent = dict.discoveryPopularSubtitle;
  renderR10Popularity();

  document.getElementById('popularUnavailableTitle').textContent = dict.discoveryPopularUnavailableTitle;

  document.getElementById('popularUnavailableDesc').textContent = dict.discoveryPopularUnavailableDesc;

  document.getElementById('latestHeading').textContent = dict.discoveryLatestHeading;

  document.getElementById('latestSubtitle').textContent = dict.discoveryLatestSubtitle;

  document.getElementById('latestUnavailableTitle').textContent = dict.discoveryLatestUnavailableTitle;

  document.getElementById('latestUnavailableDesc').textContent = dict.discoveryLatestUnavailableDesc;



  document.getElementById('exploreHeading').textContent = dict.exploreHeading;

  document.getElementById('exploreSubtitle').textContent = dict.exploreSubtitle;

  document.getElementById('stageGroupLabel').textContent = dict.stageLabel;

  document.getElementById('subjectGroupLabel').textContent = dict.subjectLabel;

  document.getElementById('resetFiltersBtn').textContent = dict.resetFilters;

  document.getElementById('toolsHeading').textContent = dict.toolsHighlightHeading;

  document.getElementById('toolsSubtitle').textContent = dict.toolsHighlightSubtitle;

  document.getElementById('journalHeading').textContent = dict.journalHeading;

  document.getElementById('journalSubtitle').textContent = dict.journalSubtitle;



  document.getElementById('footerMission').textContent = dict.footerMission;

  document.getElementById('footerNotice').textContent = dict.footerNotice;

  document.getElementById('footerNavHeading').textContent = dict.footerNavHeading;

  document.getElementById('footerLinksHeading').textContent = dict.footerLinksHeading;

  document.getElementById('footerStatusReview').textContent = dict.footerStatusReview;

  document.getElementById('footerNavCategories').textContent = dict.navCategories;

  document.getElementById('footerNavExplore').textContent = dict.navExplore;

  document.getElementById('footerNavTools').textContent = dict.navTools;

  document.getElementById('footerNavJournal').textContent = dict.navJournal;



  document.getElementById('closeDialogBtn').textContent = dict.closeModal;

  document.getElementById('detailShareBtn').textContent = dict.shareAction;

  document.getElementById('closeShareDialogBtn').textContent = dict.closeModal;

  document.getElementById('shareDialogTitle').textContent = dict.shareDialogTitle;

  document.getElementById('shareDialogDesc').textContent = dict.shareDialogDesc;

  document.getElementById('shareCopyBtn').textContent = dict.shareCopyLink;

  document.getElementById('shareNativeBtn').textContent = dict.shareNativeButton;

  document.getElementById('shareWhatsAppLink').textContent = dict.shareWhatsApp;

  document.getElementById('shareFacebookLink').textContent = dict.shareFacebook;

  document.getElementById('shareTelegramLink').textContent = dict.shareTelegram;

  document.getElementById('shareSocialNote').textContent = dict.shareSocialNote;

}




// MANDAI_GRAND_SHARE_V2

function mandaiGrandShareIcons() {
  const icons = {
    shareWhatsAppLink: [
      'M20 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20l1.2-4.3A8.5 8.5 0 1 1 20 11.5Z',
      'M8 7.5c-2 2 3 8 6 8.5l2-2-3-1.5-1 1c-1.5-1-2.5-2-3-3.5l1-1L8 7.5Z'
    ],
    shareFacebookLink: [
      'M14 21v-8h3l1-4h-4V6c0-1 1-2 2-2h2V1h-3c-4 0-6 2-6 5v3H6v4h3v8'
    ],
    shareTelegramLink: [
      'M3 11 21 3 17 21 11 15 8 18 8 12 21 3'
    ],
    shareCopyBtn: [
      'M8 8h12v13H8z',
      'M16 8V3H3v13h5'
    ],
    shareNativeBtn: [
      'M12 16V3',
      'M7 8l5-5 5 5',
      'M5 13v8h14v-8'
    ]
  };

  const ns = 'http://www.w3.org/2000/svg';

  for (const [id, paths] of Object.entries(icons)) {
    const button = document.getElementById(id);
    if (!button) continue;

    button.querySelectorAll(
      '.mandai-share-svg'
    ).forEach(node => node.remove());

    const svg = document.createElementNS(ns, 'svg');

    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'mandai-share-svg');

    for (const d of paths) {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      svg.append(path);
    }

    button.prepend(svg);
  }
}

function mandaiGrandSharePreview(title, routePath) {
  // MP20_R5C_SHARE_THUMBNAIL
  const shareEmblem = document
    .getElementById('shareDialog')
    ?.querySelector('.mandai-share-emblem');

  // MANDAI_SHARE_THUMBNAIL_07D
  const matchesShareRoute = item =>
    ['id','en'].some(lang =>
      item?.localized?.[lang]?.routePath === routePath
    );

  const activeItem = state.activeDetailItem;

  const shareItem =
    matchesShareRoute(activeItem)
      ? activeItem
      : Array.from(
          state.itemById?.values() || []
        ).find(matchesShareRoute);

  if (shareEmblem && shareItem) {
    const asset = mandaiResolveContentThumbnail(shareItem);
    const src = typeof asset === 'string'
      ? asset
      : asset?.src;

    if (
      typeof src === 'string' &&
      /^\/assets\/[a-zA-Z0-9/_-]+\.(avif|webp|png|jpe?g)$/i.test(src)
    ) {
      const img = document.createElement('img');

      
      img.className = 'mandai-share-mascot';
      img.width = 88;
      img.height = 88;
      img.alt = '';
      img.decoding = 'async';

      img.addEventListener('error', () => {
        if (shareEmblem.contains(img)) {
          shareEmblem.replaceChildren(
            document.createTextNode('M')
          );
        }
      }, {once:true});

      shareEmblem.replaceChildren(img);
      img.src = src;
      return;
    }
  }

  const dialog = document.getElementById('shareDialog');
  const emblem = dialog?.querySelector('.mandai-share-emblem');

  if (!dialog || !emblem) return;

  emblem.replaceChildren(document.createTextNode('M'));

  const detail = document.getElementById('detailDialog');
  const item = state.activeDetailItem;

  const sameProduct =
    detail?.open &&
    item?.entityKind === 'product_resource' &&
    item.localized?.[state.locale]?.routePath === routePath;

  if (!sameProduct) return;

  const source = detail.querySelector(
    '.mandai-detail-hero img'
  );

  if (!source) return;

  const src = source.currentSrc || source.src;

  let url;

  try {
    url = new URL(src, location.origin);
  } catch {
    return;
  }

  if (
    url.origin !== location.origin ||
    !/^\/assets\/(?:mandai-global\/products(?:-hd)?|virtual-labs)\/[a-zA-Z0-9_-]+\.avif$/.test(
      url.pathname
    ) ||
    url.search ||
    url.hash
  ) return;

  const image = document.createElement('img');

  image.className = 'mandai-share-mascot';
  image.alt = '';
  image.width = 88;
  image.height = 88;
  image.decoding = 'async';

  image.addEventListener('error', () => {
    if (image.parentNode === emblem) {
      emblem.replaceChildren(
        document.createTextNode('M')
      );
    }
  }, { once: true });

  emblem.replaceChildren(image);
  image.src = url.pathname;
}

function mandaiGrandShareRefresh(title, routePath) {
  const dialog = document.getElementById('shareDialog');

  if (!dialog?.open) return;

  const heading = document.getElementById(
    'shareDialogTitle'
  );

  const description = document.getElementById(
    'shareDialogDesc'
  );

  if (heading) {
    heading.textContent = state.locale === 'en'
      ? 'Share Learning'
      : 'Bagikan Pembelajaran';
  }

  if (description) {
    description.textContent = state.locale === 'en'
      ? 'Official MANDAI public link.'
      : 'Tautan publik resmi MANDAI.';
  }

  mandaiGrandShareIcons();
  mandaiGrandSharePreview(title, routePath);
}

// MANDAI_GRAND_SHARE_V2_END


// MANDAI_GRAND_SHARE_V3_START

let mandaiQrGeneration = 0;
let mandaiQrModulePromise = null;
let mandaiQrCurrent = null;

function mandaiQrLabels() {
  return state.locale === 'en' ? {
    button: 'QR Code',
    heading: 'Scan & Start Learning',
    hint: 'Scan with your phone camera.',
    download: 'Download PNG',
    loading: 'Preparing QR code...',
    error: 'Unable to create QR code. Try again.',
    exportError: 'Unable to download QR image.',
    ready: 'QR code ready to scan.',
    close: 'Hide QR code'
  } : {
    button: 'Kode QR',
    heading: 'Pindai & Mulai Belajar',
    hint: 'Pindai dengan kamera ponsel.',
    download: 'Unduh PNG',
    loading: 'Menyiapkan kode QR...',
    error: 'Kode QR gagal dibuat. Coba lagi.',
    exportError: 'Gambar QR gagal diunduh.',
    ready: 'Kode QR siap dipindai.',
    close: 'Sembunyikan kode QR'
  };
}

function mandaiQrLoad() {
  if (!mandaiQrModulePromise) {
    mandaiQrModulePromise = import('./mandai-qr.mjs')
      .catch(error => {
        mandaiQrModulePromise = null;
        throw error;
      });
  }

  return mandaiQrModulePromise;
}

function mandaiQrReset() {
  mandaiQrGeneration++;
  mandaiQrCurrent = null;

  const panel = document.getElementById('mandaiQrPanel');
  const visual = document.getElementById('mandaiQrVisual');
  const status = document.getElementById('mandaiQrStatus');
  const button = document.getElementById('shareQrBtn');
  const download = document.getElementById('mandaiQrDownload');

  if (panel) panel.hidden = true;
  if (visual) visual.replaceChildren();
  if (status) status.textContent = '';
  if (download) download.disabled = true;

  if (button) {
    button.setAttribute('aria-expanded', 'false');

    const label = button.querySelector('.mandai-qr-label');

    if (label) {
      label.textContent = mandaiQrLabels().button;
    }
  }
}

function mandaiQrStillCurrent(token, payload, locale) {
  const dialog = document.getElementById('shareDialog');
  const panel = document.getElementById('mandaiQrPanel');

  return (
    token === mandaiQrGeneration &&
    dialog?.open &&
    panel && !panel.hidden &&
    state.activeSharePayload === payload &&
    state.locale === locale
  );
}

async function mandaiQrToggle() {
  const dialog = document.getElementById('shareDialog');
  const panel = document.getElementById('mandaiQrPanel');
  const visual = document.getElementById('mandaiQrVisual');
  const status = document.getElementById('mandaiQrStatus');
  const button = document.getElementById('shareQrBtn');
  const download = document.getElementById('mandaiQrDownload');

  if (!dialog?.open || !panel) return;

  if (!panel.hidden) {
    mandaiQrReset();
    return;
  }

  const payload = state.activeSharePayload;

  if (!payload?.ok || !payload.url) return;

  const locale = state.locale;
  const labels = mandaiQrLabels();

  const token = ++mandaiQrGeneration;

  mandaiQrCurrent = null;
  visual.replaceChildren();

  panel.hidden = false;
  download.disabled = true;
  status.textContent = labels.loading;

  button.setAttribute('aria-expanded', 'true');

  button.querySelector('.mandai-qr-label')
    .textContent = labels.close;

  try {
    const module = await mandaiQrLoad();

    const data = await module.createMandaiQr(payload.url);

    if (!mandaiQrStillCurrent(token, payload, locale)) {
      return;
    }

    visual.replaceChildren(
      module.createMandaiQrSvg(data)
    );

    mandaiQrCurrent = {
      module,
      data,
      token,
      payload,
      locale
    };

    download.disabled = false;
    status.textContent = labels.ready;

  } catch (error) {
    if (!mandaiQrStillCurrent(token, payload, locale)) {
      return;
    }

    visual.replaceChildren();
    download.disabled = true;
    status.textContent = labels.error;

    console.warn('MANDAI_QR_RENDER_FAILED');
  }
}

async function mandaiQrDownload() {
  const current = mandaiQrCurrent;

  if (!current) return;

  const {
    module,
    data,
    token,
    payload,
    locale
  } = current;

  if (!mandaiQrStillCurrent(token, payload, locale)) {
    return;
  }

  const status = document.getElementById('mandaiQrStatus');
  const download = document.getElementById('mandaiQrDownload');

  download.disabled = true;

  try {
    const canvas = module.createMandaiQrCanvas(data, 1024);

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(value => {
        if (value) resolve(value);
        else reject(new Error('PNG_EXPORT_FAILED'));
      }, 'image/png');
    });

    if (!mandaiQrStillCurrent(token, payload, locale)) {
      return;
    }

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;

    const slug = new URL(data.url).pathname
      .replace(/%20/g, '-')
      .replace(/[^a-zA-Z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 90);

    link.download = `MANDAI-QR-${slug || 'home'}.png`;

    document.body.append(link);

    try {
      link.click();
    } finally {
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 30000);
    }

  } catch (error) {
    if (mandaiQrStillCurrent(token, payload, locale)) {
      status.textContent = mandaiQrLabels().exportError;
    }
  } finally {
    if (mandaiQrStillCurrent(token, payload, locale)) {
      download.disabled = false;
    }
  }
}

function mandaiQrIcon() {
  const ns = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(ns, 'svg');

  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'mandai-share-svg');

  const path = document.createElementNS(ns, 'path');

  path.setAttribute('d',
    'M3 3h7v7H3z M14 3h7v7h-7z ' +
    'M3 14h7v7H3z M14 14h3v3h-3z ' +
    'M21 14v3 M14 21h3 M21 21h.01 ' +
    'M6 6h1v1H6z M17 6h1v1h-1z ' +
    'M6 17h1v1H6z'
  );

  svg.append(path);

  return svg;
}

function mandaiQrPrepare() {
  const dialog = document.getElementById('shareDialog');
  const grid = dialog?.querySelector('.share-actions-grid');

  if (!dialog?.open || !grid) return;

  let button = document.getElementById('shareQrBtn');

  if (!button) {
    const native = document.getElementById('shareNativeBtn');

    button = document.createElement('button');

    button.id = 'shareQrBtn';
    button.type = 'button';

    if (native) {
      button.className = native.className;
    }

    button.classList.add('mandai-qr-button');
    button.setAttribute('aria-controls', 'mandaiQrPanel');
    button.setAttribute('aria-expanded', 'false');

    const label = document.createElement('span');

    label.className = 'mandai-qr-label';

    button.append(mandaiQrIcon(), label);

    button.addEventListener('click', mandaiQrToggle);

    grid.append(button);

    const panel = document.createElement('section');

    panel.id = 'mandaiQrPanel';
    panel.className = 'mandai-qr-panel';
    panel.hidden = true;

    const heading = document.createElement('h3');

    heading.id = 'mandaiQrHeading';

    panel.setAttribute('aria-labelledby', heading.id);

    const hint = document.createElement('p');

    hint.id = 'mandaiQrHint';

    const visual = document.createElement('div');

    visual.id = 'mandaiQrVisual';
    visual.className = 'mandai-qr-visual';

    const status = document.createElement('p');

    status.id = 'mandaiQrStatus';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');

    const download = document.createElement('button');

    download.id = 'mandaiQrDownload';
    download.type = 'button';
    download.disabled = true;

    download.addEventListener('click', mandaiQrDownload);

    panel.append(heading, hint, visual, status, download);

    grid.after(panel);

    dialog.addEventListener('close', mandaiQrReset);
  }

  mandaiQrReset();

  const labels = mandaiQrLabels();

  button.querySelector('.mandai-qr-label')
    .textContent = labels.button;

  document.getElementById('mandaiQrHeading')
    .textContent = labels.heading;

  document.getElementById('mandaiQrHint')
    .textContent = labels.hint;

  document.getElementById('mandaiQrDownload')
    .textContent = labels.download;
}

// MANDAI_GRAND_SHARE_V3_END

function openShareModal({ title, routePath }) {
  mandaiQrReset();

  // MANDAI_PREMIUM_SHARE_V1
  document.getElementById(
    'mandaiSharePreviewTitle'
  ).textContent = String(title || 'MANDAI');

  document.getElementById(
    'mandaiShareTagline'
  ).textContent = state.locale === 'en'
    ? 'From Banua, Inspiring the World'
    : 'Dari Banua, Menginspirasi Dunia';


  const dict = t();

  const payload = buildSharePayload({ title, routePath, locale: state.locale });

  const dialog = document.getElementById('shareDialog');

  const statusEl = document.getElementById('shareStatusMsg');

  statusEl.textContent = '';

  statusEl.removeAttribute('data-error');



  if (!payload.ok) {

    statusEl.textContent = dict.shareCopyFailed;

    statusEl.setAttribute('data-error', 'true');

    return;

  }



  state.activeSharePayload = payload;

  document.getElementById('shareUrlInput').value = payload.url;

  document.getElementById('shareWhatsAppLink').href = payload.channels.whatsapp;

  document.getElementById('shareFacebookLink').href = payload.channels.facebook;

  document.getElementById('shareTelegramLink').href = payload.channels.telegram;



  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', 'open');
  mandaiGrandShareRefresh(title, routePath);
  mandaiQrPrepare();

}




// MANDAI_PREMIUM_DETAIL_START

let mandaiHdRegistryPromise = null;
let mandaiDetailGeneration = 0;

function getMandaiHdRegistry() {
  if (!mandaiHdRegistryPromise) {
    mandaiHdRegistryPromise = fetch(
      '/assets/mandai-global/products-hd/product-assets-hd.json'
    )
      .then(r => {
        if (!r.ok) throw new Error('HD unavailable');
        return r.json();
      })
      .then(data => {
        if (!data.assets ||
   typeof data.assets !== 'object' ||
   Array.isArray(data.assets) ||
   !Number.isInteger(data.assetCount) ||
   data.assetCount !== Object.keys(data.assets).length) {
          throw new Error('Invalid HD registry');
        }
        return data.assets;
      })
      .catch(() => {
        mandaiHdRegistryPromise = null;
        return null;
      });
  }
  return mandaiHdRegistryPromise;
}

function validMandaiHdPath(src) {
  return typeof src === 'string' &&
    /^\/assets\/mandai-global\/products-hd\/[A-Za-z0-9_-]+\.avif$/.test(src);
}


// MANDAI_DETAIL_R2_START

function mandaiR2GradeRanges(labels, locale) {
  const prefix = locale === 'id' ? 'Kelas ' : 'Grade ';
  const pattern = locale === 'id'
    ? /^Kelas\s+(\d+)$/i
    : /^Grade\s+(\d+)$/i;

  const numbers = [];
  const others = [];

  for (const label of new Set(labels)) {
    const match = String(label).match(pattern);

    if (match) {
      numbers.push(Number(match[1]));
    } else {
      others.push(label);
    }
  }

  numbers.sort((a, b) => a - b);

  const result = [];

  for (let i = 0; i < numbers.length; i++) {
    const first = numbers[i];
    let last = first;

    while (
      i + 1 < numbers.length &&
      numbers[i + 1] === last + 1
    ) {
      last = numbers[++i];
    }

    result.push(
      prefix + first +
      (first === last ? '' : '\u2013' + last)
    );
  }

  return [...result, ...others];
}

function mandaiR2ModeLabels(modes, dict) {
  const order = ['SOLO', 'DUEL', 'TRIO', 'SQUAD'];

  return [...new Set(modes || [])]
    .map(mode => {
      const label = dict.modes[mode] || mode;
      const normalized = String(label).toUpperCase();
      const index = order.indexOf(normalized);

      return {
        label: index >= 0 ? normalized : label,
        rank: index >= 0 ? index : 99
      };
    })
    .sort((a, b) => a.rank - b.rank)
    .map(row => row.label);
}

// MANDAI_DETAIL_R2_END


// MANDAI_DETAIL_V3_START

let mandaiPedagogyPromise = null;

function mandaiV3ValidateRegistry(data) {
  if (
    !data ||
    data.productCount !== 50 ||
    !data.products ||
    typeof data.products !== 'object' ||
    Array.isArray(data.products) ||
    Object.keys(data.products).length !== 50
  ) return null;

  let ready = 0;
  let hold = 0;
  let labels = 0;

  for (const row of Object.values(data.products)) {
    if (
      !row ||
      !Array.isArray(row.id) ||
      !Array.isArray(row.en) ||
      row.id.length < 2 ||
      row.id.length > 5 ||
      row.id.length !== row.en.length ||
      ![...row.id, ...row.en].every(
        x => typeof x === 'string' && x.trim()
      )
    ) return null;

    if (row.reviewStatus === 'CATALOG_CURATED') {
      ready++;
    } else if (
      row.reviewStatus === 'HOLD_OWNER_REVIEW'
    ) {
      hold++;
    } else {
      return null;
    }

    labels += row.id.length + row.en.length;
  }

  return ready === 47 && hold === 3 && labels === 282
    ? data.products
    : null;
}

function mandaiV3FocusLabels(registry, entityId, locale) {
  if (
    !registry ||
    !Object.prototype.hasOwnProperty.call(registry, entityId) ||
    !['id', 'en'].includes(locale)
  ) return [];

  const row = registry[entityId];

  if (
    row.reviewStatus !== 'CATALOG_CURATED' ||
    !Array.isArray(row[locale])
  ) return [];

  return [...new Set(row[locale])];
}

function mandaiV3FourPlayer(item) {
  return item?.verifiedFourPlayer === true;
}

function getMandaiPedagogyRegistry() {
  if (!mandaiPedagogyPromise) {
    mandaiPedagogyPromise = fetch(
      '/assets/mandai-global/mandai-pedagogy-v1.json'
    )
      .then(r => {
        if (!r.ok) throw new Error('Registry unavailable');
        return r.json();
      })
      .then(data => {
        const registry = mandaiV3ValidateRegistry(data);

        if (!registry) {
          throw new Error('Invalid pedagogy registry');
        }

        return registry;
      })
      .catch(() => {
        mandaiPedagogyPromise = null;
        return null;
      });
  }

  return mandaiPedagogyPromise;
}

// MANDAI_DETAIL_V3_END

// GR15: canonical detail navigation; preserve existing launch destinations.
const mandaiGameLaunchUrls = Object.freeze({"numeriq-math": "https://numeriqmath.papaninteraktif.com/", "kata-gol": "https://game-bahasa-indonesia.papaninteraktif.com/", "ketapel-sakti": "https://slingshot.papaninteraktif.com/", "wonder-math-arena": "https://wondermath.papaninteraktif.com/", "bee-english-arena": "https://bee-english.papaninteraktif.com/", "sciencelink": "https://sciencelink-game.papaninteraktif.com/", "banua-fruit-blast": "https://borneo-fruit-math.papaninteraktif.com/", "si-pemanah": "https://matharcher.papaninteraktif.com/", "rimba-pedia": "https://zoology-game.papaninteraktif.com/", "celestial-weaver": "https://susunayat.papaninteraktif.com/", "tanzib": "https://tanzib.papaninteraktif.com/", "puzzle": "https://gamepuzzle.papaninteraktif.com/", "martabak-pecahan": "https://fraction.papaninteraktif.com/", "doodle": "https://doodleai.papaninteraktif.com/", "si-taktik": "https://line.papaninteraktif.com/", "space-war": "https://spacewar.papaninteraktif.com/", "mancing-kata": "https://fishing.papaninteraktif.com/", "kancil": "https://kancil-logic-puzzle-game.papaninteraktif.com/", "nusaboard": "https://nusa.papaninteraktif.com/", "jagoan-kata": "https://literasi.papaninteraktif.com/", "geo-squad": "https://geo.papaninteraktif.com/", "ruang-io": "https://gabung.papaninteraktif.com/", "adu-tarik-dino": "https://dino-tug-of-war.papaninteraktif.com/", "tatap-hap": "https://paudgame.papaninteraktif.com/", "cocok-logi": "https://logic.papaninteraktif.com/", "mesin-koleksi": "https://lucky.papaninteraktif.com/", "pendekar-balon": "https://pop.papaninteraktif.com/", "detektif-cilik": "https://gamedetektif.papaninteraktif.com/", "mewarnai": "https://veggie.papaninteraktif.com//", "belajar-angka": "https://color.papaninteraktif.com/", "Aksi Ambulans": "https://gamelogika.papaninteraktif.com//", "Gass Damkar": "https://braingame.papaninteraktif.com//", "Jalur Huruf": "https://gamehuruf.papaninteraktif.com//", "Petualangan Satu Garis": "https://gamegaris.papaninteraktif.com/", "gabung-ceria": "https://suika.papaninteraktif.com/", "dunia-hewan": "https://animal-match-kids.papaninteraktif.com/", "basket-angka-junior": "https://math-basketball.papaninteraktif.com/", "junior-race-academy": "https://juniorrace.papaninteraktif.com/", "gebuk-guling-matematika": "https://game-17agustus.papaninteraktif.com/", "tarik-tambang": "https://tariktambang.papaninteraktif.com/", "porogapit-arena": "https://game-porogapit.papaninteraktif.com/", "math-domino-arena": "https://math-games.papaninteraktif.com/", "jejak-angka": "https://gamejejakangka.papaninteraktif.com/", "helirescue": "https://helirescue.papaninteraktif.com/", "color-link-junior": "https://colorlinkjunior.papaninteraktif.com/", "water-hero-junior": "https://waterhero.papaninteraktif.com/", "chicken-race-junior": "https://chickenrace.papaninteraktif.com/", "bawal-junior": "https://bawaljunior.papaninteraktif.com/", "traditional": "https://script.google.com/a/macros/guru.sd.belajar.id/s/AKfycbx7noID9ShAAhj5-Us7pS2SZSGQthsb88u74G78i0o9pTGJxg2RUIeXznQi8EsnYvGYFg/exec", "ai-basketball": "https://gamebasket.papaninteraktif.com/"});
const mandaiGameDetailRoutes = new Set(["/en/game/Aksi%20Ambulans", "/en/game/Gass%20Damkar", "/en/game/Jalur%20Huruf", "/en/game/Petualangan%20Satu%20Garis", "/en/game/adu-tarik-dino", "/en/game/ai-basketball", "/en/game/banua-fruit-blast", "/en/game/basket-angka-junior", "/en/game/bawal-junior", "/en/game/bee-english-arena", "/en/game/belajar-angka", "/en/game/celestial-weaver", "/en/game/chicken-race-junior", "/en/game/cocok-logi", "/en/game/color-link-junior", "/en/game/detektif-cilik", "/en/game/doodle", "/en/game/dunia-hewan", "/en/game/gabung-ceria", "/en/game/gebuk-guling-matematika", "/en/game/geo-squad", "/en/game/helirescue", "/en/game/jagoan-kata", "/en/game/jejak-angka", "/en/game/junior-race-academy", "/en/game/kancil", "/en/game/kata-gol", "/en/game/ketapel-sakti", "/en/game/mancing-kata", "/en/game/martabak-pecahan", "/en/game/math-domino-arena", "/en/game/mesin-koleksi", "/en/game/mewarnai", "/en/game/numeriq-math", "/en/game/nusaboard", "/en/game/pendekar-balon", "/en/game/porogapit-arena", "/en/game/puzzle", "/en/game/rimba-pedia", "/en/game/ruang-io", "/en/game/sciencelink", "/en/game/si-pemanah", "/en/game/si-taktik", "/en/game/space-war", "/en/game/tanzib", "/en/game/tarik-tambang", "/en/game/tatap-hap", "/en/game/traditional", "/en/game/water-hero-junior", "/en/game/wonder-math-arena", "/game/Aksi%20Ambulans", "/game/Gass%20Damkar", "/game/Jalur%20Huruf", "/game/Petualangan%20Satu%20Garis", "/game/adu-tarik-dino", "/game/ai-basketball", "/game/banua-fruit-blast", "/game/basket-angka-junior", "/game/bawal-junior", "/game/bee-english-arena", "/game/belajar-angka", "/game/celestial-weaver", "/game/chicken-race-junior", "/game/cocok-logi", "/game/color-link-junior", "/game/detektif-cilik", "/game/doodle", "/game/dunia-hewan", "/game/gabung-ceria", "/game/gebuk-guling-matematika", "/game/geo-squad", "/game/helirescue", "/game/jagoan-kata", "/game/jejak-angka", "/game/junior-race-academy", "/game/kancil", "/game/kata-gol", "/game/ketapel-sakti", "/game/mancing-kata", "/game/martabak-pecahan", "/game/math-domino-arena", "/game/mesin-koleksi", "/game/mewarnai", "/game/numeriq-math", "/game/nusaboard", "/game/pendekar-balon", "/game/porogapit-arena", "/game/puzzle", "/game/rimba-pedia", "/game/ruang-io", "/game/sciencelink", "/game/si-pemanah", "/game/si-taktik", "/game/space-war", "/game/tanzib", "/game/tarik-tambang", "/game/tatap-hap", "/game/traditional", "/game/water-hero-junior", "/game/wonder-math-arena"]);
function mandaiGameDetailRoute(item) {
  if(item?.primaryCategory==='interactive_learning_media') {
    return null;
  }

  const publicLearningIds=["dream-job-city","my-amazing-self","my-happy-family"];
  if(publicLearningIds.includes(item?.entityId)){
    const route=(state.locale==='en'?
        '/en/learning/':'/learning/')+item.entityId;
    if(item.localized?.[state.locale]?.routePath===route)
      return route;
  }
  const creatorRoute=creatorRouteFor(item.entityId,state.locale);
  if (creatorRoute && creatorRoute===item.localized?.[state.locale]?.routePath) return creatorRoute;
  const prefix = state.locale === 'en' ? '/en/game/' : '/game/';
  const route = prefix + encodeURIComponent(item.entityId);
  const localized = item.localized?.[state.locale]?.routePath;
  return mandaiGameDetailRoutes.has(route) ? route : mandaiGameDetailRoutes.has(localized) ? localized : null;
}


let mandaiContentDetailRequest;

function mandaiLoadLegacyContentDetails() {
  if (!mandaiContentDetailRequest) {
    mandaiContentDetailRequest =
      fetch('/data/content-details-v2.json')
        .then(r => {
          if (!r.ok) throw new Error('Detail unavailable');
          return r.json();
        })
        .then(data => data.items || {})
        .catch(() => {
          mandaiContentDetailRequest = undefined;
          return {};
        });
  }
  return mandaiContentDetailRequest;
}

function mandaiAppendContentDetail(
  dl, detail, locale, addRow
,entityId) {
  const id = locale === 'id';
  const data = detail.locales?.[locale];
  if (!data) return;

  const grouped = Array.isArray(detail.academicTargets);
  if (!grouped && detail.phase === 'FONDASI') {
    addRow(
      id ? 'Fase kurikulum' : 'Curriculum phase',
      [id ? 'Fase Fondasi' : 'Foundation Phase'],
      true
    );
  }

  

  
  // MP20_R10A11A_ACADEMIC_START

  
  const meta=detail.displayAcademic || {};

  // MANDAI_LAB_ACADEMIC_07C
  const isVirtualLab =
    detail.categoryId === "virtual_laboratories";

  const hasAcademicRow = labels =>
    [...dl.children].some(row =>
      labels.includes(
        row.querySelector("dt")?.textContent?.trim()
      )
    );

  const phaseLabel = value => {
    const phases = Array.isArray(value)
      ? [...new Set(value)]
      : [value];

    return (id ? "Fase " : "Phase ") +
      phases.join(id ? " dan " : " and ");
  };


  if(!grouped && detail.phase && detail.phase!=="FONDASI"){
    addRow(
      id ? "Fase kurikulum" : "Curriculum phase",
      [isVirtualLab
        ? phaseLabel(detail.phase)
        : (id ? "Fase "+detail.phase
              : "Phase "+detail.phase)],
      true
    );
  }

  if(!grouped && meta.profile!=="foundation"){

    if(meta.classroom &&
       /^\d+$/.test(meta.classroom) &&
       (!isVirtualLab ||
        !hasAcademicRow(["Kelas","Grade","Grades"]))){
      addRow(
        id ? "Kelas" : "Grade",
        [meta.classroom],true
      );
    }

    const subject=data.subject || meta.subject;

    if(subject &&
       (!isVirtualLab ||
        !hasAcademicRow([
          "Mata pelajaran","Subject","Subjects"
        ]))){
      addRow(
        id ? "Mata pelajaran" : "Subject",
        [subject]
      );
    }
  }

  if(data.curriculumRelevance?.length){
    addRow(
      id ? "Relevansi elemen CP"
         : "Curriculum relevance",
      data.curriculumRelevance
    );
  }

  if(data.approach){
    addRow(
      id ? "Pendekatan pembelajaran"
         : "Learning approach",
      [data.approach]
    );
  }

  // MP20_R10A11A_ACADEMIC_END


  const academicLang = id ? 'id' : 'en';
  const academicRecord = mandaiAcademicForEntity(entityId);

  if (academicRecord) {

    for (const [label,values] of
      mandaiAcademicRows(academicRecord,academicLang)
    ) {
      addRow(label,values);
    }

  }


  if (data.theme) {
    addRow(
      id ? 'Tema pembelajaran' : 'Learning theme',
      [data.theme]
    );
  }

  const sections = [
    ['objectives','Tujuan pembelajaran','Learning objectives'],
    ['subthemes','Subtema pembelajaran','Learning subthemes'],
    ['teacherGuide','Panduan guru','Teacher guide'],
    ['reflection','Refleksi','Reflection']
  ];

  for (const [key,labelId,labelEn] of sections) {
    const values = data[key];

    if (!Array.isArray(values) || !values.length) continue;

    const wrap = el('div','mandai-detail-info');
    const dt = el('dt','dialog-dt',id ? labelId : labelEn);
    const dd = el('dd','dialog-dd');
    const ul = document.createElement(
      key === 'teacherGuide' ? 'ol' : 'ul'
    );

    ul.style.paddingInlineStart = '1.3em';
    ul.style.margin = '6px 0';

    for (const value of values) {
      if (typeof value !== 'string') continue;
      const li = el('li','',value);
      li.style.marginBottom = '4px';
      ul.appendChild(li);
    }

    dd.appendChild(ul);
    wrap.append(dt,dd);
    dl.appendChild(wrap);
  }

  // MP20_R10A11A_ATTRIBUTION_START

  if(detail.creator?.originalCreator){
    addRow(
      id ? "Kreator karya" : "Original creator",
      [detail.creator.originalCreator]
    );
  }

  if(
    detail.creator?.name &&
    detail.creator.name!==detail.creator.originalCreator
  ){
    addRow(
      id ? "Kontributor" : "Contributor",
      [detail.creator.name]
    );
  }

  // MP20_R10A11A_ATTRIBUTION_END

}



// MP20_UNIVERSAL_DETAIL_START

let mandaiUniversalDetailData = null;

function mandaiUniversalOwn(records,id){

  return records &&
    typeof id === "string" &&
    Object.prototype.hasOwnProperty.call(records,id)
      ? records[id] : null;
}

function mandaiValidateDetailFeed(data){

  if(
    data?.schemaVersion !== "2.0.0" ||
    !data.runtime ||
    !data.details ||
    typeof data.runtime !== "object" ||
    typeof data.details !== "object" ||
    Array.isArray(data.runtime) ||
    Array.isArray(data.details)
  ){
    throw new Error("Invalid universal detail feed");
  }

  for(const [id,detail] of Object.entries(data.details)){

    if(
      detail.entityId !== id ||
      detail.academic?.entityId !== id ||
      !detail.locales?.id ||
      !detail.locales?.en
    ){
      throw new Error("Invalid detail identity");
    }

    for(const lang of ["id","en"]){

      const locale = detail.locales[lang];

      for(const field of [
        "objectives","subthemes",
        "teacherGuide","reflection"
      ]){

        if(
          !Array.isArray(locale[field]) ||
          !locale[field].every(
            x=>typeof x==="string" && x.trim()
          )
        ){
          throw new Error("Invalid pedagogy");
        }
      }
    }
  }

  return data;
}

async function mandaiLoadUniversalDetail(){

  try{

    const response = await fetch(
      "/data/universal-detail-v2.json",
      {signal:AbortSignal.timeout(5000)}
    );

    if(!response.ok){
      throw new Error("Detail feed unavailable");
    }

    mandaiUniversalDetailData =
      mandaiValidateDetailFeed(
        await response.json()
      );

  }catch(error){

    console.warn(
      "Universal detail unavailable; legacy retained",
      error
    );
  }
}

async function mandaiLoadContentDetails(){

  const legacy = await mandaiLoadLegacyContentDetails();

  return Object.assign(
    Object.create(null),
    legacy || {},
    mandaiUniversalDetailData?.details || {}
  );
}

function mandaiAcademicForEntity(entityId){

  const detail = mandaiUniversalOwn(
    mandaiUniversalDetailData?.details,
    entityId
  );

  const academic = detail?.academic;

  if(academic?.entityId === entityId){

    const locales = {};

    for(const lang of ["id","en"]){

      const elements = [];

      for(const connection of academic.connections || []){

        const element =
          mandaiAcademicFilterConfig.elements.find(
            x=>x.id===connection.elementId
          );

        const label = element?.labels?.[lang];

        const rationale =
          connection.rationale?.[lang];

        if(
          typeof label === "string" &&
          typeof rationale === "string"
        ){
          elements.push({label,rationale});
        }
      }

      if(!elements.length) break;

      locales[lang] = {
        elements,
        approach:lang==="id"
          ? "Pembelajaran Tematik Terpadu"
          : "Integrated Thematic Learning"
      };
    }

    if(locales.id && locales.en){
      return {locales};
    }
  }

  // Entity-based compatibility fallback.
  // Never match academic records by theme text.

  return mandaiUniversalOwn(
    mandaiAcademicMapping,entityId
  );
}

function mandaiResolveRuntime(item,hostname){
  const ownerAliases={"my-wonderful-school":"04d9597f-dfad-4aca-8746-3951ed0a5cd4","hijaiyah-builder-belajar-28-huruf-hijaiyah-interaktif":"21d93873-8f57-45f7-a8e0-0940cd08b6e6"};
  if(Object.hasOwn(ownerAliases,item?.entityId)){
    const row=creatorEntryFor(item.entityId);
    if(row?.status==="published" &&
       row.contentId===ownerAliases[item.entityId]){
      return mandaiResolveRuntime(
        {...item,entityId:row.contentId},hostname
      );
    }
    return null;
  }


  const record = mandaiUniversalOwn(
    mandaiUniversalDetailData?.runtime,
    item?.entityId
  );

  if(!record){
    return mandaiResolveLegacyRuntime(item,hostname);
  }


  // MP20_OWNER_STATIC_RELEASE_START (4 explicitly owner-approved existing products only)
  if(record.scope==="owner-static-release"){
    const approved={"04d9597f-dfad-4aca-8746-3951ed0a5cd4":{"url":"https://mywonderfulschool.papaninteraktif.com/","source":"creator-studio-revision"},"21d93873-8f57-45f7-a8e0-0940cd08b6e6":{"url":"https://hijaiyah.papaninteraktif.com/","source":"creator-studio-revision"},"mandai-lab-listrik-12":{"url":"https://listrik.papaninteraktif.com/","source":"owner-supplied-product"},"mandai-lab-pecahan-11":{"url":"https://pecahan.papaninteraktif.com/","source":"owner-supplied-product"},"dream-job-city":{"url":"https://dreamjobcity.papaninteraktif.com/","source":"verified-learning-preview"},"my-amazing-self":{"url":"https://myamazingself.papaninteraktif.com/","source":"verified-learning-preview"},"my-happy-family":{"url":"https://myhappyfamily.papaninteraktif.com/play","source":"verified-learning-preview"},"76d890fd-7bc9-46ac-86d0-fa3d2665afb2":{"url":"https://banua.papaninteraktif.com/","source":"creator-studio-revision"},"fc2bc1c9-eec7-4a76-a0ab-350abd74d7d1":{"url":"https://wujudzat.papaninteraktif.com/","source":"creator-studio-revision"},"bca72a4f-5ee9-4fc4-bd5b-a7f8e6fe1d0c":{"url":"https://ekosistem.papaninteraktif.com/","source":"creator-studio-revision"},"55f80d1a-475b-4f23-a484-3c6f02b7ec0f":{"url":"https://animal.papaninteraktif.com/","source":"creator-studio-revision"},"834e22fd-a6be-4a6d-a271-c01e8f97d828":{"url":"https://healthy.papaninteraktif.com/","source":"creator-studio-revision"},"e63ed2f9-474b-4316-acfc-f73029ba586c":{"url":"https://transport.papaninteraktif.com/","source":"creator-studio-revision"},"f0a9b4c7-88d5-434e-a884-83678b53fef6":{"url":"https://space.papaninteraktif.com/","source":"creator-studio-revision"},"77be9aae-0b9b-4cb7-a3ce-db98992a60b8":{"url":"https://mandai15.papaninteraktif.com/","source":"creator-studio-revision"},"7fcd49da-44ac-47d5-842d-157ddbdfcaf7":{"url":"https://garden.papaninteraktif.com/","source":"creator-studio-revision"},"7f8c636e-04c8-4b35-8a3d-6e964707dc50":{"url":"https://peredaran-darah.papaninteraktif.com/","source":"creator-studio-revision"},"45a50425-a7cb-411f-ae0e-ed30a75563cb":{"url":"https://lab-karya-3d.papaninteraktif.com/","source":"creator-studio-revision"},"a9283d93-ad34-4811-b4f4-fac6cb8b84eb":{"url":"https://petualangan-huruf.papaninteraktif.com/","source":"creator-studio-revision"},"b345b19c-33d3-4368-a84a-8abcd0ff1e8e":{"url":"https://kampung-pantun.papaninteraktif.com/","source":"creator-studio-revision"},"a90744a3-5cc8-4858-93f1-2f8e5ea6da16":{"url":"https://sistem-pencernaan.papaninteraktif.com/","source":"creator-studio-revision"},"7a058090-80f9-425f-9c83-31f9fc86124f":{"url":"https://bedug-battle.papaninteraktif.com/","source":"creator-studio-revision"},"44e99d08-f6b2-48b2-bb6d-63e904cee52c":{"url":"https://ramadan-championship.papaninteraktif.com/","source":"creator-studio-revision"},"71a18024-4007-4459-8956-fe6a5161bce5":{"url":"https://ibadah-ramadan.papaninteraktif.com/","source":"creator-studio-revision"},"f6764f45-8cd9-4ff1-aca5-f2a72ad2210e":{"url":"https://satuan.papaninteraktif.com/","source":"creator-studio-revision"},"8d6c524e-5d0f-4e1a-b154-94a85617ebcd":{"url":"https://peta.papaninteraktif.com/","source":"creator-studio-revision"},"6b41d495-2020-475c-af29-e2abdb09bc16":{"url":"https://coding-world.papaninteraktif.com/","source":"creator-studio-revision"}};
    const host=hostname || location.hostname;
    const id=item?.entityId;
    if(!["papaninteraktif.com","localhost","127.0.0.1"].includes(host) ||
       !Object.prototype.hasOwnProperty.call(approved,id)) return null;
    const expected=approved[id];
    if(record.entityId!==id || record.url!==expected.url ||
       record.source!==expected.source || record.runtimeReady!==true ||
       record.ownerStaticReleaseApproved!==true || record.previewAuthorized!==false ||
       record.deploymentAuthorized!==false) return null;
    return expected.url;
  }
  // MP20_OWNER_STATIC_RELEASE_END

  // MP20_UNIVERSAL_PRIVATE_RUNTIME_START

  if(record.scope==="universal-private-preview"){

    const host=hostname || location.hostname;

    if(!["localhost","127.0.0.1"].includes(host)){
      return null;
    }

    if(
      record.entityId!==item?.entityId ||
      record.runtimeReady!==true ||
      record.previewAuthorized!==true ||
      record.deploymentAuthorized!==false ||
      !['creator-studio-revision','owner-supplied-product'].includes(record.source)
    ){
      return null;
    }

    try{

      const url=new URL(record.url);

      if(
        url.protocol!=="https:" ||
        url.username ||
        url.password ||
        url.port ||
        url.search ||
        url.hash ||
        !url.hostname.endsWith(".papaninteraktif.com")
      ){
        return null;
      }

      return url.href;

    }catch{
      return null;
    }
  }

  // MP20_UNIVERSAL_PRIVATE_RUNTIME_END

  if(record.scope==="local-preview"){

    const previous =
      mandaiResolveLegacyRuntime(item,hostname);

    if(!previous) return null;

    const next = mandaiResolveLegacyRuntime({
      ...item,
      runtimeReady:record.runtimeReady,
      destination:record
    },hostname);

    return next===previous ? next : null;
  }

  if(record.scope==="legacy-compatibility"){

    const previous =
      mandaiResolveLegacyRuntime(item,hostname);

    if(!previous) return null;

    try{

      const url = new URL(record.url);

      if(
        url.protocol!=="https:" ||
        url.username ||
        url.password
      ) return null;

      return url.href===new URL(previous).href
        ? previous : null;

    }catch{
      return null;
    }
  }

  return null;
}

// MP20_UNIVERSAL_DETAIL_END

function mandaiResolveLegacyRuntime(item, hostname) {
  if (!item || typeof item.entityId !== 'string') {
    return null;
  }

  const localPreview = [
    'localhost',
    '127.0.0.1',
    '[::1]'
  ].includes(hostname);

  const destination = item.destination;

  if (destination) {
    if (
      item.runtimeReady !== true ||
      destination.ownerApproved !== true ||
      destination.sameOriginVerified !== true ||
      destination.scope !== 'local-preview' ||
      !localPreview
    ) return null;

    try {
      const url = new URL(destination.url);

      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        url.port ||
        !url.hostname.endsWith(
          '.papaninteraktif.com'
        )
      ) return null;

      return url.href;

    } catch {
      return null;
    }
  }

  // Preserve the existing legacy launch contract.

  return Object.prototype.hasOwnProperty.call(
    mandaiGameLaunchUrls,item.entityId
  ) ? mandaiGameLaunchUrls[item.entityId] : null;
}

function openItemDetail(item) {
  const canonical = mandaiGameDetailRoute(item);
  if (canonical && location.pathname !== canonical) { location.assign(canonical); return; }
  // MANDAI_JOURNAL_PRODUCTION_V1
  if (item.entityKind !== 'product_resource') {
    const route = item.localized?.[state.locale]?.routePath;

    if (
      typeof route === 'string' &&
      /^\/(?:jurnal-guru|en\/journal)\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/.test(route)
    ) {
      const destination = new URL(route, location.origin);

      if (destination.origin === location.origin) {
        window.open(
          destination.href,
          '_blank',
          'noopener,noreferrer'
        );
        return;
      }
    }
  }
  const generation = ++mandaiDetailGeneration;
  const dialog = document.getElementById('detailDialog');

  dialog.querySelector('.mandai-detail-hero')?.remove();
  dialog.querySelector('.mandai-detail-launch')?.remove();
  dialog.querySelector('.mandai-detail-privacy')?.remove();

  dialog.classList.remove('mandai-premium-detail');

  if (item.entityKind !== 'product_resource') {
    return openLegacyItemDetail(item);
  }

  const dict = t();
  const locale = state.locale;
  const id = locale === 'id';
  const loc = item.localized[locale];

  state.activeDetailItem = item;
  dialog.classList.add('mandai-premium-detail');

  const title = document.getElementById('detailDialogTitle');
  const desc = document.getElementById('detailDialogDesc');
  const dl = document.getElementById('detailDialogDl');
  const note = document.getElementById('detailDialogNote');
  const share = document.getElementById('detailShareBtn');

  title.textContent = loc.title;

  desc.textContent = getMandaiProductCopy(
    item, locale, loc.description
  );

  clearNode(dl);

  const hero = el('div', 'mandai-detail-hero');
  const visual = el('div', 'mandai-detail-art');
  const category = el(
    'span',
    'mandai-detail-category',
    dict.categories[item.primaryCategory]?.title || ''
  );

  hero.appendChild(visual);
  hero.appendChild(category);

  desc.before(hero);

  const lite = Object.prototype.hasOwnProperty.call(
    mandaiProductAssets, item.entityId
  ) ? mandaiProductAssets[item.entityId] : null;

  const img = el('img', 'mandai-detail-mascot');
  img.alt = '';
  img.decoding = 'async';

  const fallback = () => {
    visual.replaceChildren(
      el('span', 'mandai-detail-symbol', 'M')
    );
  };

  const contentThumbnail =
    mandaiResolveContentThumbnail(item);

  if (contentThumbnail) {
    img.addEventListener('error',fallback,{once:true});
    img.style.objectFit = 'contain';
    img.src = contentThumbnail;
    visual.appendChild(img);
    visual.dataset.assetStatus = 'content-thumbnail';
  } else if (lite && isMandaiAssetPath(lite.src)) {
    img.addEventListener('error', fallback, { once: true });
    img.src = lite.src;
    visual.appendChild(img);
  } else {
    fallback();
  }

  getMandaiHdRegistry().then(registry => {
    if (
      generation !== mandaiDetailGeneration ||
      !dialog.open ||
      state.activeDetailItem !== item
    ) return;

    const hd = registry &&
      Object.prototype.hasOwnProperty.call(registry, item.entityId)
        ? registry[item.entityId]
        : null;

    if (!hd || !validMandaiHdPath(hd.src)) return;

    const hdImg = el('img', 'mandai-detail-mascot');
    hdImg.alt = '';
    hdImg.decoding = 'async';

    hdImg.addEventListener('load', () => {
      if (
        generation === mandaiDetailGeneration &&
        dialog.open &&
        state.activeDetailItem === item
      ) {
        visual.replaceChildren(hdImg);
        visual.dataset.assetStatus = 'hd';
      }
    }, { once: true });

    hdImg.src = hd.src;
  });


const addRow = (label, values, chips = false) => {
    if (!values.length) return;

    const wrap = el('div', 'mandai-detail-info');
    const dt = el('dt', 'dialog-dt', label);
    const dd = el('dd', 'dialog-dd');

    if (chips) {
      dd.classList.add('mandai-detail-chips');

      for (const value of values) {
        dd.appendChild(
          el('span', 'mandai-detail-chip', value)
        );
      }
    } else {
      dd.textContent = values.join(', ');
    }

    wrap.appendChild(dt);
    wrap.appendChild(dd);
    dl.appendChild(wrap);
  };

  if (Array.isArray(item.academicTargets)) {
    for (const group of item.academicTargets) {
      const levels = getMandaiCompactStageLabels(group.stageIds, dict, locale);
      const grades = (group.gradeIds || []).map(g => dict.grades[g] || g);
      const subjects = (group.subjectIds || []).map(s => dict.subjects[s] || s);
      const phase = (group.phases || []).map(p => p === 'FONDASI'
        ? (id ? 'Fondasi' : 'Foundation') : p).join(', ');
      const values = [
        ...(phase ? [(id ? 'Fase: ' : 'Phase: ') + phase] : []),
        ...(grades.length ? [(id ? 'Kelas: ' : 'Grades: ') + grades.join(', ')] : []),
        ...subjects
      ];
      addRow(levels.join(' / '), values.length ? values : [id ? 'Umum' : 'General']);
    }
  } else {
  addRow(
    id ? 'Jenjang pendidikan' : 'Education levels',
    getMandaiCompactStageLabels(
      item.stageIds, dict, locale
    ),
    true
  );

  const gradeLabels = [...new Set(item.gradeIds || [])]
    .map(g => dict.grades[g])
    .filter(Boolean);

  addRow(
    id ? 'Kelas' : 'Grades',
    mandaiR2GradeRanges(gradeLabels, locale)
  );

  addRow(
    id ? 'Mata pelajaran' : 'Subjects',
    [...new Set(item.subjectIds || [])]
      .map(s => dict.subjects[s])
      .filter(Boolean)
  );

  }

  addRow(
    id ? 'Mode permainan' : 'Play modes',
    mandaiR2ModeLabels(item.verifiedModes, dict),
    true
  );

  if (mandaiV3FourPlayer(item)) {
    addRow(
      id ? 'Kapasitas pemain' : 'Player capacity',
      [id ? 'Mendukung 4 pemain' : 'Supports 4 players']
    );
  }

  mandaiLoadContentDetails().then(registry => {
    if (
      generation !== mandaiDetailGeneration ||
      !dialog.open ||
      state.activeDetailItem !== item ||
      state.locale !== locale
    ) return;

    if (!Object.prototype.hasOwnProperty.call(
      registry,item.entityId
    )) return;

    mandaiAppendContentDetail(dl,registry[item.entityId],locale,addRow,item.entityId);
  });

  getMandaiPedagogyRegistry().then(registry => {
    if (
      generation !== mandaiDetailGeneration ||
      !dialog.open ||
      state.activeDetailItem !== item ||
      state.locale !== locale
    ) return;

    const labels = mandaiV3FocusLabels(
      registry, item.entityId, locale
    );

    if (!labels.length) return;

    const wrap = el(
      'div',
      'mandai-detail-info mandai-detail-focus'
    );

    const dt = el(
      'dt',
      'dialog-dt',
      id ? 'Fokus pembelajaran' : 'Learning focus'
    );

    const dd = el(
      'dd',
      'dialog-dd mandai-detail-chips'
    );

    for (const label of labels) {
      dd.appendChild(
        el('span', 'mandai-detail-chip', label)
      );
    }

    wrap.appendChild(dt);
    wrap.appendChild(dd);

    const modeRow = [...dl.children].find(
      row => row.querySelector('dt')?.textContent ===
        (id ? 'Mode permainan' : 'Play modes')
    );

    if (modeRow) {
      modeRow.before(wrap);
    } else {
      dl.appendChild(wrap);
    }
  });


  if (
    item.supportsFreeNoLoginNoInstall &&
    !item.isExternalDestination
  ) {
    const access = el('div', 'mandai-detail-access');

    const labels = id
      ? ['Gratis', 'Tanpa login', 'Tanpa instalasi']
      : ['Free', 'No login', 'No installation'];

    for (const label of labels) {
      const row = el('div', 'mandai-detail-access-row');

      const check = el(
        'span',
        'mandai-detail-access-check',
        '\u2713'
      );

      check.setAttribute('aria-hidden', 'true');

      row.appendChild(check);
      row.appendChild(el('span', '', label));

      access.appendChild(row);
    }

    hero.appendChild(access);
  }

  if (item.entityId === 'ai-basketball') {
    const privacy = el(
      'p',
      'mandai-detail-privacy',
      id
        ? 'Mode deteksi gerak dapat meminta izin kamera. Gunakan dengan pendampingan guru atau orang tua.'
        : 'Motion tracking may request camera permission. Use with teacher or parent supervision.'
    );

    dl.after(privacy);
  }

  const launch = el(
    'button',
    'mandai-detail-launch',
    item.primaryCategory === 'interactive_learning_media'
    ? (id ? 'Mulai Belajar' : 'Start Learning')
    : item.primaryCategory === 'virtual_laboratories'
      ? (id ? 'Mulai Eksperimen' : 'Start Experiment')
      : item.primaryCategory === 'teaching_tools'
        ? (id ? 'Buka Alat' : 'Open Tool')
        : (id ? 'Main Sekarang' : 'Play Now')
  );

  launch.type = 'button';

  const destination = mandaiResolveRuntime(item, location.hostname);
  launch.disabled = !destination;
  if (destination) launch.addEventListener("click", () => window.open(destination, "_blank", "noopener,noreferrer"));
  share.before(launch);
  
  note.textContent = destination
    ? (
        item.primaryCategory ===
          'interactive_learning_media'
        ? (id
          ? 'Buka media pembelajaran di situs resminya.'
          : 'Open the learning media on its official website.')
        : (id
          ? 'Buka produk di situs resminya.'
          : 'Open the resource on its official website.')
      )
    : (id
      ? 'Akses sedang diverifikasi.'
      : 'Access is being verified.');


  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {

    dialog.setAttribute('open', 'open');
  }

  if(destination){
    document.dispatchEvent(
      new CustomEvent('mandai:detail-ad-open')
    );
  }
}

// MANDAI_PREMIUM_DETAIL_END

function openLegacyItemDetail(item) {

  const dict = t();

  const loc = item.localized[state.locale];

  state.activeDetailItem = item;

  const dialog = document.getElementById('detailDialog');



  document.getElementById('detailDialogTitle').textContent = loc.title;

  document.getElementById('detailDialogDesc').textContent = loc.description;



  const dl = document.getElementById('detailDialogDl');

  clearNode(dl);

  const addRow = (term, val, isMono = false) => {

    const wrap = el('div');

    wrap.appendChild(el('dt', 'dialog-dt', term));

    wrap.appendChild(el('dd', isMono ? 'dialog-dd dialog-dd-mono' : 'dialog-dd', val));

    dl.appendChild(wrap);

  };



  addRow(dict.detailCanonicalPath, loc.routePath, true);

  addRow(

    dict.detailHosting,

    item.hostingClassification === 'EXTERNAL_GOOGLE_APPS_SCRIPT'

      ? dict.hostingExternalScript

      : item.hostingClassification === 'FIRST_PARTY_SUBDOMAIN_INDEPENDENT'

        ? dict.hostingFirstParty

        : 'papaninteraktif.com'

  );



  if (item.entityKind === 'product_resource') {

    addRow(

      dict.detailAccess,

      item.isExternalDestination ? dict.accessExternalUnverified : dict.accessVerifiedLocal

    );

    const modeNames = item.verifiedModes.map((m) => dict.modes[m] || m);

    addRow(dict.detailModes, modeNames.length ? modeNames.join(' · ') : dict.modeNoneListed);

    const gradeNames = item.gradeIds.map((g) => dict.grades[g] || g);

    addRow(dict.detailGrades, gradeNames.length ? gradeNames.join(', ') : dict.gradeNoneListed);

    const evLabel = item.ownerApprovedCorrections.length

      ? `${item.evidenceState} (${item.ownerApprovedCorrections.join(', ')})`

      : item.evidenceState;

    addRow(dict.detailEvidence, evLabel);

  } else {

    addRow(dict.detailEvidence, item.isIndonesianOnly ? dict.journalIdOnlyLabel : item.evidenceState);

  }



  document.getElementById('detailDialogNote').textContent = dict.detailLaunchNote;

  if (typeof dialog.showModal === 'function') dialog.showModal();

  else dialog.setAttribute('open', 'open');

}




/* MANDAI_R3_COPY_START */

const MANDAI_PRODUCT_COPY_V1 = Object.freeze(
    {"Aksi Ambulans":{"id":"Buka jalur ambulans sambil melatih logika spasial, ketelitian, dan kemampuan memecahkan masalah melalui tantangan puzzle.","en":"Clear a path for the ambulance while practicing spatial reasoning, careful observation, and problem-solving through puzzles."},"Gass Damkar":{"id":"Jadilah pemadam kebakaran cilik sambil berlatih mengarahkan semprotan air, koordinasi mata dan tangan, serta mengenal keselamatan.","en":"Become a little firefighter, practice aiming and hand-eye coordination, and discover the importance of fire safety."},"Jalur Huruf":{"id":"Telusuri bentuk huruf mengikuti garis panduan untuk melatih motorik halus dan membangun keterampilan awal menulis.","en":"Trace letters along guided paths to practice fine motor control and build foundational handwriting skills."},"Petualangan Satu Garis":{"id":"Selesaikan pola dalam satu tarikan garis sambil melatih fokus, perencanaan langkah, dan kemampuan berpikir logis.","en":"Complete patterns in a single continuous stroke while practicing concentration, planning, and logical thinking."},"adu-tarik-dino":{"id":"Bermain tarik tambang bersama dinosaurus sambil mengenal perbandingan, melatih koordinasi, dan belajar bersaing secara sportif.","en":"Join a dinosaur tug-of-war to explore comparisons, practice coordination, and enjoy friendly competition with classmates."},"ai-basketball":{"id":"Rasakan pengalaman bermain basket interaktif menggunakan deteksi gerak berbasis kamera atau kontrol sentuh untuk aktivitas PJOK.","en":"Enjoy interactive basketball using camera-based motion tracking or touch controls for active physical education activities."},"banua-fruit-blast":{"id":"Latih kemampuan berhitung cepat melalui tantangan buah sambil mengenal kekayaan buah khas Kalimantan yang beragam.","en":"Practice mental arithmetic through fruit challenges while discovering the rich variety of fruits from Kalimantan."},"basket-angka-junior":{"id":"Bermain basket sambil mengenal bilangan, mengurutkan angka, serta berlatih penjumlahan dan pengurangan dasar secara interaktif.","en":"Play basketball while exploring numbers, number sequences, and basic addition and subtraction through interactive challenges."},"bawal-junior":{"id":"Tangkap ikan pembawa jawaban sambil mengenal huruf, angka, kata, warna, bentuk, dan kosakata Bahasa Inggris.","en":"Catch fish carrying answers while exploring letters, numbers, words, colors, shapes, and beginner English vocabulary."},"bee-english-arena":{"id":"Jelajahi sarang madu bersama BEELO untuk berlatih mengeja, memperkaya kosakata, dan memahami makna kata Bahasa Inggris.","en":"Explore a honeycomb world with BEELO to practice spelling, expand English vocabulary, and discover word meanings."},"belajar-angka":{"id":"Bereksperimen mencampur warna dasar untuk menemukan warna baru melalui aktivitas sains sederhana yang interaktif dan menyenangkan.","en":"Experiment with mixing primary colors to discover new colors through playful, interactive early science activities."},"celestial-weaver":{"id":"Susun potongan ayat surah pendek Juz 30 sambil mempelajari urutannya dengan bantuan audio dan terjemahan.","en":"Arrange verses from short surahs in Juz 30 and explore their sequence with audio and translations."},"chicken-race-junior":{"id":"Ikuti festival balap ayam sambil mengenal huruf, angka, dan buah melalui petualangan belajar di kampung.","en":"Join a chicken racing festival and explore letters, numbers, and fruits through playful village learning adventures."},"cocok-logi":{"id":"Cocokkan bentuk, warna, dan pola untuk melatih penalaran logis, ketelitian, serta koordinasi motorik halus anak.","en":"Match shapes, colors, and patterns to practice logical reasoning, careful observation, and fine motor coordination."},"color-link-junior":{"id":"Hubungkan pasangan warna hingga papan terisi tanpa garis bertabrakan sambil melatih strategi dan penalaran spasial.","en":"Connect matching colors to fill the board without crossing paths, practicing strategy and spatial reasoning."},"detektif-cilik":{"id":"Temukan benda tersembunyi sambil melatih konsentrasi, ketelitian pengamatan, dan mengenal kosakata benda dalam kehidupan sehari-hari.","en":"Find hidden objects while practicing concentration, careful observation, and vocabulary for familiar everyday items."},"doodle":{"id":"Tuangkan kreativitas melalui gambar dan lihat bagaimana kecerdasan buatan mencoba mengenali objek yang kamu buat.","en":"Express your creativity through drawing and discover how artificial intelligence attempts to recognize your sketches."},"dunia-hewan":{"id":"Kenali beragam hewan dan jenis makanannya melalui aktivitas mencocokkan makanan dengan satwa yang tepat secara interaktif.","en":"Discover different animals and their diets through interactive activities matching each animal with suitable food."},"gabung-ceria":{"id":"Jatuhkan dan gabungkan objek sejenis menjadi lebih besar sambil melatih strategi, logika ruang, dan perencanaan.","en":"Drop and merge matching objects into larger ones while practicing strategy, spatial reasoning, and planning."},"gebuk-guling-matematika":{"id":"Adu ketepatan berhitung dalam duel matematika dua pemain yang terinspirasi tradisi gebuk guling khas Indonesia.","en":"Challenge a friend to an arithmetic duel inspired by Indonesia\u2019s traditional pillow-fighting Independence Day game."},"geo-squad":{"id":"Jelajahi bangun datar melalui tantangan geometri yang mengajak siswa memahami bentuk, luas, dan keliling secara interaktif.","en":"Explore two-dimensional shapes through interactive geometry challenges involving shape properties, area, and perimeter."},"helirescue":{"id":"Jalankan misi helikopter pemadam kebakaran hutan sambil menjawab tantangan kuis dari berbagai mata pelajaran sekolah.","en":"Fly forest firefighting missions while answering educational quiz questions from a range of school subjects."},"jagoan-kata":{"id":"Latih keterampilan membaca, mengenal suku kata, dan menyusun kosakata Bahasa Indonesia melalui tantangan belajar berjenjang.","en":"Practice Indonesian reading, syllables, and word building through learning challenges designed for different skill levels."},"jejak-angka":{"id":"Pilih jalur angka untuk mencapai jumlah yang tepat sambil melatih strategi, ketelitian berhitung, dan pengambilan keputusan.","en":"Choose number paths to reach exact target sums while practicing mental arithmetic, strategy, and decision-making."},"junior-race-academy":{"id":"Melaju di arena balap bersama teman sambil berlatih matematika dasar, menghitung gambar, dan mengenal kata.","en":"Race with friends while practicing basic mathematics, counting pictures, and connecting images with words."},"kancil":{"id":"Rencanakan langkah perjalanan kancil melalui puzzle jalur untuk melatih berpikir komputasional dan kemampuan memecahkan masalah.","en":"Plan the mouse-deer\u2019s journey through path puzzles to practice computational thinking, sequencing, and problem-solving."},"kata-gol":{"id":"Susun kata menjadi kalimat Bahasa Indonesia yang tepat dan cetak gol melalui tantangan literasi bertema sepak bola.","en":"Arrange Indonesian words into meaningful sentences and score goals through football-themed literacy challenges."},"ketapel-sakti":{"id":"Bidik sasaran dengan ketapel virtual sambil berlatih literasi, numerasi, dan penalaran melalui berbagai tantangan soal akademik.","en":"Aim a virtual slingshot while practicing literacy, numeracy, and reasoning through a variety of academic questions."},"mancing-kata":{"id":"Pancing huruf, kata, atau jawaban yang tepat melalui tantangan belajar lintas mata pelajaran yang interaktif.","en":"Fish for the correct letters, words, or answers through interactive challenges across different school subjects."},"martabak-pecahan":{"id":"Belajar konsep pecahan, pecahan senilai, dan penjumlahan pecahan secara visual melalui permainan bertema martabak yang interaktif.","en":"Explore fractions, equivalent fractions, and fraction addition visually through an interactive game inspired by Indonesian martabak."},"math-domino-arena":{"id":"Mainkan domino matematika 3D untuk berlatih bilangan, operasi hitung, pecahan, geometri, dan berbagai tantangan matematika.","en":"Play 3D math dominoes to practice numbers, arithmetic, fractions, geometry, and a variety of mathematical challenges."},"mesin-koleksi":{"id":"Jelajahi kejutan kapsul melalui mesin gacha interaktif sambil mengenal hubungan sebab-akibat dan menikmati aktivitas kelas.","en":"Discover capsule surprises through an interactive gacha machine while exploring cause and effect in classroom activities."},"mewarnai":{"id":"Kenali berbagai jenis sayuran bergizi sambil mengekspresikan kreativitas melalui aktivitas mewarnai digital yang interaktif dan menyenangkan.","en":"Discover nutritious vegetables while expressing creativity through playful, interactive digital coloring activities."},"numeriq-math":{"id":"Jelajahi nilai tempat bilangan dari satuan hingga jutaan dan desimal melalui tantangan matematika yang interaktif.","en":"Explore place value from ones to millions and decimals through interactive mathematics challenges."},"nusaboard":{"id":"Tuangkan ide melalui papan tulis digital, catatan tempel, dan peta pikiran untuk mendukung kegiatan belajar mengajar.","en":"Organize ideas using a digital whiteboard, sticky notes, and mind maps to support classroom teaching and learning."},"pendekar-balon":{"id":"Letuskan balon huruf dan angka yang tepat untuk mengenal alfabet, bilangan, dan melatih koordinasi sentuhan.","en":"Pop the correct letter and number balloons to explore the alphabet, numbers, and touch coordination."},"porogapit-arena":{"id":"Latih pembagian bersusun serta keterampilan penjumlahan, pengurangan, dan perkalian bersusun melalui tantangan aritmetika yang interaktif.","en":"Practice long division alongside written addition, subtraction, and multiplication through interactive arithmetic challenges."},"puzzle":{"id":"Susun potongan gambar untuk melatih pengenalan pola, ketelitian, dan pemecahan masalah menggunakan gambar pilihan guru.","en":"Assemble picture puzzles to practice pattern recognition, attention to detail, and problem-solving using teacher-selected images."},"rimba-pedia":{"id":"Jelajahi dunia satwa untuk mengenal penggolongan hewan, habitat, dan keanekaragaman melalui fakta serta bacaan sains.","en":"Explore the animal kingdom, discovering animal classification, habitats, and biodiversity through science facts and reading activities."},"ruang-io":{"id":"Eksplorasi tujuh bangun ruang dalam tampilan 3D melalui aktivitas pembelajaran, simulasi, dan puzzle geometri interaktif.","en":"Explore seven three-dimensional solids through interactive geometry lessons, simulations, and puzzles in a 3D environment."},"sciencelink":{"id":"Hubungkan konsep sains yang berkaitan melalui puzzle interaktif untuk berlatih memahami hubungan dan penalaran ilmiah.","en":"Connect related scientific concepts through interactive puzzles to practice understanding relationships and developing scientific reasoning."},"si-pemanah":{"id":"Bidik jawaban matematika yang tepat melalui tantangan memanah interaktif dengan pilihan tingkat kesulitan yang beragam.","en":"Aim for correct math answers in interactive archery challenges with a range of difficulty levels."},"si-taktik":{"id":"Bermain dengan lompatan pada garis bilangan untuk memahami urutan angka, nilai bilangan, dan langkah logis.","en":"Explore jumps along a number line to understand number order, numerical values, and logical steps."},"space-war":{"id":"Jelajahi arena antariksa sambil berlatih operasi hitung, perpangkatan, dan akar melalui tantangan matematika berbagai tingkat.","en":"Explore a space arena while practicing arithmetic, powers, and roots through math challenges at different difficulty levels."},"tanzib":{"id":"Gunakan timbangan digital interaktif untuk mengenal angka dan kosakata Bahasa Arab melalui aktivitas belajar yang menyenangkan.","en":"Use an interactive digital scale to explore Arabic numbers and vocabulary through playful learning activities."},"tarik-tambang":{"id":"Rasakan serunya tarik tambang tradisional sambil menjawab kuis berbagai mata pelajaran dan membangun semangat kompetisi sportif.","en":"Experience traditional Indonesian tug-of-war while answering cross-curricular quiz questions and enjoying friendly educational competition."},"tatap-hap":{"id":"Amati dan ingat pola visual melalui tantangan yang melatih ketelitian mata, konsentrasi, serta daya ingat.","en":"Observe and remember visual patterns through challenges that practice attention to detail, concentration, and memory."},"traditional":{"id":"Hidupkan suasana perayaan kemerdekaan Indonesia melalui permainan tradisional digital untuk kebersamaan dan aktivitas penyegar kelas.","en":"Celebrate Indonesian Independence Day through digital traditional games designed for classroom togetherness and playful breaks."},"water-hero-junior":{"id":"Jelajahi dunia petualangan air melalui puzzle alur yang mengajak anak berlatih logika dan pemecahan masalah.","en":"Explore water-themed adventure worlds through flow puzzles that encourage logical thinking and problem-solving."},"wonder-math-arena":{"id":"Jelajahi destinasi wisata Nusantara sambil berlatih berbagai materi numerasi sekolah dasar melalui petualangan matematika interaktif.","en":"Explore Indonesian travel destinations while practicing a variety of elementary numeracy topics through interactive math adventures."}}
);

function getMandaiProductCopy(item, locale, fallback) {
    const eid = item.entityId;

    if (!Object.prototype.hasOwnProperty.call(MANDAI_PRODUCT_COPY_V1, eid)) {
        return fallback;
    }

    const entry = MANDAI_PRODUCT_COPY_V1[eid];

    return typeof entry?.[locale] === 'string'
        && entry[locale].trim()
        ? entry[locale]
        : fallback;
}

function getMandaiStageLabels(stageIds, dict) {
    const order = [
        'stage_paud',
        'stage_tk',
        'stage_sd',
        'stage_smp',
        'stage_sma',
        'stage_smk'
    ];

    const rank = (id) => {
        const index = order.indexOf(id);
        return index === -1 ? 999 : index;
    };

    return [...new Set(stageIds || [])]
        .sort((a, b) => rank(a) - rank(b))
        .map((id) => dict.stages[id] || id);
}

/* MANDAI_R3_COPY_END */


/* MANDAI_R303_START */

function getMandaiCompactStageLabels(stageIds, dict, locale) {
    const labels = getMandaiStageLabels(stageIds, dict);

    if (locale !== 'en') return labels;

    const compact = {
        'Early Childhood (PAUD)': 'Early Childhood',
        'Kindergarten (TK)': 'Kindergarten',
        'Elementary (SD)': 'Elementary',
        'Middle School (SMP)': 'Middle School',
        'High School (SMA)': 'High School'
    };

    return labels.map(
        label => Object.prototype.hasOwnProperty.call(compact, label)
            ? compact[label]
            : label
    );
}

/* MANDAI_R303_END */

function buildProductCardBase(item) {

  const dict = t();

  const loc = item.localized[state.locale];

  const card = el('article', 'entity-card');



  const body = el('div');

  const metaParts = [dict.categories[item.primaryCategory]?.title || item.primaryCategory];

  const stageLabels = getMandaiCompactStageLabels(item.stageIds, dict, state.locale);

  if (stageLabels.length) metaParts.push(stageLabels.join(', '));

  if (item.verifiedFourPlayer) metaParts.push(state.locale === 'id' ? '4 Pemain' : '4 Players');



  const metaLine = el('p', 'card-meta-line');

  metaParts.forEach((part, idx) => {

    if (idx > 0) {

      const sep = el('span', '', '·');

      sep.setAttribute('aria-hidden', 'true');

      metaLine.appendChild(sep);

    }

    metaLine.appendChild(el('span', '', part));

  });



  body.appendChild(metaLine);

  body.appendChild(el('h3', 'card-title', loc.title));

  body.appendChild(el('p', 'card-desc', getMandaiProductCopy(item, state.locale, loc.description)));

  card.appendChild(body);



  const footer = el('div', 'card-footer');

  const accessText = item.isExternalDestination

    ? (state.locale === 'id' ? 'Tujuan eksternal' : 'External destination')

    : item.supportsFreeNoLoginNoInstall

      ? (state.locale === 'id' ? 'Gratis · Tanpa login' : 'Free · No login')

      : dict.categories[item.primaryCategory]?.title || '';

  const accessEl = el('span', 'card-access-note', accessText);

  if (item.isExternalDestination) accessEl.setAttribute('data-external', 'true');

  footer.appendChild(accessEl);



  const btnPair = el('div', 'card-actions-pair');

  const detailBtn = el('button', 'card-detail-btn', dict.openDetails);

  detailBtn.type = 'button';

  detailBtn.setAttribute('aria-label', `${dict.openDetails}: ${loc.title}`);

  detailBtn.addEventListener('click', () => {
    const route = mandaiGameDetailRoute(item);
    if (route) location.assign(route);
    else openItemDetail(item);
  });

  btnPair.appendChild(detailBtn);

  footer.appendChild(btnPair);



  card.appendChild(footer);

  return card;

}



function getCategoryAvifMeta(catId) {

  const assets = state.assetAvailability?.assets;

  if (!assets) return null;

  for (const a of Object.values(assets)) {

    if (a.group === 'category' && a.categoryId === catId && a.bytes > 0) return a;

  }

  return null;

}



const MANDAI_CINEMA_PREVIEW = Object.freeze({
  url: 'https://cinema.papaninteraktif.com/',
  videoCount: 45,
  interactiveCount: 39,
  learningCount: 6,
  status: 'development_preview'
});

function renderCategories() {

  const dict = t();

  const grid = document.getElementById('categoryGrid');

  clearNode(grid);

  const counts = state.projection?.categoryCounts || {};



  for (const catId of PRIMARY_CATEGORY_ORDER) {

    const info = dict.categories[catId];

    const isCinema = catId === 'interactive_cinema';
    const count = counts[catId] ?? 0;

    const card = el('article', 'category-card');

    card.setAttribute('data-category', catId);

    card.setAttribute('data-accent', CATEGORY_ACCENTS[catId] || 'blue');

    card.setAttribute('data-active', String(state.selectedCategory === catId));



    const top = el('div', 'category-card-top');

    const iconSlot = el('div', 'category-icon-slot');

    const avifMeta = getCategoryAvifMeta(catId);

    if (avifMeta) {

      const img = document.createElement('img');

      const lite = mandaiLiteAsset(avifMeta.servedUrl);

      if (lite && !window.matchMedia(
        '(min-width: 1920px)'
      ).matches) {
        img.sizes =
          '(min-width: 1440px) 120px, 112px';

        img.srcset =
          lite + ' 192w, ' +
          avifMeta.servedUrl + ' 384w';
      }

      img.src = avifMeta.servedUrl;

      img.width = 56;

      img.height = 56;

      img.loading = 'lazy';

      img.decoding = 'async';

      img.alt = '';

      img.className = 'category-avif-img';

      iconSlot.appendChild(img);

    } else {

      iconSlot.appendChild(makeCategorySvg(catId));

    }

    top.appendChild(iconSlot);

    top.appendChild(el(
      'span',
      'category-count tabular-nums',
      isCinema
        ? (state.locale === 'en'
            ? `${MANDAI_CINEMA_PREVIEW.videoCount} videos`
            : `${MANDAI_CINEMA_PREVIEW.videoCount} video tersedia`)
        : formatCount(count)
    ));



    const copy = el('div');

    copy.appendChild(el('h3', 'category-title', info.title));

    copy.appendChild(el('p', 'category-desc', !isCinema && count === 0 ? dict.emptyCategoryNotice : info.desc));



    const actions = el('div', 'category-card-actions');

    const browseBtn = el('button', 'cat-primary-btn', dict.viewCategoryAction);

    browseBtn.type = 'button';

    browseBtn.setAttribute('aria-label', `${dict.viewCategoryAction}: ${info.title}`);

    browseBtn.addEventListener('click', () => {

      if (isCinema) {
        window.open(MANDAI_CINEMA_PREVIEW.url, "_blank", "noopener,noreferrer");
        return;
      }

      if (catId === 'teacher_journal') {

        document.getElementById('journalSection').scrollIntoView({ behavior: 'smooth' });

        return;

      }

      

      state.selectedCategory =
    state.selectedCategory === catId ? null : catId;

  state.selectedStage = null;
  state.selectedSubject = null;
  mandaiExplorerQuery = "";
  mandaiCatalogExpanded = false;

  const explorerSearch =
    document.getElementById("mandaiExplorerSearch");

  if (explorerSearch) explorerSearch.value = "";

      renderFilters();

      renderProducts();

      renderCategories();

      document.getElementById('exploreSection').scrollIntoView({ behavior: 'smooth' });

    });



    const shareBtn = el('button', 'cat-share-btn', dict.shareAction);

    shareBtn.type = 'button';

    shareBtn.setAttribute('aria-label', `${dict.shareAction}: ${info.title}`);

    shareBtn.addEventListener('click', () => {

      openShareModal({

        title: info.title,

        routePath: isCinema ? MANDAI_CINEMA_PREVIEW.url : ({
  interactive_learning_media: state.locale === 'en'
    ? '/en/interactive-learning-media-for-ifp'
    : '/media-interaktif-ifp',
  educational_games: state.locale === 'en'
    ? '/en/educational-games-for-interactive-flat-panels'
    : '/game-edukasi-ifp',
  teacher_journal: state.locale === 'en'
    ? '/en/journal'
    : '/jurnal-guru'
})[catId] || (state.locale === 'en' ? '/en/' : '/'),

      });

    });



    actions.appendChild(browseBtn);

    actions.appendChild(shareBtn);



    card.appendChild(top);

    card.appendChild(copy);

    card.appendChild(actions);

    grid.appendChild(card);

  }

}




let mandaiExplorerQuery = "";

function mandaiExplorerProducts() {
  return (state.projection?.products || []).filter(
    p => !state.selectedCategory ||
      p.primaryCategory === state.selectedCategory
  );
}

function mandaiExplorerNormalize(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLowerCase()
    .trim();
}

function mandaiExplorerMatches(item) {
  const query =
    mandaiExplorerNormalize(mandaiExplorerQuery);

  if (!query) return true;

  const locale =
    item.localized?.[state.locale] ||
    item.localized?.id || {};

  const haystack = mandaiExplorerNormalize([
    item.entityId,
    locale.title,
    locale.description,
    locale.subjectDisplay,
    locale.gradeDisplay
  ].join(" "));

  return query.split(/\s+/).every(
    token => haystack.includes(token)
  );
}

function mandaiEnsureExplorerSearch() {
  const host =
    document.getElementById("filterControls");

  if (!host) return;

  let input =
    document.getElementById("mandaiExplorerSearch");

  if (!input) {
    const form = el("form","search-form");
    form.id = "mandaiExplorerSearchForm";

    input = el("input","search-input");
    input.id = "mandaiExplorerSearch";
    input.type = "search";
    input.autocomplete = "off";

    form.append(input);

    form.addEventListener("submit",event => {
      event.preventDefault();
      renderProducts();
    });

    input.addEventListener("input",() => {
      mandaiExplorerQuery = input.value;
      mandaiCatalogExpanded = false;
      renderProducts();
    });

    host.before(form);
  }

  const label = state.locale === "en"
    ? "Search resources in this category..."
    : "Cari konten dalam kategori ini...";

  input.placeholder = label;
  input.setAttribute("aria-label",label);
}


/* MP20_ADAPTIVE_FILTER_START */

const mandaiAcademicFilterConfig =
  Object.freeze({
  "stages": [
    "stage_paud",
    "stage_tk"
  ],
  "elements": [
    {
      "id": "cp_foundation_values",
      "phaseId": "phase_foundation",
      "labels": {
        "id": "Nilai Agama dan Budi Pekerti",
        "en": "Religious Values and Character"
      }
    },
    {
      "id": "cp_foundation_identity",
      "phaseId": "phase_foundation",
      "labels": {
        "id": "Jati Diri",
        "en": "Identity and Self-Development"
      }
    },
    {
      "id": "cp_foundation_steam_literacy",
      "phaseId": "phase_foundation",
      "labels": {
        "id": "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni",
        "en": "Foundations of Literacy, Mathematics, Science, Technology, Engineering and Arts"
      }
    }
  ],
  "records": {
    "dream-job-city": {
      "elementIds": [
        "cp_foundation_values",
        "cp_foundation_identity",
        "cp_foundation_steam_literacy"
      ],
      "themeId": "dream-job-city",
      "theme": {
        "id": "Profesi dan Cita-cita",
        "en": "Careers and Aspirations"
      }
    },
    "my-amazing-self": {
      "elementIds": [
        "cp_foundation_values",
        "cp_foundation_identity",
        "cp_foundation_steam_literacy"
      ],
      "themeId": "my-amazing-self",
      "theme": {
        "id": "Diri Sendiri",
        "en": "Myself"
      }
    },
    "my-happy-family": {
      "elementIds": [
        "cp_foundation_values",
        "cp_foundation_identity",
        "cp_foundation_steam_literacy"
      ],
      "themeId": "my-happy-family",
      "theme": {
        "id": "Keluargaku",
        "en": "My Family"
      }
    }
  }
});

let mandaiSelectedCP = null;
let mandaiSelectedTheme = null;
let mandaiAcademicContext = null;

function mandaiIsFoundationStage(stage) {
  return mandaiAcademicFilterConfig
    .stages.includes(stage);
}


// MP20_DYNAMIC_ACADEMIC_START

function mandaiValidateAcademicFeed(data) {

  if (
    data?.schemaVersion !== "2.0.0" ||
    !Array.isArray(data.stages) ||
    !Array.isArray(data.elements) ||
    !data.records ||
    typeof data.records !== "object" ||
    Array.isArray(data.records)
  ) {
    throw new Error("Invalid academic feed");
  }

  const ids = new Set(
    data.elements.map(x=>x.id)
  );

  const records = Object.create(null);

  for(const [id,record] of
    Object.entries(data.records)){

    if(!/^[a-zA-Z0-9_-]+$/.test(id) ||
       ["__proto__","constructor","prototype"].includes(id)){
      throw new Error("Invalid academic identity");
    }

    if(
      !Array.isArray(record?.elementIds) ||
      !record.elementIds.length ||
      !record.elementIds.every(x=>ids.has(x)) ||
      typeof record.themeId !== "string" ||
      !/^theme_[a-z0-9_]+$/.test(record.themeId) ||
      typeof record.theme?.id !== "string" ||
      typeof record.theme?.en !== "string"
    ){
      throw new Error("Invalid academic record");
    }

    records[id] = record;
  }

  return {
    stages:data.stages,
    elements:data.elements,
    records
  };
}

async function mandaiLoadDynamicAcademic(){

  try{

    const response = await fetch(
      "/data/universal-academic-v2.json",
      {signal:AbortSignal.timeout(5000)}
    );

    if(!response.ok){
      throw new Error("Academic feed unavailable");
    }

    const next = mandaiValidateAcademicFeed(
      await response.json()
    );

    mandaiAcademicFilterConfig.stages = next.stages;
    mandaiAcademicFilterConfig.elements = next.elements;
    mandaiAcademicFilterConfig.records = next.records;

  }catch(error){

    console.warn(
      "Academic feed unavailable; existing configuration retained",
      error
    );
  }
}

// MP20_DYNAMIC_ACADEMIC_END

function mandaiFilterAcademicRecord(item) {
  const records = mandaiAcademicFilterConfig.records;

  return Object.prototype.hasOwnProperty.call(
    records,item?.entityId
  ) ? records[item.entityId] : null;
}

function mandaiAcademicMatches(
  item,stage,element,theme
) {
  if (!mandaiIsFoundationStage(stage)) return true;

  if (!element && !theme) return true;

  const record = mandaiFilterAcademicRecord(item);

  if (!record) return false;

  if (element &&
      !record.elementIds.includes(element)) {
    return false;
  }

  if (theme && record.themeId !== theme) {
    return false;
  }

  return true;
}

function mandaiResetAcademicFilters() {
  mandaiSelectedCP = null;
  mandaiSelectedTheme = null;
}

function mandaiAcademicFilterOptions(products,lang) {

  const records = products
    .map(mandaiFilterAcademicRecord)
    .filter(Boolean);

  const elementIds = new Set(
    records.flatMap(x=>x.elementIds)
  );

  const elements =
    mandaiAcademicFilterConfig.elements
      .filter(x=>elementIds.has(x.id))
      .map(x=>({
        id:x.id,
        label:x.labels[lang]
      }));

  const themes = [...new Map(
    records.map(x=>[
      x.themeId,
      {
        id:x.themeId,
        label:x.theme[lang]
      }
    ])
  ).values()];

  return {elements,themes};
}

function mandaiRenderAdaptiveAcademic(
  subjectWrap,mkBtn,dict
) {

  const stage = state.selectedStage;
  const category = state.selectedCategory;
  const lang = state.locale === 'en' ? 'en' : 'id';
  const en = lang === 'en';

  const context = JSON.stringify([stage,category]);

  if (mandaiAcademicContext !== context) {
    mandaiResetAcademicFilters();
    mandaiAcademicContext = context;
    state.selectedSubject = null;
  }

  const foundation = mandaiIsFoundationStage(stage);

  const label = document.getElementById(
    'subjectGroupLabel'
  );

  let themeGroup = document.getElementById(
    'mandaiAcademicThemeGroup'
  );

  if (!foundation) {

    if (themeGroup) themeGroup.remove();

    if (label) label.textContent =
      en ? 'Subject' : 'Mata Pelajaran';

    return false;
  }

  state.selectedSubject = null;

  if (label) label.textContent =
    en ? 'Foundation learning outcomes'
       : 'Elemen CP Fase Fondasi';

  const products = mandaiExplorerProducts()
    .filter(p=>p.stageIds?.includes(stage))
    .filter(p=>!category ||
      p.primaryCategory===category);

  const options = mandaiAcademicFilterOptions(
    products,lang
  );

  if (mandaiSelectedCP &&
      !options.elements.some(
        x=>x.id===mandaiSelectedCP
      )) {
    mandaiSelectedCP = null;
  }

  if (mandaiSelectedTheme &&
      !options.themes.some(
        x=>x.id===mandaiSelectedTheme
      )) {
    mandaiSelectedTheme = null;
  }

  subjectWrap.appendChild(mkBtn(
    en ? 'All elements' : 'Semua elemen CP',
    mandaiSelectedCP === null,
    ()=>{
      mandaiSelectedCP = null;
      renderFilters();
      renderProducts();
    }
  ));

  for (const item of options.elements) {

    subjectWrap.appendChild(mkBtn(
      item.label,
      mandaiSelectedCP === item.id,
      ()=>{
        mandaiSelectedCP =
          mandaiSelectedCP === item.id
            ? null : item.id;

        renderFilters();
        renderProducts();
      }
    ));
  }

  if (!themeGroup) {

    themeGroup = el('div','filter-group');
    themeGroup.id = 'mandaiAcademicThemeGroup';

    subjectWrap.parentElement.after(themeGroup);
  }

  clearNode(themeGroup);

  const themeLabel = el(
    'span',
    'filter-group-label',
    en ? 'Learning theme' : 'Tema Pembelajaran'
  );

  themeLabel.id = 'mandaiAcademicThemeLabel';

  const themeRow = el('div','segmented-row');

  themeRow.setAttribute('role','group');

  themeRow.setAttribute(
    'aria-labelledby',
    themeLabel.id
  );

  themeRow.appendChild(mkBtn(
    en ? 'All themes' : 'Semua tema',
    mandaiSelectedTheme === null,
    ()=>{
      mandaiSelectedTheme = null;
      renderFilters();
      renderProducts();
    }
  ));

  for (const item of options.themes) {

    themeRow.appendChild(mkBtn(
      item.label,
      mandaiSelectedTheme === item.id,
      ()=>{
        mandaiSelectedTheme =
          mandaiSelectedTheme === item.id
            ? null : item.id;

        renderFilters();
        renderProducts();
      }
    ));
  }

  themeGroup.appendChild(themeLabel);
  themeGroup.appendChild(themeRow);

  return true;
}

/* MP20_ADAPTIVE_FILTER_END */

function renderFilters() {
  mandaiEnsureExplorerSearch();


  const dict = t();

  const stageWrap = document.getElementById('stageButtons');

  const subjectWrap = document.getElementById('subjectButtons');

  clearNode(stageWrap);

  clearNode(subjectWrap);



  const mkBtn = (label, pressed, onClick) => {

    const b = el('button', 'filter-btn', label);

    b.type = 'button';

    b.setAttribute('aria-pressed', String(pressed));

    b.addEventListener('click', onClick);

    return b;

  };



  stageWrap.appendChild(mkBtn(dict.stageAll, state.selectedStage === null, () => {

    state.selectedStage = null;

    renderFilters();

    renderProducts();

  }));

  for (const sid of STAGE_ORDER) {

    if (!mandaiExplorerProducts().some(
    p => p.stageIds?.includes(sid)
  )) continue;

    stageWrap.appendChild(mkBtn(dict.stages[sid] || sid, state.selectedStage === sid, () => {

      state.selectedStage = state.selectedStage === sid ? null : sid;

      renderFilters();

      renderProducts();

    }));

  }



  if (mandaiRenderAdaptiveAcademic(subjectWrap,mkBtn,dict)) return;

  subjectWrap.appendChild(mkBtn(dict.subjectAll, state.selectedSubject === null, () => {

    state.selectedSubject = null;

    renderFilters();

    renderProducts();

  }));

  for (const subId of SUBJECT_ORDER) {

    if (!mandaiExplorerProducts().some(
    p => p.subjectIds?.includes(subId) && matchesAcademicTargets(p, {
      ...(state.selectedStage ? {stageIds:[state.selectedStage]} : {}), subjectIds:[subId]
    })
  )) continue;

    subjectWrap.appendChild(mkBtn(dict.subjects[subId] || subId, state.selectedSubject === subId, () => {

      state.selectedSubject = state.selectedSubject === subId ? null : subId;

      renderFilters();

      renderProducts();

    }));

  }

}



// R10-UX01B
let mandaiCatalogExpanded = false;

function renderProducts() {

  const dict = t();

  const stateBox = document.getElementById('catalogStateContainer');

  const grid = document.getElementById('productsGrid');

  let catalogToggleRow = document.getElementById('mandaiCatalogToggleRow');

  if (!catalogToggleRow) {
    catalogToggleRow = el('div', 'mandai-catalog-toggle-row');
    catalogToggleRow.id = 'mandaiCatalogToggleRow';
    grid.after(catalogToggleRow);
  }

  catalogToggleRow.hidden = true;
  clearNode(catalogToggleRow);

  const summary = document.getElementById('productSummaryText');

  const resetBtn = document.getElementById('resetFiltersBtn');



  clearNode(stateBox);

  clearNode(grid);



  if (state.loading) {

    const panel = el('div', 'state-panel');

    panel.appendChild(el('p', 'state-title', dict.loadingTitle));

    stateBox.appendChild(panel);

    summary.textContent = '';

    resetBtn.classList.add('hidden');

    return;

  }



  if (state.error || !state.projection) {

    const panel = el('div', 'state-panel');

    panel.appendChild(el('p', 'state-title', dict.errorTitle));

    panel.appendChild(el('p', 'state-desc', dict.errorDesc));

    const retry = el('button', 'text-action-btn', dict.retryAction);

    retry.type = 'button';

    retry.addEventListener('click', loadCatalog);

    panel.appendChild(retry);

    stateBox.appendChild(panel);

    summary.textContent = '';

    resetBtn.classList.add('hidden');

    return;

  }



  const allProducts = mandaiExplorerProducts();

  const filtered = allProducts.filter((p) => {
    if (!mandaiExplorerMatches(p)) return false;

    if (state.selectedCategory && p.primaryCategory !== state.selectedCategory) return false;

    if (state.selectedStage && !p.stageIds.includes(state.selectedStage)) return false;

    if (state.selectedSubject && !p.subjectIds.includes(state.selectedSubject)) return false;
    if (!matchesAcademicTargets(p, {
      ...(state.selectedStage ? {stageIds:[state.selectedStage]} : {}),
      ...(state.selectedSubject ? {subjectIds:[state.selectedSubject]} : {})
    })) return false;

    if (!mandaiAcademicMatches(
      p,state.selectedStage,
      mandaiSelectedCP,mandaiSelectedTheme
    )) return false;

    return true;

  });



  const catalogHasFilter = Boolean(
    state.selectedCategory ||
    state.selectedStage ||
    state.selectedSubject || mandaiExplorerQuery
  );

  if (catalogHasFilter) mandaiCatalogExpanded = false;

  const visibleProducts =
    catalogHasFilter || mandaiCatalogExpanded
      ? filtered
      : filtered.slice(0, 12);

  summary.textContent = dict.showingProductsTemplate

    .replace('{shown}', String(visibleProducts.length))

    .replace('{total}', String(filtered.length));



  const hasFilter = Boolean(
    state.selectedCategory ||
    state.selectedStage ||
    state.selectedSubject ||
    mandaiExplorerQuery
  );

  resetBtn.classList.toggle('hidden', !hasFilter);



  if (filtered.length === 0) {

    const panel = el('div', 'state-panel');

    panel.appendChild(el('p', 'state-title', dict.emptyProductsTitle));

    panel.appendChild(el('p', 'state-desc', dict.emptyProductsDesc));

    const btn = el('button', 'text-action-btn', dict.resetFilters);

    btn.type = 'button';

    btn.addEventListener('click', resetAllFilters);

    panel.appendChild(btn);

    stateBox.appendChild(panel);

    return;

  }



  if (!catalogHasFilter && filtered.length > 12) {
    const en = state.locale === 'en';

    const label = mandaiCatalogExpanded
      ? (en ? 'Show fewer resources' : 'Tampilkan Lebih Sedikit')
      : (en
          ? `View all ${filtered.length} resources`
          : `Lihat Semua ${filtered.length} Media`);

    const toggle = el('button', 'mandai-catalog-toggle', label);

    toggle.type = 'button';
    toggle.id = 'mandaiCatalogToggle';
    toggle.setAttribute('aria-controls', 'productsGrid');
    toggle.setAttribute('aria-expanded', String(mandaiCatalogExpanded));

    toggle.addEventListener('click', () => {
      mandaiCatalogExpanded = !mandaiCatalogExpanded;
      renderProducts();

      const next = document.getElementById('mandaiCatalogToggle');

      if (next) next.focus({ preventScroll: true });

      if (!mandaiCatalogExpanded) {
        document.getElementById('exploreSection')
          .scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    });

    catalogToggleRow.appendChild(toggle);
    catalogToggleRow.hidden = false;
  }

  for (const [i,item] of visibleProducts.entries()) {
    if(i===6){const slot=el('aside','r8-ad-preview');slot.hidden=true;slot.dataset.r8Slot='catalog';slot.textContent=state.locale==='en'?'Advertisement space · Local preview':'Ruang iklan · Pratinjau lokal';grid.appendChild(slot);}
    grid.appendChild(buildProductCard(item));
  }

}



function renderTools() {

  const grid = document.getElementById('toolsGrid');

  clearNode(grid);

  for (const tool of state.projection?.teachingTools || []) grid.appendChild(buildProductCard(tool));

}



function renderJournal() {

  const dict = t();

  const list = document.getElementById('journalList');

  const countText = document.getElementById('journalCountText');

  const toggleBtn = document.getElementById('journalToggleBtn');



  clearNode(list);

  const articles = state.projection?.articles || [];

  countText.textContent = dict.journalCountTemplate.replace('{n}', String(articles.length));



  const visible = state.journalExpanded ? articles : articles.slice(0, 6);

  for (const art of visible) {

    const loc = art.localized[state.locale];

    const row = el('li', 'journal-row');



    const body = el('div', 'journal-row-body');

    body.appendChild(el('h3', 'journal-row-title', loc.title));

    if (loc.description) body.appendChild(el('p', 'journal-row-desc', loc.description));

    const metaParts = [dict.categories.teacher_journal.title];

    if (art.isIndonesianOnly) metaParts.push(dict.journalIdOnlyLabel);

    body.appendChild(el('p', 'journal-row-meta', metaParts.join(' · ')));



    const btn = el('button', 'card-detail-btn', dict.openDetails);

    btn.type = 'button';

    btn.addEventListener('click', () => openItemDetail(art));



    row.appendChild(body);

    row.appendChild(btn);

    list.appendChild(row);

  }



  if (articles.length > 6) {

    toggleBtn.classList.remove('hidden');

    toggleBtn.textContent = state.journalExpanded ? dict.journalShowLess : dict.journalShowMore;

  } else {

    toggleBtn.classList.add('hidden');

  }

}



// MANDAI_10D02B_START
function mandaiFriendlyConflict(c, hc, dict, en) {
  if (c.code === 'CONFLICT_STAGE_AND_GRADE') {
    const stages = (hc.stageIds || []).map(id => dict.stages[id]).filter(Boolean).join(', ');
    const grades = (hc.gradeIds || []).map(id => dict.grades[id]).filter(Boolean).join(', ');
    return en
      ? (stages && grades ? `${grades} does not match the selected education level (${stages}). Please adjust the grade or education level.` : 'The selected grade and education level do not match. Please adjust your search.')
      : (stages && grades ? `${grades} tidak sesuai dengan jenjang ${stages}. Silakan sesuaikan kelas atau jenjang pendidikan.` : 'Jenjang dan kelas belum sesuai. Silakan sesuaikan pencarian Anda.');
  }
  if (c.code === 'CONFLICT_JOURNAL_AND_GAME') return en
    ? 'Teacher journal articles do not have game modes or four-player gameplay. Please choose articles or games.'
    : 'Artikel Jurnal Guru tidak memiliki mode permainan atau fitur empat pemain. Silakan pilih artikel atau game.';
  return en ? 'Some search criteria conflict. Please adjust your search.' : 'Beberapa kriteria pencarian tidak sesuai. Silakan sesuaikan pencarian Anda.';
}
// R10-ML-06A PREVIEW DISCOVERY

// GR05C-R3: scoped discovery thumbnails
const mandaiDiscoveryThumbs = Object.freeze({"/assets/mandai-global/products/banua-fruit-blast.avif": "/assets/mandai-global/products/thumb-192/banua-fruit-blast.avif", "/assets/mandai-global/products/bawal-junior.avif": "/assets/mandai-global/products/thumb-192/bawal-junior.avif", "/assets/mandai-global/products/doodle.avif": "/assets/mandai-global/products/thumb-192/doodle.avif", "/assets/mandai-global/products/gebuk-guling-matematika.avif": "/assets/mandai-global/products/thumb-192/gebuk-guling-matematika.avif", "/assets/mandai-global/products/kata-gol.avif": "/assets/mandai-global/products/thumb-192/kata-gol.avif", "/assets/mandai-global/products/puzzle.avif": "/assets/mandai-global/products/thumb-192/puzzle.avif", "/assets/mandai-global/products/water-hero-junior.avif": "/assets/mandai-global/products/thumb-192/water-hero-junior.avif", "/assets/mandai-learning/thumb-dashboard/dream-job-city.avif": "/assets/mandai-learning/thumb-192/dream-job-city.avif", "/assets/mandai-learning/thumb-dashboard/mandai-learning-mascot.avif": "/assets/mandai-learning/thumb-192/mandai-learning-mascot.avif", "/assets/mandai-learning/thumb-dashboard/my-amazing-self.avif": "/assets/mandai-learning/thumb-192/my-amazing-self.avif", "/assets/mandai-learning/thumb-dashboard/my-happy-family.avif": "/assets/mandai-learning/thumb-192/my-happy-family.avif"});

function mandaiDiscoveryThumb(url) {
  const learningThumbs = {"/assets/mandai-learning/my-amazing-self.avif":"/assets/mandai-learning/thumb-192/my-amazing-self.avif","/assets/mandai-learning/thumb-dashboard/my-amazing-self.avif":"/assets/mandai-learning/thumb-192/my-amazing-self.avif","/assets/mandai-learning/my-happy-family.avif":"/assets/mandai-learning/thumb-192/my-happy-family.avif","/assets/mandai-learning/thumb-dashboard/my-happy-family.avif":"/assets/mandai-learning/thumb-192/my-happy-family.avif","/assets/mandai-learning/dream-job-city.avif":"/assets/mandai-learning/thumb-192/dream-job-city.avif","/assets/mandai-learning/thumb-dashboard/dream-job-city.avif":"/assets/mandai-learning/thumb-192/dream-job-city.avif"};
  return learningThumbs[url] ||
    mandaiDiscoveryThumbs[url] || url;
}

function mandaiLearningResponsive(img, url) {
  const names = new Set([
    "mandai-learning-mascot.avif",
    "my-amazing-self.avif",
    "my-happy-family.avif",
    "dream-job-city.avif"
  ]);

  const name = url.split('/').pop();

  if (!names.has(name)) {
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.src = url;
    return;
  }

  img.loading = 'lazy';
  img.decoding = 'async';

  img.removeAttribute('srcset');
  img.removeAttribute('sizes');


  const dashboard =
    '/assets/mandai-learning/thumb-dashboard/' + name;

  if (name === 'mandai-learning-mascot.avif') {
    img.sizes = '(max-width: 767px) 88px, 240px';
    img.srcset =
      '/assets/mandai-learning/thumb-192/' + name
      + ' 192w, ' + dashboard + ' 640w';
  }

  img.src = dashboard;
}
// GR05C-R3 END

const mlPreviewCatalog = [{"entityId":"dream-job-city","sequence":1,"name":"Dream Job City","theme":{"id":"Profesi dan Cita-cita","en":"Careers and Aspirations"},"description":{"id":"Multimedia pembelajaran tematik PAUD dan TK untuk mengenalkan berbagai profesi, alat kerja, tanggung jawab, dan cita-cita melalui eksplorasi bersama guru dan aktivitas bermain.","en":"Theme-based preschool and kindergarten learning multimedia designed to introduce careers, work tools, responsibilities and aspirations through teacher-guided exploration and play."},"keywords":{"id":["media pembelajaran PAUD tema profesi","media ajar TK tema pekerjaan","pengenalan profesi anak usia dini","pembelajaran tema cita cita PAUD","aktivitas mengenal pekerjaan TK","pengenalan alat kerja anak PAUD","multimedia interaktif tema profesi"],"en":["preschool community helpers activities","kindergarten careers learning","occupations theme preschool","interactive community helpers learning","career exploration for young children","preschool jobs and work tools"]},"runtimeUrl":"https://dreamjobcity.papaninteraktif.com/","runtimeReleaseVerified":false,"brand":"MANDAI LEARNING","entityKind":"interactive_learning_media","stageIds":["stage_paud","stage_tk"],"curriculumPhase":"FONDASI","curriculumMappingStatus":"REVIEW_REQUIRED","locales":{"id":{"canonical":"https://papaninteraktif.com/learning/dream-job-city","route":"/learning/dream-job-city"},"en":{"canonical":"https://papaninteraktif.com/en/learning/dream-job-city","route":"/en/learning/dream-job-city"}},"thumbnail":"/assets/mandai-learning/thumb-dashboard/dream-job-city.avif","publication":{"status":"HOLD","indexable":false,"sitemapEligible":false},"pedagogy":{"id":{"objectives":["Mengenali berbagai profesi di lingkungan sekitar.","Menghubungkan profesi dengan alat dan tempat kerja.","Menghargai peran setiap pekerjaan.","Mengungkapkan cita-cita dengan bahasa sederhana."],"subthemes":["Macam-macam profesi","Alat dan tempat kerja","Tanggung jawab","Cita-citaku"],"teacherGuide":["Awali dengan percakapan tentang pekerjaan yang dikenal anak.","Ajak anak mengamati gambar dan mendiskusikan fungsi alat kerja.","Dampingi aktivitas interaktif dan berikan kesempatan bergiliran.","Akhiri dengan kegiatan bercerita tentang cita-cita."],"reflection":["Pekerjaan apa yang kamu kenal?","Bagaimana pekerjaan itu membantu orang lain?","Apa cita-citamu?"]},"en":{"objectives":["Recognize familiar occupations.","Connect occupations with tools and workplaces.","Appreciate the contribution of different jobs.","Express aspirations using simple language."],"subthemes":["Different occupations","Work tools and workplaces","Responsibilities","My aspirations"],"teacherGuide":["Begin by discussing familiar occupations.","Explore pictures and discuss the purpose of work tools.","Guide interactive activities and encourage turn-taking.","Finish with a conversation about future aspirations."],"reflection":["Which jobs do you know?","How does this job help others?","What would you like to become?"]}},"pedagogyEvidence":"EDITORIAL_TEACHING_GUIDE","aliases":["profesi","cita cita","pekerjaan","careers","community helpers"],"shared":["multimedia pembelajaran interaktif PAUD","media pembelajaran interaktif TK","media ajar PAUD","media pembelajaran tematik PAUD","multimedia pembelajaran Fase Fondasi","media pembelajaran Kurikulum Merdeka PAUD","aktivitas belajar interaktif anak usia dini","media pembelajaran papan interaktif digital","media pembelajaran IFP PAUD","media pembelajaran PAUD untuk laptop","media pembelajaran PAUD untuk HP","pembelajaran melalui bermain","media ajar digital guru PAUD","interactive preschool learning multimedia","interactive kindergarten learning resources","early childhood educational activities","theme based preschool learning","play based learning activities","interactive preschool teaching resources","interactive flat panel preschool activities","digital whiteboard kindergarten activities","preschool learning on tablets","early childhood digital learning resources","interactive classroom activities for preschool","teacher guided preschool learning","mandai learning","media pembelajaran interaktif","multimedia pembelajaran","interactive learning media","paud tk preschool kindergarten"]},{"entityId":"my-amazing-self","sequence":2,"name":"My Amazing Self","theme":{"id":"Diri Sendiri","en":"All About Me"},"description":{"id":"Multimedia pembelajaran tematik PAUD dan TK untuk membantu anak mengenal dirinya, anggota tubuh, emosi, kebiasaan sehat, dan pentingnya menghargai diri sendiri.","en":"Theme-based preschool and kindergarten learning multimedia designed to support self-awareness, body recognition, emotional awareness, healthy habits and positive self-identity."},"keywords":{"id":["media pembelajaran PAUD tema diri sendiri","media ajar TK tema diriku","mengenal anggota tubuh anak PAUD","pengenalan emosi anak usia dini","pembelajaran kebiasaan sehat PAUD","aktivitas mengenal diri sendiri TK","multimedia interaktif tema diriku"],"en":["all about me preschool activities","all about me kindergarten theme","body parts learning for preschool","emotional awareness preschool activities","healthy habits kindergarten learning","self awareness early childhood activities"]},"runtimeUrl":null,"runtimeReleaseVerified":false,"brand":"MANDAI LEARNING","entityKind":"interactive_learning_media","stageIds":["stage_paud","stage_tk"],"curriculumPhase":"FONDASI","curriculumMappingStatus":"REVIEW_REQUIRED","locales":{"id":{"canonical":"https://papaninteraktif.com/learning/my-amazing-self","route":"/learning/my-amazing-self"},"en":{"canonical":"https://papaninteraktif.com/en/learning/my-amazing-self","route":"/en/learning/my-amazing-self"}},"thumbnail":"/assets/mandai-learning/thumb-dashboard/my-amazing-self.avif","publication":{"status":"HOLD","indexable":false,"sitemapEligible":false},"pedagogy":{"id":{"objectives":["Mengenali identitas dan keunikan diri.","Mengenali anggota tubuh dan fungsi sederhananya.","Mengungkapkan perasaan dengan cara yang sesuai.","Mengenali kebiasaan menjaga kebersihan dan kesehatan."],"subthemes":["Identitas diriku","Anggota tubuh","Perasaan dan emosi","Kebiasaan sehat"],"teacherGuide":["Ajak anak memperkenalkan diri dengan nyaman.","Gunakan gambar untuk mengenalkan anggota tubuh.","Diskusikan berbagai perasaan tanpa menghakimi.","Hubungkan aktivitas dengan kebiasaan sehat sehari-hari."],"reflection":["Apa yang kamu sukai dari dirimu?","Bagaimana perasaanmu hari ini?","Bagaimana cara menjaga tubuh tetap sehat?"]},"en":{"objectives":["Recognize personal identity and uniqueness.","Identify body parts and their basic functions.","Express feelings in appropriate ways.","Recognize everyday hygiene and healthy habits."],"subthemes":["My identity","My body","Feelings and emotions","Healthy habits"],"teacherGuide":["Invite children to introduce themselves comfortably.","Use pictures to introduce body parts.","Discuss different feelings without judgment.","Connect activities with everyday healthy habits."],"reflection":["What do you like about yourself?","How do you feel today?","How can you keep your body healthy?"]}},"pedagogyEvidence":"EDITORIAL_TEACHING_GUIDE","aliases":["diriku","diri sendiri","anggota tubuh","all about me","body parts"],"shared":["multimedia pembelajaran interaktif PAUD","media pembelajaran interaktif TK","media ajar PAUD","media pembelajaran tematik PAUD","multimedia pembelajaran Fase Fondasi","media pembelajaran Kurikulum Merdeka PAUD","aktivitas belajar interaktif anak usia dini","media pembelajaran papan interaktif digital","media pembelajaran IFP PAUD","media pembelajaran PAUD untuk laptop","media pembelajaran PAUD untuk HP","pembelajaran melalui bermain","media ajar digital guru PAUD","interactive preschool learning multimedia","interactive kindergarten learning resources","early childhood educational activities","theme based preschool learning","play based learning activities","interactive preschool teaching resources","interactive flat panel preschool activities","digital whiteboard kindergarten activities","preschool learning on tablets","early childhood digital learning resources","interactive classroom activities for preschool","teacher guided preschool learning","mandai learning","media pembelajaran interaktif","multimedia pembelajaran","interactive learning media","paud tk preschool kindergarten"]},{"entityId":"my-happy-family","sequence":3,"name":"My Happy Family","theme":{"id":"Keluargaku","en":"My Family"},"description":{"id":"Multimedia pembelajaran tematik PAUD dan TK untuk mengenalkan anggota keluarga, kasih sayang, tanggung jawab sederhana, kebiasaan baik, dan keamanan di rumah.","en":"Theme-based preschool and kindergarten learning multimedia designed to introduce family members, kindness, simple responsibilities, positive habits and home safety."},"keywords":{"id":["media pembelajaran PAUD tema keluarga","media ajar TK tema keluargaku","mengenal anggota keluarga PAUD","pembelajaran kasih sayang anak usia dini","aktivitas tema keluarga TK","pengenalan keamanan di rumah PAUD","multimedia interaktif tema keluarga"],"en":["my family preschool activities","family theme kindergarten learning","family members preschool learning","kindness activities for young children","home safety preschool activities","interactive family theme learning"]},"runtimeUrl":null,"runtimeReleaseVerified":false,"brand":"MANDAI LEARNING","entityKind":"interactive_learning_media","stageIds":["stage_paud","stage_tk"],"curriculumPhase":"FONDASI","curriculumMappingStatus":"REVIEW_REQUIRED","locales":{"id":{"canonical":"https://papaninteraktif.com/learning/my-happy-family","route":"/learning/my-happy-family"},"en":{"canonical":"https://papaninteraktif.com/en/learning/my-happy-family","route":"/en/learning/my-happy-family"}},"thumbnail":"/assets/mandai-learning/thumb-dashboard/my-happy-family.avif","publication":{"status":"HOLD","indexable":false,"sitemapEligible":false},"pedagogy":{"id":{"objectives":["Mengenali anggota keluarga dan orang yang merawat anak.","Mengenali tindakan kasih sayang dan saling membantu.","Memahami tanggung jawab sederhana di rumah.","Mengenali kebiasaan aman dan meminta bantuan orang dewasa tepercaya."],"subthemes":["Anggota keluarga","Kasih sayang","Tanggung jawab sederhana","Keamanan di rumah"],"teacherGuide":["Ajak anak bercerita tentang keluarga secara sukarela.","Hargai keberagaman bentuk keluarga.","Diskusikan contoh tindakan baik dan saling membantu.","Gunakan situasi sederhana untuk mengenalkan keamanan di rumah."],"reflection":["Bagaimana kamu menunjukkan kasih sayang?","Apa yang bisa kamu bantu di rumah?","Siapa orang dewasa tepercaya yang dapat membantumu?"]},"en":{"objectives":["Recognize family members and caregivers.","Identify acts of kindness and mutual support.","Understand simple responsibilities at home.","Recognize safe habits and seek help from trusted adults."],"subthemes":["Family members","Love and kindness","Simple responsibilities","Home safety"],"teacherGuide":["Invite children to share family stories voluntarily.","Respect different family structures.","Discuss examples of kindness and helping others.","Use simple situations to introduce home safety."],"reflection":["How do you show kindness?","How can you help at home?","Which trusted adult can help you?"]}},"pedagogyEvidence":"EDITORIAL_TEACHING_GUIDE","aliases":["keluarga","keluargaku","kasih sayang","my family","home safety"],"shared":["multimedia pembelajaran interaktif PAUD","media pembelajaran interaktif TK","media ajar PAUD","media pembelajaran tematik PAUD","multimedia pembelajaran Fase Fondasi","media pembelajaran Kurikulum Merdeka PAUD","aktivitas belajar interaktif anak usia dini","media pembelajaran papan interaktif digital","media pembelajaran IFP PAUD","media pembelajaran PAUD untuk laptop","media pembelajaran PAUD untuk HP","pembelajaran melalui bermain","media ajar digital guru PAUD","interactive preschool learning multimedia","interactive kindergarten learning resources","early childhood educational activities","theme based preschool learning","play based learning activities","interactive preschool teaching resources","interactive flat panel preschool activities","digital whiteboard kindergarten activities","preschool learning on tablets","early childhood digital learning resources","interactive classroom activities for preschool","teacher guided preschool learning","mandai learning","media pembelajaran interaktif","multimedia pembelajaran","interactive learning media","paud tk preschool kindergarten"]}];
const mlNormalize = s => String(s || '').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function mlPreviewMatches(q, intent) {
  const hc = intent?.hardConstraints || {};

  if (
    intent?.isFutureProductQuery ||
    intent?.conflictingConstraints?.length ||
    hc.explicitUnsupportedGrade ||
    hc.fourPlayerRequired ||
    hc.excludeJournals
  ) return [];

  if (
    hc.categoryIds?.length &&
    !hc.categoryIds.includes(
      'interactive_learning_media'
    )
  ) return [];

  // Do not claim unverified academic capabilities.

  if (
    ['gradeIds','subjectIds','topicIds','modes','devices']
      .some(k => hc[k]?.length)
  ) return [];

  const normalized = mlNormalize(q);

  const tokens = normalized.split(/\s+/)
    .filter(Boolean);

  const academicWords = new Set([
    'paud','tk','preschool','kindergarten',
    'fondasi','foundation'
  ]);

  const genericWords = new Set([
    'media','interaktif','interactive',
    'learning','pembelajaran','untuk','for',
    'anak','children','materi','tematik','thematic',
    'fase','phase','dan','and'
  ]);

  const academicQuery =
    tokens.some(t => academicWords.has(t)) ||
    Boolean(hc.stageIds?.length);

  const meaningfulTokens = tokens.filter(t =>
    !academicWords.has(t) &&
    !genericWords.has(t)
  );

  return mlPreviewCatalog.filter(p => {
    const stages = p.stageIds || [];

    if (
      hc.stageIds?.length &&
      !hc.stageIds.some(id => stages.includes(id))
    ) return false;

    if (
      tokens.some(t =>
        ['paud','preschool'].includes(t)
      ) &&
      !stages.includes('stage_paud')
    ) return false;

    if (
      tokens.some(t =>
        ['tk','kindergarten'].includes(t)
      ) &&
      !stages.includes('stage_tk')
    ) return false;

    if (
      tokens.some(t =>
        ['fondasi','foundation'].includes(t)
      ) &&
      !stages.some(id =>
        ['stage_paud','stage_tk'].includes(id)
      )
    ) return false;

    if (mlNormalize(p.name) === normalized) {
      return true;
    }

    if (!meaningfulTokens.length) {
      return academicQuery;
    }

    const words = new Set(
      mlNormalize([
        p.name,
        p.theme?.id,
        p.theme?.en,
        p.description?.id,
        p.description?.en,
        ...(p.aliases || []),
        ...(p.keywords?.id || []),
        ...(p.keywords?.en || []),
        ...(p.shared || [])
      ].join(' ')).split(/\s+/)
    );

    return meaningfulTokens.every(
      token => words.has(token)
    );
  });
}
function mlRenderPreview(grid,q,intent,category,en) {
  if (category !== 'all' && category !== 'interactive_learning_media') return 0;

  const matches = mlPreviewMatches(q,intent);
  if (!matches.length) return 0;


  const panel = el('section','mandai-search-extra');
  panel.dataset.mlPreview = 'true';

  panel.append(
    el('h3','',en
      ? 'MANDAI LEARNING - Interactive Learning Media'
      : 'MANDAI LEARNING - Media Pembelajaran Interaktif'),
    el('p','card-desc',en
      ? 'Explore teaching guides and interactive learning activities.'
      : 'Jelajahi panduan guru dan aktivitas pembelajaran interaktif.')
  );

  const cards = el('div','ml-preview-search-grid');

  for (const p of matches) {
    const lang = en ? 'en' : 'id';
    const card = el('article','entity-card ml-public-search-card');

    const title = el('a','card-title',p.name);
    title.href = p.locales[lang].route;

    const img = el('img','ml-preview-search-image');
    mandaiLearningResponsive(img, p.thumbnail);
    img.alt = p.name;
    img.width = 960;
    img.height = 540;
    img.loading = 'lazy';

    const imageLink = el('a','ml-search-image-link');
    imageLink.href = title.href;
    imageLink.append(img);

    const actions = el('div','ml-search-actions');

    const guide = el('a','ml-search-guide',
      en ? 'Teacher Guide' : 'Panduan Guru');
    guide.href = title.href;

    guide.textContent = en ? 'View Details' : 'Lihat Detail';
    actions.append(guide);

    card.append(
      imageLink,
      title,
      el('p','card-meta-line',
        p.theme[lang]+' | '+(en?'Preschool / Kindergarten':'PAUD / TK')),
      el('p','card-desc',p.description[lang]),
      actions
    );

    cards.append(card);
  }

  panel.append(cards);
  grid.before(panel);

  return matches.length;
}
// END R10-ML-06A

function runSearchPreview(rawQuery, expanded = false, category = 'all') {
  const dict = t();
  const en = state.locale === 'en';
  const section = document.getElementById('searchPreviewSection');
  const grid = document.getElementById('searchResultsGrid');
  const conflict = document.getElementById('searchConflictBanner');
  const broaderWrap = document.getElementById('searchBroaderContainer');
  const broaderGrid = document.getElementById('searchBroaderGrid');
  const clearBtn = document.getElementById('searchClearBtn');
  const q = String(rawQuery || '').trim();
  state.lastQuery = q;
  clearBtn.classList.toggle('hidden', !q);
  document.getElementById('top').classList.toggle('mandai-search-focus', Boolean(q && state.searchEngine));
  section.querySelectorAll('.mandai-search-extra').forEach(n => n.remove());
  if (!q || !state.searchEngine) {
    section.classList.add('hidden');
    clearNode(grid); clearNode(broaderGrid);
    return;
  }
  const res = state.searchEngine.search({query:q, uiLocale:state.locale, pageSize:100, page:1});
  section.classList.remove('hidden');
  clearNode(grid); clearNode(broaderGrid);
  conflict.classList.add('hidden'); broaderWrap.classList.add('hidden');
  const conflicts = res.intent?.conflictingConstraints || [];
  if (conflicts.length) {
    conflict.textContent = conflicts.map(c => mandaiFriendlyConflict(c, res.intent?.hardConstraints || {}, dict, en)).join(' ');
    conflict.classList.remove('hidden');
  }
  const heading = document.getElementById('searchPreviewHeading');
  heading.textContent = en ? 'Search results' : 'Hasil Pencarian';
  const hc = res.intent?.hardConstraints || {};
  const labels = [];
  const add = (value) => { if (value && !labels.includes(value)) labels.push(value); };
  for (const id of hc.categoryIds || []) add(dict.categories[id]?.title);
  for (const id of hc.stageIds || []) add(dict.stages[id]);
  for (const id of hc.gradeIds || []) add(dict.grades[id]);
  for (const id of hc.subjectIds || []) add(dict.subjects[id]);
  for (const id of hc.modes || []) add(dict.modes[id]);
  if (hc.fourPlayerRequired) add(en ? '4 Players' : '4 Pemain');
  for (const id of hc.devices || []) add(({ifp:en?'Interactive whiteboard':'Papan Interaktif',desktop:en?'Desktop':'Komputer',tablet:'Tablet',mobile:en?'Mobile':'Ponsel',chromebook:'Chromebook'})[id]);
  if (labels.length) {
    const panel = el('div','mandai-search-extra mandai-search-criteria');
    panel.append(el('p','mandai-search-label',en?'Recognized search criteria':'Kriteria pencarian terdeteksi'));
    const chips = el('div','mandai-search-chips');
    for (const label of labels) chips.append(el('span','mandai-search-chip',label));
    panel.append(chips); heading.after(panel);
  }
  // MANDAI_10D02C_START: filter the full ranked result set, not the preview.
  const ranked = (res.results || []).map(hit => state.itemById.get(hit.entityId)).filter(Boolean);
  const counts = new Map(PRIMARY_CATEGORY_ORDER.map(id => [id, 0]));
  for (const item of ranked) if (counts.has(item.primaryCategory)) counts.set(item.primaryCategory, counts.get(item.primaryCategory) + 1);
  const learningCount = mlPreviewMatches(q,res.intent).length;
counts.set('interactive_learning_media',
  (counts.get('interactive_learning_media') || 0) + learningCount);
if (category !== 'all' && !counts.get(category)) category = 'all';
  const filtered = category === 'all' ? ranked : ranked.filter(item => item.primaryCategory === category);
  const complete = ranked.length === res.totalResults;
  if (ranked.length || learningCount) {
    const filters = el('div','mandai-search-extra mandai-search-filters');
    filters.setAttribute('role','group');
    filters.setAttribute('aria-label',en?'Filter search results':'Saring hasil pencarian');
    for (const id of ['all', ...PRIMARY_CATEGORY_ORDER]) {
      const count = id === 'all' ? ranked.length + learningCount : counts.get(id);
      const label = id === 'all' ? (en?'All':'Semua') : dict.categories[id]?.title || id;
      const btn = el('button','mandai-search-filter',`${label} (${count})`);
      btn.type = 'button'; btn.dataset.searchCategory = id;
      btn.disabled = !count || !complete;
      btn.setAttribute('aria-pressed',String(id === category));
      btn.addEventListener('click',()=>{runSearchPreview(q,false,id); section.querySelector(`[data-search-category="${id}"]`)?.focus({preventScroll:true});});
      filters.append(btn);
    }
    document.getElementById('searchPreviewMeta').before(filters);
  }
  const mlCount = mlRenderPreview(grid,q,res.intent,category,en);
  const visible = expanded ? filtered : filtered.slice(0,6);
  for (const item of visible) grid.appendChild(buildProductCard(item));
  const shown = visible.length + mlCount;
  const total = filtered.length + mlCount;
  const meta = document.getElementById('searchPreviewMeta');
  meta.setAttribute('aria-live','polite');
  meta.textContent = complete ? (en ? `Showing ${shown} of ${total} results` : `Menampilkan ${shown} dari ${total} hasil pencarian`) : (en ? `Showing ${shown} of ${res.totalResults} results. Category filters unavailable.` : `Menampilkan ${shown} dari ${res.totalResults} hasil. Filter kategori belum tersedia.`);
  // MANDAI_10D02C_END
  if (!shown && !mlCount) {
    const empty = el('div','state-panel mandai-search-empty');
    empty.append(el('p','state-title',mlCount ? (en?'No additional published results':'Tidak ada hasil terbit tambahan') : dict.searchNoResults));
    empty.append(el('p','',en?'Try another keyword or change your criteria.':'Coba kata kunci lain atau ubah kriteria pencarian.'));
    // MANDAI_10D02F_START
    if (res.totalResults === 0 && !res.intent?.isFutureProductQuery && !conflicts.length) {
      const candidates = [res.didYouMean];
      for (const id of hc.subjectIds || []) candidates.push(dict.subjects[id]);
      for (const id of hc.categoryIds || []) candidates.push(dict.categories[id]?.title);
      const alternatives = el('div','mandai-recovery-actions');
      const seen = new Set([q.toLocaleLowerCase()]);
      for (const value of candidates.slice(0,8)) {
        if (typeof value !== 'string' || !value.trim() || value.length > 120) continue;
        const key = value.trim().toLocaleLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        const check = state.searchEngine.search({query:value,uiLocale:state.locale,pageSize:1,page:1});
        if (!check.totalResults || check.intent?.isFutureProductQuery || check.intent?.conflictingConstraints?.length || !check.results?.some(hit=>state.itemById.get(hit.entityId)?.localized?.[state.locale]?.routePath)) continue;
        const button = el('button','mandai-search-filter',value);
        button.type='button';
        button.addEventListener('click',()=>{document.getElementById('searchInput').value=value;document.getElementById('searchForm').requestSubmit();});
        alternatives.append(button);
        if (alternatives.children.length >= 3) break;
      }
      if (alternatives.children.length) {
        empty.append(el('p','mandai-recovery-label',en?'Try a different search (criteria may change)':'Coba pencarian lain (kriteria dapat berubah)'),alternatives);
      }
    }
    const reset = el('button','search-submit-btn',en?'Clear search':'Hapus pencarian');
    reset.type='button'; reset.addEventListener('click',()=>document.getElementById('searchClearBtn').click());
    empty.append(reset);
    // MANDAI_10D02F_END
    grid.append(empty);
  }
  if (total > 6) {
    const actions = el('div','mandai-search-extra mandai-search-actions');
    const button = el('button','search-submit-btn',expanded ? (en?'Show fewer':'Tampilkan lebih sedikit') : (en?`View all ${total} results`:`Lihat semua ${total} hasil`));
    button.type='button';
    button.addEventListener('click',()=>{runSearchPreview(q,!expanded,category); section.scrollIntoView({block:'start'}); section.querySelector('.mandai-search-actions button')?.focus({preventScroll:true});});
    actions.append(button); grid.after(actions);
  }
  if (category === 'all' && res.broaderSuggestions?.length) {
    broaderWrap.classList.remove('hidden');
    for (const sug of res.broaderSuggestions.slice(0,3)) {
      const item=state.itemById.get(sug.entityId);
      if(item) broaderGrid.appendChild(buildProductCard(item));
    }
  }
}
// MANDAI_10D02B_END

function resetAllFilters() {
  mandaiResetAcademicFilters();
    mandaiExplorerQuery = "";

    const input =
      document.getElementById("mandaiExplorerSearch");

    if (input) input.value = "";
  mandaiCatalogExpanded = false;

  state.selectedCategory = null;

  state.selectedStage = null;

  state.selectedSubject = null;

  renderCategories();

  renderFilters();

  renderProducts();

}



// MANDAI_MC09B_LATEST_LEARNING_START
let mandaiLearningHomeVersion = 0;
function mandaiSelectLatestLearning(items, products) {
  const byId = new Map(products.map(p => [p.entityId,p]));
  const safeRoute = (v,lang) => typeof v === 'string' &&
    (lang === 'en' ? /^\/en\/learning\/[a-z0-9-]+\/?$/ : /^\/learning\/[a-z0-9-]+\/?$/).test(v);
  const safeThumb = v => typeof v === 'string' &&
    /^\/assets\/[a-zA-Z0-9_./-]+$/.test(v) && !v.includes('..');
  const seen = new Set();
  const result=[];
  for (const row of items.slice().sort((a,b) =>
    (Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0) ||
    String(b.id).localeCompare(String(a.id)))) {
    if(row.categoryId !== 'interactive_learning_media' ||
       row.visibility !== 'published' ||
       !Number.isFinite(Date.parse(row.publishedAt)) ||
       !safeThumb(row.thumbnail)) continue;
    const p=byId.get(row.id);
    if(!p || p.primaryCategory !== 'interactive_learning_media' ||
       !p.stageIds?.some(s=>s==='stage_paud'||s==='stage_tk')) continue;
    if(!['id','en'].every(lang=>safeRoute(row.routes?.[lang],lang) &&
      p.localized?.[lang]?.routePath === row.routes[lang] &&
      typeof row.title?.[lang] === 'string' && row.title[lang].trim())) continue;
    if(seen.has(row.routes.id)||seen.has(row.routes.en)) continue;
    seen.add(row.routes.id); seen.add(row.routes.en);
    result.push({row,p});
    if(result.length===3) break;
  }
  return result;
}
function mandaiLearningHomeMarkup(entries,lang) {
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bilingual=(id,en)=>'<span lang="id" class="ml-id">'+esc(id)+'</span><span lang="en" class="ml-en">'+esc(en)+'</span>';
  const short=(v,n)=>{v=String(v||'').trim(); if(v.length<=n)return v; const s=v.slice(0,n);return s.slice(0,Math.max(s.lastIndexOf(' '),n-20))+'…';};
  return entries.map(({row,p})=>{
    const titles={},themes={},descs={};
    for(const l of ['id','en']){
      const parts=row.title[l].split(' — ');
      titles[l]=parts.shift();
      themes[l]=parts.join(' — ') || (l==='id'?'Media Pembelajaran Interaktif':'Interactive Learning Media');
      const raw=String(p.localized[l].description||'');
      const sentences=raw.split(/\.\s+/);
      descs[l]=short(sentences[1]||sentences[0]||themes[l],150);
    }
    const href=' href="'+esc(row.routes[lang])+'" data-ml-route-id="'+esc(row.routes.id)+'" data-ml-route-en="'+esc(row.routes.en)+'"';
    return '<article class="ml-card"><a class="ml-image-link"'+href+'><img src="'+esc(row.thumbnail)+'" width="960" height="540" alt="'+esc(titles[lang])+'" loading="lazy" decoding="async"></a><div class="ml-copy"><p class="ml-stage">'+bilingual('PAUD / TK · Fase Fondasi','Preschool / Kindergarten')+'</p><h3><a class="ml-detail-link"'+href+'>'+bilingual(titles.id,titles.en)+'</a></h3><strong>'+bilingual(themes.id,themes.en)+'</strong><p>'+bilingual(descs.id,descs.en)+'</p><a class="ml-status ml-open-button"'+href+'>'+bilingual('Jelajahi materi','Explore learning')+'</a></div></article>';
  }).join('');
}
async function mandaiRenderLearningHome(){
  const grid=document.querySelector('#mandaiLearningSection .ml-grid');
  if(!grid)return;
  const lang=state.locale==='en'?'en':'id';
  for(const link of grid.querySelectorAll('[data-ml-route-id]')){
    link.href=lang==='en'?link.dataset.mlRouteEn:link.dataset.mlRouteId;
  }
  if(!state.projection?.products)return;
  const version=++mandaiLearningHomeVersion;
  try{
    const feed=await mandaiLoadDynamicLatest();
    if(version!==mandaiLearningHomeVersion || lang!==state.locale)return;
    const rows=mandaiSelectLatestLearning(feed,state.projection.products);
    if(rows.length<3)return; // retain the complete, validated static row on incomplete network/catalog data
    const html=mandaiLearningHomeMarkup(rows,lang);
    const key=JSON.stringify([lang,rows.map(({row})=>[row.id,row.publishedAt,row.thumbnail])]);
    if(grid.dataset.mlLatestKey!==key){
      grid.innerHTML=html;
      grid.dataset.mlLatestKey=key;
    }
  }catch(error){
    console.warn('MANDAI Learning latest: static fallback retained',error);
  }
}
// MANDAI_MC09B_LATEST_LEARNING_END
function renderAll() {

  void mandaiRenderLearningHome();

  updateStaticChrome();

  renderCategories();

  renderFilters();

  renderProducts();

  renderTools();

  renderJournal();

  if (state.lastQuery) runSearchPreview(state.lastQuery);

}





// MANDAI_R2C02A02_START



let mandaiProductAssets = Object.create(null);



function isMandaiAssetPath(src) {

  if (typeof src !== 'string') return false;



  const prefix = '/assets/mandai-global/products/';



  if (!src.startsWith(prefix)) return false;



  const filename = src.slice(prefix.length);



  if (!filename.endsWith('.avif')) return false;



  const stem = filename.slice(0, -5);



  return /^[A-Za-z0-9_-]+$/.test(stem);

}



async function loadMandaiProductAssets() {

  try {

    const response = await fetch(

      '/assets/mandai-global/products/product-assets.json'

    );



    if (!response.ok) {

      throw new Error('Registry unavailable');

    }



    const payload = await response.json();



    if (payload.assetCount !== 50 || !payload.assets) {

      throw new Error('Invalid registry');

    }



    mandaiProductAssets = payload.assets;



  } catch {

    mandaiProductAssets = Object.create(null);

  }

}



// MANDAI_EDITORIAL_V1_START
function mandaiEditorialCard(card, item) {
  const id = state.locale === 'id';
  const dict = t();
  const subjects = (item.subjectIds || []).map(s => dict.subjects[s]).filter(Boolean);
  const theme = (item.subjectIds || []).includes('subject_matematika') ? 'math' :
    (item.subjectIds || []).some(s => ['subject_bahasa_indonesia','subject_bahasa_inggris'].includes(s)) ? 'language' :
    (item.subjectIds || []).some(s => ['subject_ipa','subject_ipas','subject_kka_coding_ai'].includes(s)) ? 'science' : 'general';
  card.classList.add('mandai-editorial-card');
  card.dataset.editorialTheme = theme;
  const frame = el('div','mandai-editorial-cover');
  frame.setAttribute('aria-hidden','true');
  const img = document.createElement('img');
  img.src = '/assets/mandai-global/categories/teacher-journal.avif';
  img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 240; img.height = 240;
  img.addEventListener('error', () => img.remove(), {once:true});
  frame.appendChild(img);
  frame.appendChild(el('span','mandai-editorial-symbol', {math:'\u00d7 +',language:'Aa',science:'\u269b',general:'\u2726'}[theme]));
  card.prepend(frame);
  const meta = card.querySelector('.card-meta-line');
  if (meta) meta.replaceChildren(el('span','',dict.categories.teacher_journal.title), ...(subjects.length ? [el('span','','\u00b7'),el('span','',subjects.join(' / '))] : []));
  const btn = card.querySelector('.card-detail-btn');
  const label = id ? 'Pratinjau Artikel' : 'Article Preview';
  if (btn) { btn.textContent = label; btn.setAttribute('aria-label', label + ': ' + item.localized[state.locale].title); }
  return card;
}
// MANDAI_EDITORIAL_V1_END

// MANDAI_10D02H02B_START
let mandaiAssetObserver = null;
const mandaiPendingAssets = new WeakMap();
function mandaiScheduleAsset(img, src) {
  if (typeof IntersectionObserver !== 'function') {
    img.src = src;
    return;
  }
  if (!mandaiAssetObserver) {
    mandaiAssetObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target;
        if (!target.isConnected) {
          mandaiAssetObserver.unobserve(target);
          mandaiPendingAssets.delete(target);
          continue;
        }
        if (!entry.isIntersecting) continue;
        const url = mandaiPendingAssets.get(target);
        mandaiAssetObserver.unobserve(target);
        mandaiPendingAssets.delete(target);
        if (url) target.src = url;
      }
    }, {root: null, rootMargin: '160px 0px', threshold: 0});
    new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (node.nodeType !== 1 || node.isConnected) continue;
          const images = node.matches('img.mandai-product-mascot')
            ? [node] : node.querySelectorAll('img.mandai-product-mascot');
          for (const image of images) {
            if (image.isConnected) continue;
            mandaiAssetObserver.unobserve(image);
            mandaiPendingAssets.delete(image);
          }
        }
      }
    }).observe(document.body, {childList: true, subtree: true});
  }
  mandaiPendingAssets.set(img, src);
  mandaiAssetObserver.observe(img);
}
// MANDAI_10D02H02B_END


// MP20_UNIVERSAL_ASSET_START

let mandaiUniversalAssets = Object.create(null);

function mandaiSafeThumbnailPath(src) {
  return typeof src === "string" &&
    /^\/assets\/[a-zA-Z0-9_/-]+\.(avif|webp|png|jpg|jpeg)$/i.test(src) &&
    !src.includes("..") &&
    !src.includes("//");
}

function mandaiUniversalThumbnail(item,preferHD=false) {

  const id = item?.entityId;

  if (!Object.prototype.hasOwnProperty.call(
    mandaiUniversalAssets,id
  )) return null;

  const asset = mandaiUniversalAssets[id];

  const standard = asset?.standard?.src;

  if (!mandaiSafeThumbnailPath(standard)) {
    return null;
  }

  const hd = asset?.hd;

  if (
    preferHD &&
    mandaiSafeThumbnailPath(hd?.src) &&
    hd.fallbackSrc === standard
  ) {
    return {
      src:hd.src,
      fallbackSrc:standard
    };
  }

  return {
    src:standard,
    fallbackSrc:standard
  };
}

async function mandaiLoadUniversalAssets() {

  try {

    const response = await fetch(
      "/data/universal-assets-v2.json",
      {signal:AbortSignal.timeout(5000)}
    );

    if (!response.ok) {
      throw new Error("Asset feed unavailable");
    }

    const data = await response.json();

    if (
      data.schemaVersion !== "2.0.0" ||
      !data.records ||
      typeof data.records !== "object" ||
      Array.isArray(data.records)
    ) {
      throw new Error("Invalid asset feed");
    }

    const next = Object.create(null);

    for (const [id,asset] of
      Object.entries(data.records)) {

      if (
        mandaiSafeThumbnailPath(
          asset?.standard?.src
        )
      ) {
        next[id] = asset;
      }
    }

    mandaiUniversalAssets = next;

  } catch (error) {

    console.warn(
      "Universal assets unavailable; legacy fallback retained",
      error
    );
  }
}

// MP20_UNIVERSAL_ASSET_END

function mandaiResolveContentThumbnail(item) {
  const universal = mandaiUniversalThumbnail(item);

  if (universal) return universal.src;

  const src = item?.thumbnail;

  if (
    typeof src !== 'string' ||
    !/^\/assets\/[a-zA-Z0-9_/-]+\.(avif|webp|png|jpg|jpeg)$/i.test(src) ||
    src.includes('..') ||
    src.includes('//')
  ) return null;

  return src;
}

function buildProductCard(item) {

  const card = buildProductCardBase(item);



  if (item.entityKind === 'article_resource') return mandaiEditorialCard(card, item);

  if (item.entityKind !== 'product_resource') {

    return card;

  }



  card.classList.add('mandai-premium-product');

  card.dataset.productCategory = item.primaryCategory;

  card.dataset.productId = item.entityId;



  const frame = document.createElement('div');

  frame.className = 'mandai-product-visual';

  frame.setAttribute('aria-hidden', 'true');



  const asset = Object.prototype.hasOwnProperty.call(

    mandaiProductAssets,

    item.entityId

  ) ? mandaiProductAssets[item.entityId] : null;



  const fallback = () => {

    const symbol = document.createElement('span');

    symbol.className = 'mandai-product-fallback';

    symbol.textContent = 'M';



    frame.replaceChildren(symbol);

    frame.dataset.assetStatus = 'fallback';

  };



  
  const contentThumbnail =
    mandaiResolveContentThumbnail(item);
  const creator = creatorEntryFor(item.entityId);
  if (creator?.thumbnailStatus === 'brand-placeholder' &&
      creator.thumbnail === '/assets/mandai-learning/thumb-dashboard/mandai-learning-mascot.avif') {
    const img = document.createElement('img');
    img.className='mandai-product-mascot'; img.alt='';
    img.width=640; img.height=585; img.loading='lazy'; img.decoding='async';
    img.addEventListener('error',fallback,{once:true});
    img.src=creator.thumbnail; frame.appendChild(img); frame.dataset.assetStatus='brand-placeholder';
  } else if (contentThumbnail) {
    const img = document.createElement('img');

    img.className = 'mandai-product-mascot';
    img.alt = '';
    img.width = 960;
    img.height = 540;
    img.loading = 'lazy';
    img.decoding = 'async';

    img.style.objectFit = 'contain';

    img.addEventListener('error', fallback, {
      once: true
    });

    img.src = contentThumbnail;

    frame.appendChild(img);
    frame.dataset.assetStatus = 'content-thumbnail';

  } else if (
    asset &&
    isMandaiAssetPath(asset.src)
 &&

    Number.isInteger(asset.width) &&

    Number.isInteger(asset.height) &&

    asset.width > 0 &&

    asset.height > 0

  ) {

    const img = document.createElement('img');



    img.className = 'mandai-product-mascot';

    img.alt = '';

    img.width = asset.width;

    img.height = asset.height;

    img.loading = 'lazy';

    img.decoding = 'async';



    img.addEventListener('error', fallback, {

      once: true

    });



    mandaiScheduleAsset(img, asset.src);



    frame.appendChild(img);

    frame.dataset.assetStatus = 'local-avif';



  } else {

    fallback();

  }




  const detailButton = card.querySelector('.card-detail-btn');

  if (detailButton) {
    const currentLabel = detailButton.textContent.trim();

    if (currentLabel === 'Detail') {
      detailButton.textContent = 'Lihat Detail';
    } else if (currentLabel === 'Details') {
      detailButton.textContent = 'View Details';
    }
  }


  card.prepend(frame);



  return card;

}



// MANDAI_R2C02A02_END




// MP20_DYNAMIC_PUBLICATION_START

let mandaiPublicationProjection = null;

const mandaiPublicationCategories = new Set([
  "educational_games",
  "interactive_learning_media",
  "virtual_laboratories",
  "interactive_cinema",
  "teaching_tools",
  "teacher_journal"
]);

function mandaiPublicationRouteKey(route){

  if(
    typeof route!=="string" ||
    !/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\/?$/.test(route)
  ) return null;

  return route.replace(/\/+$/,"");
}

function mandaiValidatePublicationProjection(data){

  if(
    data?.schemaVersion!=="2.0.0" ||
    data.environment!=="development" ||
    data.deploymentAuthorized!==false ||
    !Array.isArray(data.products) ||
    !Array.isArray(data.articles)
  ){
    throw new Error("Invalid publication projection");
  }

  const ids=new Set();
  const routes=new Set();

  for(const item of [
    ...data.products,...data.articles
  ]){

    if(
      typeof item.entityId!=="string" ||
      !/^[a-z0-9][a-z0-9_-]{0,127}$/.test(item.entityId) ||
      ["__proto__","constructor","prototype"].includes(item.entityId) ||
      ids.has(item.entityId) ||
      !mandaiPublicationCategories.has(item.primaryCategory) ||
      item.publication?.state!=="published" ||
      item.synthetic===true ||
      item.runtimeReady!==false ||
      item.destination!==undefined ||
      !mandaiSafeThumbnailPath(item.thumbnail)
    ){
      throw new Error("Invalid publication item");
    }

    const expectedKind =
      item.primaryCategory==="teacher_journal"
        ? "article_resource"
        : "product_resource";

    if(item.entityKind!==expectedKind){
      throw new Error("Invalid entity kind");
    }

    for(const field of [
      "stageIds","gradeIds","subjectIds",
      "topicIds","verifiedModes"
    ]){

      if(
        !Array.isArray(item[field]) ||
        !item[field].every(x=>typeof x==="string")
      ){
        throw new Error("Invalid academic metadata");
      }
    }

    for(const lang of ["id","en"]){

      const loc=item.localized?.[lang];

      const route=mandaiPublicationRouteKey(
        loc?.routePath
      );

      if(
        !route ||
        routes.has(route) ||
        typeof loc.title!=="string" ||
        !loc.title.trim() ||
        typeof loc.description!=="string" ||
        !loc.description.trim()
      ){
        throw new Error("Invalid locale or route");
      }

      routes.add(route);
    }

    ids.add(item.entityId);
  }

  if(
    data.products.some(
      x=>x.entityKind!=="product_resource"
    ) ||
    data.articles.some(
      x=>x.entityKind!=="article_resource"
    )
  ){
    throw new Error("Invalid collection");
  }

  return data;
}

async function mandaiLoadPublicationProjection(){

  mandaiPublicationProjection=null;

  // Development only.
  if(![
    "localhost","127.0.0.1","[::1]"
  ].includes(location.hostname)) return;

  try{

    const response=await fetch(
      "/data/universal-publication-projection-v2.json",
      {signal:AbortSignal.timeout(5000)}
    );

    if(!response.ok){
      throw new Error("Projection unavailable");
    }

    mandaiPublicationProjection =
      mandaiValidatePublicationProjection(
        await response.json()
      );

  }catch(error){

    console.warn(
      "Publication projection unavailable; legacy retained",
      error
    );
  }
}

function mandaiMergePublicationProjection(
  projection,publication
){

  if(!publication) return projection;

  const products=[...projection.products];
  const articles=[...projection.articles];

  const existing=[...products,...articles];

  const ids=new Set(
    existing.map(x=>x.entityId)
  );

  const routes=new Set();

  for(const item of existing){

    for(const loc of Object.values(
      item.localized || {}
    )){

      const route=mandaiPublicationRouteKey(
        loc.routePath
      );

      if(route) routes.add(route);
    }
  }

  let accepted=0;

  for(const item of [
    ...publication.products,
    ...publication.articles
  ]){

    const paths=Object.values(
      item.localized
    ).map(x=>mandaiPublicationRouteKey(x.routePath));

    if(
      ids.has(item.entityId) ||
      paths.some(x=>!x || routes.has(x))
    ) continue;

    ids.add(item.entityId);
    paths.forEach(x=>routes.add(x));

    if(item.entityKind==="article_resource"){
      articles.push(item);
    }else{
      products.push(item);
    }

    accepted++;
  }

  if(!accepted) return projection;

  const counts={};

  for(const item of [...products,...articles]){

    const category=item.primaryCategory;

    counts[category]=(counts[category] || 0)+1;
  }

  return {
    ...projection,
    products,
    articles,
    categoryCounts:counts
  };
}

// MP20_DYNAMIC_PUBLICATION_END

async function loadCatalog() {

  const productAssetsReady = loadMandaiProductAssets();
  const universalAssetsReady = mandaiLoadUniversalAssets();
  const dynamicAcademicReady = mandaiLoadDynamicAcademic();
  const universalDetailReady = mandaiLoadUniversalDetail();
  const publicationProjectionReady = mandaiLoadPublicationProjection();


  state.loading = true;

  state.error = null;

  renderProducts();



  try {

    const [sharedCore, localeId, localeEn, manifest, destinationMetaById, approvalRegister, assetAvailability] = await Promise.all([

      fetch('/shadow-registry/search-index/v1.0.0-r2/shared-core.json').then((r) => r.json()),

      fetch('/shadow-registry/search-index/v1.0.0-r2/locale-id.json').then((r) => r.json()),

      fetch('/shadow-registry/search-index/v1.0.0-r2/locale-en.json').then((r) => r.json()),

      fetch('/shadow-registry/search-index/v1.0.0-r2/search-index-manifest.json').then((r) => r.json()),

      fetch('/data/destination-metadata.json').then((r) => r.json()),

      fetch('/shadow-registry/search-overlay/v1.0.0-r2/owner-metadata-approval-register.json').then((r) => r.json()),

      fetch('/data/asset-availability.json').then((r) => r.json()),
      productAssetsReady,
      universalAssetsReady,
      dynamicAcademicReady,
      universalDetailReady,
      publicationProjectionReady,

    ]);



    state.assetAvailability = assetAvailability;

    const catalog = mergeCreatorCatalog({sharedCore,localeId,localeEn,manifest,destinationMetaById,approvalRegister});
    state.projection = buildCatalogProjection(catalog);

    
    try {
      const response = await fetch(
        '/data/learning-explorer-v2.json',
        {signal:AbortSignal.timeout(5000)}
      );

      if (!response.ok) {
        throw new Error('Learning feed unavailable');
      }

      const feed = await response.json();

      if (!Array.isArray(feed.items)) {
        throw new Error('Invalid Learning feed');
      }

      const existing = new Set(
        state.projection.products.map(p => p.entityId)
      );

      for (const item of feed.items) {
        if (existing.has(item.entityId)) continue;

        if (
          item.primaryCategory !==
            'interactive_learning_media' ||
          item.mandaiLearning !== true
        ) continue;

        state.projection.products.push(item);
        existing.add(item.entityId);
      }

      // Recalculate counts from actual products
      // and articles rather than fixed totals.

      const counts = {};

      for (const item of [
        ...state.projection.products,
        ...state.projection.articles
      ]) {
        counts[item.primaryCategory] =
          (counts[item.primaryCategory] || 0) + 1;
      }

      state.projection.categoryCounts = counts;

    } catch (error) {
      console.warn(
        'MANDAI Learning Explorer:',
        error.message
      );
    }

    state.projection = mandaiMergePublicationProjection(
      state.projection,mandaiPublicationProjection
    );

state.itemById = new Map();

    for (const p of state.projection.products) state.itemById.set(p.entityId, p);

    for (const a of state.projection.articles) state.itemById.set(a.entityId, a);



    state.searchEngine = createSearchEngine(catalog);

    state.loading = false;

  } catch (err) {

    state.loading = false;

    state.error = err instanceof Error ? err.message : 'Load failed';

  }

  renderAll();

}



// MANDAI_10D02E_START
function wireMandaiAutocomplete() {
  const input = document.getElementById('searchInput');
  const form = document.getElementById('searchForm');
  const panel = el('div','mandai-autocomplete');
  panel.id = 'mandaiAutocomplete'; panel.hidden = true;
  panel.setAttribute('role','listbox'); form.append(panel);
  input.setAttribute('role','combobox');
  input.setAttribute('aria-autocomplete','list');
  input.setAttribute('aria-controls',panel.id);
  input.setAttribute('aria-expanded','false');
  let options = [], active = -1, timer, composing = false;
  const normalize = s => String(s || '').normalize('NFKC').toLocaleLowerCase().trim();
  function close() {
    clearTimeout(timer); options = []; active = -1; panel.hidden = true;
    panel.replaceChildren(); input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
  }
  function choose(index) {
    const value = options[index]?.value; if (!value) return;
    close(); input.value = value; form.requestSubmit();
  }
  function highlight(index) {
    active = index;
    [...panel.children].forEach((node,i)=>node.setAttribute('aria-selected',String(i===index)));
    input.setAttribute('aria-activedescendant',panel.children[index].id);
    panel.children[index].scrollIntoView({block:'nearest'});
  }
  function refresh() {
    close(); const q = normalize(input.value);
    if (q.length < 2 || q.length > 120 || !state.searchEngine || document.activeElement !== input) return;
    const dict = t(), locale = state.locale;
    const pool = [];
    for (const id of SUBJECT_ORDER) if (state.projection?.subjectCounts?.[id] && dict.subjects[id]) pool.push({value:dict.subjects[id],label:locale==='en'?'Subject':'Mata Pelajaran'});
    for (const item of state.itemById.values()) {
      const loc = item.localized?.[locale];
      if (!loc?.title || !loc.routePath) continue;
      pool.push({value:loc.title,label:dict.categories[item.primaryCategory]?.title || ''});
    }
    for (const p of mlPreviewCatalog) pool.push({value:p.name,label:locale==='en'?'MANDAI LEARNING - Preschool':'MANDAI LEARNING - PAUD/TK'});
    const seen = new Set();
    options = pool.map(o=>({...o,key:normalize(o.value)})).filter(o=>o.key.includes(q)).sort((a,b)=>Number(!a.key.startsWith(q))-Number(!b.key.startsWith(q))||a.key.length-b.key.length).filter(o=>{if(seen.has(o.key))return false;seen.add(o.key);return true;}).slice(0,7);
    if (!options.length) return;
    panel.setAttribute('aria-label',locale==='en'?'Search suggestions':'Saran pencarian');
    options.forEach((o,i)=>{
      const node=el('div','mandai-autocomplete-option'); node.id=`mandai-suggestion-${i}`;
      node.setAttribute('role','option'); node.setAttribute('aria-selected','false');
      node.append(el('strong','',o.value),el('span','',o.label));
      node.addEventListener('pointerdown',e=>e.preventDefault());
      node.addEventListener('click',()=>choose(i)); panel.append(node);
    });
    panel.hidden=false; input.setAttribute('aria-expanded','true');
  }
  function schedule(){close(); if(!composing) timer=setTimeout(refresh,120);}
  input.addEventListener('input',schedule);
  input.addEventListener('focus',schedule);
  input.addEventListener('compositionstart',()=>{composing=true;close();});
  input.addEventListener('compositionend',()=>{composing=false;schedule();});
  input.addEventListener('blur',close);
  input.addEventListener('keydown',e=>{
    if(e.isComposing||composing)return;
    if(e.key==='Escape'){if(!panel.hidden){e.preventDefault();close();}return;}
    if(panel.hidden)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(active<0?(e.key==='ArrowDown'?0:options.length-1):(active+(e.key==='ArrowDown'?1:-1)+options.length)%options.length);}
    else if(e.key==='Enter'&&active>=0){e.preventDefault();choose(active);}
  });
  form.addEventListener('submit',close);
  document.getElementById('searchClearBtn').addEventListener('click',close);
  document.getElementById('localeToggleBtn').addEventListener('click',close);
}
// MANDAI_10D02E_END

function wireEvents() {
  wireMandaiAutocomplete();

  document.getElementById('localeToggleBtn').addEventListener('click', () => {

    const next = state.locale === 'id' ? 'en' : 'id';
    const alternate = document.querySelector(`link[rel="alternate"][hreflang="${next}"]`);
    if (alternate) { location.assign(new URL(alternate.href).pathname); return; }
    if (document.getElementById('mandaiSeoRoute')) return;
    location.assign(next === 'en' ? '/en/' : '/');
    return;

    renderAll();

  });



  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);



  document.getElementById('journalToggleBtn').addEventListener('click', () => {

    state.journalExpanded = !state.journalExpanded;

    renderJournal();

  });



  document.getElementById('searchForm').addEventListener('submit', (e) => {

    e.preventDefault();

    runSearchPreview(document.getElementById('searchInput').value);

    document.getElementById('searchPreviewSection').scrollIntoView({ behavior: 'smooth' });

  });



  document.getElementById('searchClearBtn').addEventListener('click', () => {

    document.getElementById('searchInput').value = '';

    runSearchPreview('');

    document.getElementById('searchInput').focus();

  });



  const detailDialog = document.getElementById('detailDialog');

  document.getElementById('closeDialogBtn').addEventListener('click', () => {

    if (typeof detailDialog.close === 'function') detailDialog.close();

    else detailDialog.removeAttribute('open');

  });

  detailDialog.addEventListener('click', (e) => {

    if (e.target === detailDialog && typeof detailDialog.close === 'function') detailDialog.close();

  });

  document.getElementById('detailShareBtn').addEventListener('click', () => {

    if (!state.activeDetailItem) return;

    const loc = state.activeDetailItem.localized[state.locale];

    openShareModal({ title: loc.title, routePath: loc.routePath });

  });



  const shareDialog = document.getElementById('shareDialog');

  document.getElementById('closeShareDialogBtn').addEventListener('click', () => {

    if (typeof shareDialog.close === 'function') shareDialog.close();

    else shareDialog.removeAttribute('open');

  });

  shareDialog.addEventListener('click', (e) => {

    if (e.target === shareDialog && typeof shareDialog.close === 'function') shareDialog.close();

  });



  document.getElementById('shareCopyBtn').addEventListener('click', async () => {

    const dict = t();

    const statusEl = document.getElementById('shareStatusMsg');

    const res = await copyLinkText(state.activeSharePayload?.url || '');

    if (res.status === 'copied') {

      statusEl.textContent = dict.shareCopied;

      statusEl.removeAttribute('data-error');

    } else {

      document.getElementById('shareUrlInput').select();

      statusEl.textContent = dict.shareCopyFailed;

      statusEl.setAttribute('data-error', 'true');

    }

  });



  document.getElementById('shareNativeBtn').addEventListener('click', async () => {

    const dict = t();

    const statusEl = document.getElementById('shareStatusMsg');

    const res = await invokeNativeShare(state.activeSharePayload);

    if (res.status === 'shared') {

      statusEl.textContent = dict.shareNativeDone;

      statusEl.removeAttribute('data-error');

    } else if (res.status === 'cancelled') {

      statusEl.textContent = dict.shareNativeCancelled;

      statusEl.removeAttribute('data-error');

    } else {

      statusEl.textContent = dict.shareNativeUnsupported;

      statusEl.setAttribute('data-error', 'true');

    }

  });

}



wireEvents();

renderAll();

loadCatalog();


// MANDAI SEO route detail bridge
{
  const button = document.getElementById('mandaiSeoOpenDetail');
  const id = document.getElementById('mandaiSeoRoute')?.dataset.entity;
  const destination = Object.prototype.hasOwnProperty.call(mandaiGameLaunchUrls, id) ? mandaiGameLaunchUrls[id] : null;
  if (button?.tagName === 'A') { /* static canonical launch link */ } else if (button && destination) {
    button.textContent = document.documentElement.lang === 'en' ? 'Play Now' : 'Main Sekarang';
    button.addEventListener('click', () => window.open(destination, '_blank', 'noopener,noreferrer'));
  } else if (button) {
    button.addEventListener('click', () => {
      const item = state.itemById.get(id);
      if (item) openItemDetail(item);
    });
  }
}

// R4 share bridge: reuse existing approved share flow
document.getElementById('mandaiSeoShare')?.addEventListener('click',()=>{
 const item=state.itemById.get(document.getElementById('mandaiSeoRoute').dataset.entity);
 const loc=item?.localized[state.locale];
 openShareModal({title:loc?.title || document.querySelector('#mandaiSeoRoute h1')?.textContent || document.title,routePath:location.pathname});
});

// R8: local-only visual preview; never requests advertisements.
if (['127.0.0.1','localhost','[::1]'].includes(location.hostname) && new URLSearchParams(location.search).get('adsPreview')==='1') document.documentElement.classList.add('r8-local-preview');

/* R10-DISCOVERY-R4A */
/* R10-DISCOVERY-R4B */

// MANDAI_DISCOVERY_DYNAMIC_V1

let mandaiDiscoveryRequest;

function mandaiLoadDiscovery() {
    if (mandaiDiscoveryRequest) {
        return mandaiDiscoveryRequest;
    }

    const load = async (url) => {
        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw new Error('Discovery unavailable');
        }

        return response.json();
    };

    const valid = data =>
        data?.schema === 1 &&
        Array.isArray(data.popular) &&
        data.popular.length === 49 &&
        new Set(data.popular.map(p => p.id)).size === 49 &&
        data.popular.every(p =>
            p.routes?.id?.startsWith('/') &&
            !p.routes.id.startsWith('//') &&
            p.routes?.en?.startsWith('/en/') &&
            p.titles?.id &&
            p.titles?.en &&
            Number.isSafeInteger(p.activeUsers) &&
            p.activeUsers >= 0
        );

    mandaiDiscoveryRequest = (async () => {
        let data;

        try {
            data = await load(
                '/.netlify/functions/discovery-data'
            );

            if (!valid(data)) {
                throw new Error('Invalid cache');
            }
        } catch {
            data = await load('/data/discovery-seed.json');
        }

        if (!valid(data)) {
            throw new Error('Invalid discovery seed');
        }

        return data;
    })();

    return mandaiDiscoveryRequest;
}

async function mandaiRefreshDiscovery(host, en) {
    try {
        const data = await mandaiLoadDiscovery();
        const lang = en ? 'en' : 'id';

        if (!host.isConnected) return;

        const rows = [...data.popular]
            .sort((a,b) => b.activeUsers - a.activeUsers)
            .slice(0,5);

        const items = [...host.children];

        if (items.length !== 5) return;

        const next = rows.map((product, index) => {
            const li = items[index].cloneNode(true);
            const a = li.querySelector('a');
            const name = li.querySelector('.r10-pop-name');
            const count = li.querySelector('.r10-pop-count');
            const bar = li.querySelector('progress');
            const img = li.querySelector('img');

            if (!a || !name || !count || !bar) {
                throw new Error('Renderer contract mismatch');
            }

            a.href = product.routes[lang];
            name.textContent = product.titles[lang];

            bar.max = Math.max(1, rows[0].activeUsers);
            bar.value = product.activeUsers;

            const unit = count.querySelector('small');

            count.textContent = new Intl.NumberFormat(
                en ? 'en-US' : 'id-ID'
            ).format(product.activeUsers);

            if (unit) count.append(unit);

            if (img) {
                const slug = encodeURIComponent(product.id);
                img.src = mandaiDiscoveryThumb(
                    '/assets/mandai-global/products/' +
                    slug + '.avif'
                );

                img.addEventListener('error', () => {
                    img.remove();
                }, { once: true });
            }

            return li;
        });

        host.replaceChildren(...next);

        const period = document.getElementById(
            'r10PopularityPeriod'
        );

        if (period) {
            const format = value =>
                new Intl.DateTimeFormat(
                    en ? 'en-GB' : 'id-ID',
                    {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        timeZone: 'UTC'
                    }
                ).format(new Date(value + 'T00:00:00Z'));

            period.textContent =
                'Google Analytics · ' +
                format(data.startDate) + ' – ' +
                format(data.endDate);
        }
    } catch {
        // Preserve existing dashboard on failure.
    }
}

let mandaiPublicationRequest;
function mandaiLoadPublicationRegistry() {
    if (!mandaiPublicationRequest) {
        mandaiPublicationRequest = fetch('/data/publication-registry.json', {
            signal: AbortSignal.timeout(5000)
        }).then(response => {
            if (!response.ok) throw new Error('Publication registry unavailable');
            return response.json();
        }).then(data => {
            if (!Array.isArray(data.items)) throw new Error('Invalid publication registry');
            return data;
        }).catch(error => {
            mandaiPublicationRequest = undefined;
            throw error;
        });
    }
    return mandaiPublicationRequest;
}

async function mandaiRefreshLatest(en) {
    const host = document.getElementById(
      'r10DiscoveryExplore'
    );
    if (host) {
      return mandaiRenderDynamicLatest(en, host);
    }
  }

function renderR10Popularity(){
 queueMicrotask(() => {
    const host = document.getElementById('r10PopularityList');
    const en = document.documentElement.lang
        .toLowerCase().startsWith('en');

    if (host) {
        void mandaiRefreshDiscovery(host, en);
    }

    void mandaiRefreshLatest(en);
 });
 const host=document.getElementById('r10PopularityList');if(!host)return;
 const en=document.documentElement.lang.toLowerCase().startsWith('en'),lang=en?'en':'id';
 const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
 const rows=[{"id":"gebuk-guling-matematika","routes":{"id":"/game/gebuk-guling-matematika","en":"/en/game/gebuk-guling-matematika"},"titles":{"id":"GEBUK GULING MATEMATIKA","en":"GEBUK GULING MATEMATIKA"},"activeUsers":5261,"views":8263,"image":"/assets/mandai-global/products/gebuk-guling-matematika.avif"},{"id":"kata-gol","routes":{"id":"/game/kata-gol","en":"/en/game/kata-gol"},"titles":{"id":"KATA GOL!","en":"KATA GOL!"},"activeUsers":3360,"views":4963,"image":"/assets/mandai-global/products/kata-gol.avif"},{"id":"puzzle","routes":{"id":"/game/puzzle","en":"/en/game/puzzle"},"titles":{"id":"Puzzle Gambar","en":"Photo Puzzle"},"activeUsers":3024,"views":4864,"image":"/assets/mandai-global/products/puzzle.avif"},{"id":"banua-fruit-blast","routes":{"id":"/game/banua-fruit-blast","en":"/en/game/banua-fruit-blast"},"titles":{"id":"Banua Fruit Blast","en":"Banua Fruit Blast"},"activeUsers":2589,"views":3496,"image":"/assets/mandai-global/products/banua-fruit-blast.avif"},{"id":"doodle","routes":{"id":"/game/doodle","en":"/en/game/doodle"},"titles":{"id":"Doodle AI","en":"Doodle AI"},"activeUsers":2346,"views":4540,"image":"/assets/mandai-global/products/doodle.avif"}];
 document.getElementById('popularHeading').textContent=en?'Popular This Month':'Populer Bulan Ini';
 document.getElementById('popularSubtitle').textContent=en?'Ranked by active users on product pages':'Peringkat berdasarkan pengguna aktif halaman media';
 host.replaceChildren(...rows.map((x,i)=>{const li=make('li'),a=make('a'),rank=make('span','r10-pop-rank',i+1),body=make('span','r10-pop-body'),title=make('span','r10-pop-name',x.titles[lang]),bar=make('progress','r10-pop-bar');bar.max=rows[0].activeUsers;bar.value=x.activeUsers;bar.setAttribute('aria-hidden','true');body.append(title,bar);const count=make('span','r10-pop-count',new Intl.NumberFormat(en?'en-US':'id-ID').format(x.activeUsers));count.append(make('small','r10-pop-unit',en?'Active users':'Pengguna aktif'));a.href=x.routes[lang];a.append(rank);if(x.image){const img=make('img','r10-pop-thumb');img.loading='lazy';img.decoding='async';img.src=mandaiDiscoveryThumb(x.image);img.alt='';img.width=64;img.height=36;img.loading='lazy';a.append(img);}a.append(body,count);li.append(a);return li;}));
 document.getElementById('r10PopularityPeriod').textContent=(en?'Google Analytics · ':'Google Analytics · ')+{"id":"1–19 Desember 2026","en":"1–19 December 2026"}[lang];

 const explore = document.getElementById(
   'r10DiscoveryExplore'
 );
 if (explore) {
   document.getElementById('latestHeading').textContent =
     en ? 'Latest on MANDAI' : 'Terbaru di MANDAI';

   document.getElementById('latestSubtitle').textContent =
     en ? 'Recently published learning resources'
        : 'Media pembelajaran yang baru diterbitkan';

   void mandaiRenderDynamicLatest(en, explore);
 }


}
