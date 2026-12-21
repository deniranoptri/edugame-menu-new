/**
 * MANDAI GLOBAL — PHASE 10D-01V
 * Universal Smart Share Helper (Pure, Zero Tracking, Zero PII)
 *
 * Guarantees:
 * - Strictly allows verified https://papaninteraktif.com canonical public URLs
 * - Strips query parameters, hashes, student IDs, scores, tokens, or personal data
 * - Provides safe WhatsApp, Facebook, Telegram URLs, Web Share API wrapper, and Copy Link helper
 * - Never promises direct Instagram/TikTok API posting
 */
const CANONICAL_ORIGIN = 'https://papaninteraktif.com';

const APPROVED_PLATFORM_URLS = new Set([
  'https://cinema.papaninteraktif.com/'
]);

// MANDAI_SHARE_SECURITY_V2

const PUBLISHED_ROUTES = new Set(
  [
  "/",
  "/en/",
  "/en/game/Aksi%20Ambulans",
  "/en/game/Gass%20Damkar",
  "/en/game/Jalur%20Huruf",
  "/en/game/Petualangan%20Satu%20Garis",
  "/en/game/adu-tarik-dino",
  "/en/game/ai-basketball",
  "/en/game/banua-fruit-blast",
  "/en/game/basket-angka-junior",
  "/en/game/bawal-junior",
  "/en/game/bee-english-arena",
  "/en/game/belajar-angka",
  "/en/game/celestial-weaver",
  "/en/game/chicken-race-junior",
  "/en/game/cocok-logi",
  "/en/game/color-link-junior",
  "/en/game/detektif-cilik",
  "/en/game/doodle",
  "/en/game/dunia-hewan",
  "/en/game/gabung-ceria",
  "/en/game/gebuk-guling-matematika",
  "/en/game/geo-squad",
  "/en/game/helirescue",
  "/en/game/jagoan-kata",
  "/en/game/jejak-angka",
  "/en/game/junior-race-academy",
  "/en/game/kancil",
  "/en/game/kata-gol",
  "/en/game/ketapel-sakti",
  "/en/game/mancing-kata",
  "/en/game/martabak-pecahan",
  "/en/game/math-domino-arena",
  "/en/game/mesin-koleksi",
  "/en/game/mewarnai",
  "/en/game/numeriq-math",
  "/en/game/nusaboard",
  "/en/game/pendekar-balon",
  "/en/game/porogapit-arena",
  "/en/game/puzzle",
  "/en/game/rimba-pedia",
  "/en/game/ruang-io",
  "/en/game/sciencelink",
  "/en/game/si-pemanah",
  "/en/game/si-taktik",
  "/en/game/space-war",
  "/en/game/tanzib",
  "/en/game/tarik-tambang",
  "/en/game/tatap-hap",
  "/en/game/traditional",
  "/en/game/water-hero-junior",
  "/en/game/wonder-math-arena",
  "/en/journal/authentic-assessment-using-interactive-flat-panel",
  "/en/journal/blended-learning-station-rotation-using-ifp",
  "/en/journal/classroom-management-using-interactive-flat-panel",
  "/en/journal/collaborative-learning-using-interactive-flat-panel",
  "/en/journal/cooperative-learning-using-interactive-flat-panel",
  "/en/journal/diagnostic-assessment-using-interactive-flat-panel",
  "/en/journal/differentiated-learning-using-interactive-flat-panel",
  "/en/journal/flipped-classroom-using-interactive-flat-panel",
  "/en/journal/formative-assessment-using-interactive-flat-panel",
  "/en/journal/gamification-using-interactive-flat-panel",
  "/en/journal/inquiry-based-learning-using-interactive-flat-panel",
  "/en/journal/interactive-whiteboard-games",
  "/en/journal/meaningful-learning-using-interactive-flat-panel",
  "/en/journal/problem-based-learning-using-interactive-flat-panel",
  "/en/journal/project-based-learning-using-interactive-flat-panel",
  "/en/journal/reflective-learning-using-interactive-flat-panel",
  "/en/journal/social-emotional-learning-using-interactive-flat-panel",
  "/en/journal/steam-learning-using-interactive-flat-panel",
  "/en/journal/visual-learning-using-interactive-flat-panel",
  "/game/Aksi%20Ambulans",
  "/game/Gass%20Damkar",
  "/game/Jalur%20Huruf",
  "/game/Petualangan%20Satu%20Garis",
  "/game/adu-tarik-dino",
  "/game/ai-basketball",
  "/game/banua-fruit-blast",
  "/game/basket-angka-junior",
  "/game/bawal-junior",
  "/game/bee-english-arena",
  "/game/belajar-angka",
  "/game/celestial-weaver",
  "/game/chicken-race-junior",
  "/game/cocok-logi",
  "/game/color-link-junior",
  "/game/detektif-cilik",
  "/game/doodle",
  "/game/dunia-hewan",
  "/game/gabung-ceria",
  "/game/gebuk-guling-matematika",
  "/game/geo-squad",
  "/game/helirescue",
  "/game/jagoan-kata",
  "/game/jejak-angka",
  "/game/junior-race-academy",
  "/game/kancil",
  "/game/kata-gol",
  "/game/ketapel-sakti",
  "/game/mancing-kata",
  "/game/martabak-pecahan",
  "/game/math-domino-arena",
  "/game/mesin-koleksi",
  "/game/mewarnai",
  "/game/numeriq-math",
  "/game/nusaboard",
  "/game/pendekar-balon",
  "/game/porogapit-arena",
  "/game/puzzle",
  "/game/rimba-pedia",
  "/game/ruang-io",
  "/game/sciencelink",
  "/game/si-pemanah",
  "/game/si-taktik",
  "/game/space-war",
  "/game/tanzib",
  "/game/tarik-tambang",
  "/game/tatap-hap",
  "/game/traditional",
  "/game/water-hero-junior",
  "/game/wonder-math-arena",
  "/jurnal-guru/aktivitas-bahasa-indonesia-interaktif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/aktivitas-ipa-interaktif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/aktivitas-ips-interaktif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/aktivitas-matematika-interaktif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/aktivitas-pembelajaran-interaktif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/asesmen-autentik-menggunakan-ifp-di-kelas",
  "/jurnal-guru/asesmen-diagnostik-menggunakan-ifp-di-kelas",
  "/jurnal-guru/asesmen-formatif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/blended-learning-station-rotation-menggunakan-ifp",
  "/jurnal-guru/cara-memilih-ifp-untuk-pembelajaran-di-sekolah",
  "/jurnal-guru/fitur-ifp-untuk-pembelajaran-interaktif",
  "/jurnal-guru/flipped-classroom-menggunakan-ifp",
  "/jurnal-guru/game-ifp",
  "/jurnal-guru/game-koding-kecerdasan-artifisial-ifp",
  "/jurnal-guru/game-pendidikan-agama-islam-interaktif-ifp",
  "/jurnal-guru/game-pendidikan-pancasila-interaktif-menggunakan-ifp",
  "/jurnal-guru/game-pjok-interaktif-menggunakan-ifp",
  "/jurnal-guru/game-seni-rupa-interaktif-menggunakan-ifp",
  "/jurnal-guru/gamifikasi-pembelajaran-menggunakan-ifp",
  "/jurnal-guru/literasi-digital-menggunakan-ifp-di-kelas",
  "/jurnal-guru/memaksimalkan-ifp-sebagai-media-pembelajaran-interaktif",
  "/jurnal-guru/modul-ajar-menggunakan-ifp-untuk-pembelajaran-interaktif",
  "/jurnal-guru/panduan-menggunakan-ifp-untuk-pembelajaran-interaktif-di-kelas",
  "/jurnal-guru/pembelajaran-bahasa-indonesia-interaktif-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-bahasa-inggris-interaktif-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-berbasis-inkuiri-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-berbasis-masalah-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-berbasis-proyek-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-berbasis-visual-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-berdiferensiasi-menggunakan-ifp-di-kelas",
  "/jurnal-guru/pembelajaran-inklusif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/pembelajaran-ips-interaktif-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-kolaboratif-menggunakan-ifp-di-kelas",
  "/jurnal-guru/pembelajaran-kooperatif-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-matematika-interaktif-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-mendalam-menggunakan-ifp-di-kelas",
  "/jurnal-guru/pembelajaran-sosial-emosional-menggunakan-ifp",
  "/jurnal-guru/pembelajaran-steam-menggunakan-ifp",
  "/jurnal-guru/refleksi-pembelajaran-menggunakan-ifp-di-kelas",
  "/jurnal-guru/strategi-pengelolaan-kelas-menggunakan-ifp"
]
);

