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


import shareRegistry from './universal-share-data.mjs';

function validatePublishedPath(path) {

  if(typeof path!=='string' ||
     !path.startsWith('/') ||
     path.startsWith('//') ||
     /[\x00-\x20\x7f\\<>'"]/.test(path) ||
     path.includes('..') ||
     /%(?!20)/.test(path)){
    return null;
  }

  if(shareRegistry.schemaVersion!=='2.0.0' ||
     shareRegistry.origin!==CANONICAL_ORIGIN ||
     !Object.hasOwn(shareRegistry.records,path)){
    return null;
  }

  const record=shareRegistry.records[path];

  // MP20_R10A10E_PRIVATE_SHARE_START

  if(record.previewOnly===true){

    const host=globalThis.location?.hostname;

    if(!["localhost","127.0.0.1"].includes(host)){
      return null;
    }

    if(
      record.deploymentAuthorized!==false ||
      record.indexEligible!==false ||
      record.source!=="universal-private-preview"
    ){
      return null;
    }
  }

  // MP20_R10A10E_PRIVATE_SHARE_END


  if(record.shareEligible!==true ||
     record.canonical!==CANONICAL_ORIGIN+path){
    return null;
  }

  try{

    const url=new URL(path,CANONICAL_ORIGIN);

    if(url.origin!==CANONICAL_ORIGIN ||
       url.pathname!==path ||
       url.search || url.hash ||
       url.username || url.password){
      return null;
    }

    return record.canonical;

  }catch{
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




// GR-01G verified interactive media category routes

