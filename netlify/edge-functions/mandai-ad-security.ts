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

  const original = await response.text();
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  const nonce = btoa(String.fromCharCode(...bytes));

  const html = original.replace(
    /<script\b([^>]*)>/gi,
    (tag, attrs) => {
      const trusted = new Set([
        "/app.mjs",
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
    "/en/journal/*"
  ],
  method: "GET",
  onError: "bypass"
};