function validatePublishedPath(path) {
  if (
    typeof path !== 'string' ||
    !path.startsWith('/') ||
    path.startsWith('//') ||
    /[\x00-\x20\x7f\\<>'"]/.test(path) ||
    path.includes('..') ||
    /%(?!20)/.test(path) ||
    !PUBLISHED_ROUTES.has(path)
  ) return null;

  try {
    const url = new URL(path, CANONICAL_ORIGIN);

    if (
      url.origin !== CANONICAL_ORIGIN ||
      url.pathname !== path ||
      url.search ||
      url.hash ||
      url.username ||
      url.password
    ) return null;

    return url.origin + url.pathname;
  } catch {
    return null;
  }
}

function validateAbsoluteShareUrl(url) {
  if (APPROVED_PLATFORM_URLS.has(url)) return url;
  if (
    typeof url !== 'string' ||
    !url.startsWith(CANONICAL_ORIGIN + '/')
  ) return null;

  const path = url.slice(CANONICAL_ORIGIN.length);
  const safe = validatePublishedPath(path);

  return safe === url ? safe : null;
}




export function buildSafeCanonicalShareUrl(routePath) {
  if (APPROVED_PLATFORM_URLS.has(routePath)) return routePath;
  if (typeof routePath !== 'string') return null;

  const cleanPath = routePath.split(/[?#]/, 1)[0];

  return validatePublishedPath(cleanPath);
}

export function buildSharePayload({ title, routePath, locale = 'id' }) {
  const safeUrl = buildSafeCanonicalShareUrl(routePath);
  if (!safeUrl) return { ok: false, error: 'INVALID_CANONICAL_URL' };
  const safeTitle = String(title || 'MANDAI').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120);
  const text =
    locale === 'en'
      ? `${safeTitle} — MANDAI Learning Beyond Boundaries`
      : `${safeTitle} — MANDAI Dunia Belajar Tanpa Batas`;
  const combined = `${text} ${safeUrl}`;

  return {
    ok: true,
    url: safeUrl,
    title: safeTitle,
    text,
    channels: {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(combined)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(safeUrl)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(safeUrl)}&text=${encodeURIComponent(text)}`,
    },
    socialNoteKey: 'shareSocialNote',
  };
}

export async function invokeNativeShare(payload, nav = typeof navigator !== 'undefined' ? navigator : null) {
  if (
    !payload?.ok ||
    !validateAbsoluteShareUrl(payload.url) ||
    typeof payload.title !== 'string' ||
    typeof payload.text !== 'string'
  ) {
    return { status: 'error', reason: 'INVALID_PAYLOAD' };
  }
  if (!nav || typeof nav.share !== 'function') {
    return { status: 'unsupported', reason: 'WEB_SHARE_API_UNAVAILABLE' };
  }
  try {
    await nav.share({ title: payload.title, text: payload.text, url: payload.url });
    return { status: 'shared' };
  } catch (err) {
    if (err && (err.name === 'AbortError' || /cancel/i.test(String(err.message || '')))) {
      return { status: 'cancelled' };
    }
    return { status: 'error', reason: err instanceof Error ? err.message : 'SHARE_FAILED' };
  }
}

export async function copyLinkText(url, nav = typeof navigator !== 'undefined' ? navigator : null) {
  if (!validateAbsoluteShareUrl(url)) {
    return { status: 'error', reason: 'INVALID_URL' };
  }
  if (nav?.clipboard && typeof nav.clipboard.writeText === 'function') {
    try {
      await nav.clipboard.writeText(url);
      return { status: 'copied' };
    } catch {
      return { status: 'error', reason: 'CLIPBOARD_DENIED' };
    }
  }
  return { status: 'unsupported', reason: 'CLIPBOARD_API_UNAVAILABLE' };
}

// R4E-R4 verified category routes
PUBLISHED_ROUTES.add('/game-edukasi-ifp');
PUBLISHED_ROUTES.add('/en/educational-games-for-interactive-flat-panels');
PUBLISHED_ROUTES.add('/jurnal-guru');
PUBLISHED_ROUTES.add('/en/journal');


// GR-01G verified interactive media category routes
PUBLISHED_ROUTES.add('/media-interaktif-ifp');
PUBLISHED_ROUTES.add('/en/interactive-learning-media-for-ifp');