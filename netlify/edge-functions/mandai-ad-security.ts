export default async function handler(request, context) {
  const url = new URL(request.url);

  if (url.origin !== "https://papaninteraktif.com") {
    return;
  }

  if (request.method !== "GET") return;

  const response = await context.next({
    sendConditionalRequest: false
  });

  const type = response.headers.get("content-type") || "";

  if (response.status !== 200 ||
      !type.includes("text/html")) {
    return response;
  }

  let original = await response.text();
  const detailRoutes = new Set(["/game/Aksi%20Ambulans", "/en/game/Aksi%20Ambulans", "/game/banua-fruit-blast", "/en/game/banua-fruit-blast", "/game/basket-angka-junior", "/en/game/basket-angka-junior", "/game/bawal-junior", "/en/game/bawal-junior", "/game/bee-english-arena", "/en/game/bee-english-arena", "/game/celestial-weaver", "/en/game/celestial-weaver", "/game/chicken-race-junior", "/en/game/chicken-race-junior", "/game/cocok-logi", "/en/game/cocok-logi", "/game/color-link-junior", "/en/game/color-link-junior", "/game/Gass%20Damkar", "/en/game/Gass%20Damkar", "/game/detektif-cilik", "/en/game/detektif-cilik", "/game/doodle", "/en/game/doodle", "/game/dunia-hewan", "/en/game/dunia-hewan", "/game/gabung-ceria", "/en/game/gabung-ceria", "/game/gebuk-guling-matematika", "/en/game/gebuk-guling-matematika", "/game/geo-squad", "/en/game/geo-squad", "/game/helirescue", "/en/game/helirescue", "/game/jagoan-kata", "/en/game/jagoan-kata", "/game/kancil", "/en/game/kancil", "/game/Jalur%20Huruf", "/en/game/Jalur%20Huruf", "/game/jejak-angka", "/en/game/jejak-angka", "/game/junior-race-academy", "/en/game/junior-race-academy", "/game/kata-gol", "/en/game/kata-gol", "/game/ketapel-sakti", "/en/game/ketapel-sakti", "/game/belajar-angka", "/en/game/belajar-angka", "/game/traditional", "/en/game/traditional", "/game/mancing-kata", "/en/game/mancing-kata", "/game/martabak-pecahan", "/en/game/martabak-pecahan", "/game/math-domino-arena", "/en/game/math-domino-arena", "/game/mesin-koleksi", "/en/game/mesin-koleksi", "/game/numeriq-math", "/en/game/numeriq-math", "/game/nusaboard", "/en/game/nusaboard", "/game/pendekar-balon", "/en/game/pendekar-balon", "/game/space-war", "/en/game/space-war", "/game/porogapit-arena", "/en/game/porogapit-arena", "/game/puzzle", "/en/game/puzzle", "/game/rimba-pedia", "/en/game/rimba-pedia", "/game/ruang-io", "/en/game/ruang-io", "/game/Petualangan%20Satu%20Garis", "/en/game/Petualangan%20Satu%20Garis", "/game/mewarnai", "/en/game/mewarnai", "/game/sciencelink", "/en/game/sciencelink", "/game/si-pemanah", "/en/game/si-pemanah", "/game/si-taktik", "/en/game/si-taktik", "/game/tanzib", "/en/game/tanzib", "/game/adu-tarik-dino", "/en/game/adu-tarik-dino", "/game/tarik-tambang", "/en/game/tarik-tambang", "/game/tatap-hap", "/en/game/tatap-hap", "/game/water-hero-junior", "/en/game/water-hero-junior", "/game/wonder-math-arena", "/en/game/wonder-math-arena", "/learning/dream-job-city", "/en/learning/dream-job-city", "/learning/my-amazing-self", "/en/learning/my-amazing-self", "/learning/my-happy-family", "/en/learning/my-happy-family"]);
  const route = url.pathname.replace(/%[0-9a-f]{2}/gi, m => m.toUpperCase());
  const detail = detailRoutes.has(route);
  if (detail) {
    const canonical = `<link rel="canonical" href="https://papaninteraktif.com${route}">`;
    if (!original.includes(canonical)) return new Response(original, response);
    original = original.replace(/<\/head>/i, '<link rel="stylesheet" href="/mandai-ad-production.css">\n</head>');
    original = original.replace(/<\/body>/i, '<script type="module" src="/mandai-product-ad.mjs"></script>\n</body>');
  }
  if (/^\/(?:en\/)?(?:game|learning)\//.test(route) && !detail) return new Response(original, response);
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  const nonce = btoa(String.fromCharCode(...bytes));

  const html = original.replace(
    /<script\b([^>]*)>/gi,
    (tag, attrs) => {
      const trusted = new Set([
        "/app.mjs",
        "/mandai-product-ad.mjs",
        "/mandai-ad-preview.mjs",
        "/mandai-ad-production.mjs",
        "/teacher-community.mjs",
        "/mandai-ux-polish.mjs",
        "/mandai-analytics.mjs"
      ]);

      const src = attrs.match(
        /(?:^|\s)src\s*=\s*["']([^"']+)["']/i
      );

      if (!src || !trusted.has(src[1])) return tag;

      const clean = attrs.replace(
        /\snonce\s*=\s*["'][^"']*["']/gi, ""
      );

      return `<script nonce="${nonce}"${clean}>`;
    }
  );

  const headers = new Headers(response.headers);

  const policy = [
    "default-src 'self'",
    `script-src 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval' 'unsafe-inline' https:`,
    "style-src 'self' 'unsafe-inline' https:",
    "img-src 'self' https: data:",
    "font-src 'self' https: data:",
    "connect-src 'self' https:",
    "frame-src https:",
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'"
  ].join("; ");

  headers.set("Content-Security-Policy", policy);
  headers.set("Cache-Control", "private, no-store");
  headers.set("Netlify-CDN-Cache-Control", "no-store");
  headers.set("X-MANDAI-Edge", "strict-csp-v1");

  for (const name of [
    "content-length", "content-encoding",
    "etag", "last-modified"
  ]) {
    headers.delete(name);
  }

  return new Response(html, {
    status: response.status,
    headers
  });
}

export const config = {
  path: [
    "/",
    "/en/",
    "/jurnal-guru/*",
    "/en/journal/*",
    "/game/*",
    "/en/game/*",
    "/learning/*",
    "/en/learning/*"
  ],
  method: "GET",
  onError: "bypass"
};
