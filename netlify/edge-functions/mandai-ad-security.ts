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
  const route = url.pathname.replace(/%[0-9a-f]{2}/gi, m => m.toUpperCase());
  // MC08C_LAB_EDGE: only published canonical creator Lab pages.
  const labPath = /^\/(?:laboratorium-maya|en\/virtual-labs)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(route);
  if (labPath && !(original.includes("<article class=\"r7-reading\" data-mandai-creator-detail>") && original.includes(`<link rel="canonical" href="https://papaninteraktif.com${route}">`) && original.includes("<script type=\"module\" src=\"/mandai-product-ad.mjs\"></script>"))) return new Response(original, response);
  const productPath = /^\/(?:en\/)?(?:game|learning)\/[^/]+$/.test(route);
  const detail = productPath && original.includes(`<meta name="mandai-product-detail" content="${route}">`);
  if (detail) {
    const canonical = `<link rel="canonical" href="https://papaninteraktif.com${route}">`;
    if (!original.includes(canonical)) return new Response(original, response);
    original = original.replace(/<\/head>/i, '<link rel="stylesheet" href="/mandai-ad-production.css">\n</head>');
    original = original.replace(/<\/body>/i, '<script type="module" src="/mandai-product-ad.mjs"></script>\n</body>');
  }
  // Creator Studio details already contain their own approved ad module.
  // Do not add legacy product scripts or other markup: the publisher checks
  // the production HTML byte-for-byte after stripping script nonces.
  const creatorPath = /^\/(?:en\/)?(?:game|learning|tool)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(route);
  const creatorDetail = creatorPath &&
    original.includes('<article class="r7-reading" data-mandai-creator-detail>') &&
    original.includes(`<link rel="canonical" href="https://papaninteraktif.com${route}">`);
  if (/^\/(?:en\/)?(?:game|learning|tool)\//.test(route) && !detail && !creatorDetail) {
    return new Response(original, response);
  }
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
    "/en/learning/*",
    "/tool/*",
    "/en/tool/*",
    "/laboratorium-maya/*",
    "/en/virtual-labs/*"
  ],
  method: "GET",
  onError: "bypass"
};
