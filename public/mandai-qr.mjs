
/**
 * MANDAI Universal QR Engine v1.0
 * Local integration candidate.
 * No external runtime API.
 */

import {
  buildSafeCanonicalShareUrl
} from './share.mjs';

let encoderPromise = null;

function loadEncoder() {
  if (!encoderPromise) {
    encoderPromise = import('./mandai-qr-encoder.mjs')
      .then(m => m.default)
      .catch(error => {
        encoderPromise = null;
        throw error;
      });
  }
  return encoderPromise;
}

export async function createMandaiQr(url) {
  const origin = 'https://papaninteraktif.com';

  if (
    typeof url !== 'string' ||
    !url.startsWith(origin + '/')
  ) {
    throw new Error('INVALID_CANONICAL_URL');
  }

  const route = url.slice(origin.length);
  const canonical = buildSafeCanonicalShareUrl(route);

  if (!canonical || canonical !== url) {
    throw new Error('INVALID_CANONICAL_URL');
  }

  const encode = await loadEncoder();

  const qr = encode(0, 'M');

  qr.addData(canonical, 'Byte');
  qr.make();

  const count = qr.getModuleCount();

  const matrix = Array.from(
    { length: count },
    (_, y) => Object.freeze(
      Array.from(
        { length: count },
        (_, x) => qr.isDark(y, x)
      )
    )
  );

  return Object.freeze({
    url: canonical,
    moduleCount: count,
    quietZone: 4,
    errorCorrection: 'M',
    matrix: Object.freeze(matrix)
  });
}

export function createMandaiQrSvg(data) {
  const ns = 'http://www.w3.org/2000/svg';
  const count = data.moduleCount;
  const quiet = data.quietZone;
  const size = count + quiet * 2;

  const svg = document.createElementNS(ns, 'svg');

  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('width', '320');
  svg.setAttribute('height', '320');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('aria-hidden', 'true');

  const background = document.createElementNS(ns, 'rect');

  background.setAttribute('width', String(size));
  background.setAttribute('height', String(size));
  background.setAttribute('fill', '#ffffff');

  svg.append(background);

  let path = '';

  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      if (data.matrix[y][x]) {
        path += `M${x + quiet} ${y + quiet}h1v1h-1z`;
      }
    }
  }

  const pixels = document.createElementNS(ns, 'path');

  pixels.setAttribute('d', path);
  pixels.setAttribute('fill', '#000000');

  svg.append(pixels);

  return svg;
}

export function createMandaiQrCanvas(data, size = 1024) {
  if (
    !Number.isInteger(size) ||
    size < 256 ||
    size > 2048
  ) {
    throw new Error('INVALID_EXPORT_SIZE');
  }

  const canvas = document.createElement('canvas');

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('CANVAS_UNAVAILABLE');
  }

  const count = data.moduleCount;
  const quiet = data.quietZone;
  const modules = count + quiet * 2;

  const scale = Math.floor(size / modules);
  const offset = Math.floor(
    (size - modules * scale) / 2
  );

  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = '#000000';

  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      if (data.matrix[y][x]) {
        ctx.fillRect(
          offset + (x + quiet) * scale,
          offset + (y + quiet) * scale,
          scale,
          scale
        );
      }
    }
  }

  return canvas;
}
