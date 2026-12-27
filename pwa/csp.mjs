import { createHash } from 'node:crypto';

/** Skąd aplikacja może pobierać dane: Gemini oraz informacja o nowej wersji. */
const HOSTS = 'https://generativelanguage.googleapis.com https://api.github.com';

const hashes = (html) =>
  [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`
  );

/** Dopisuje politykę bezpieczeństwa: działają tylko skrypty aplikacji, a dane idą tylko do znanych miejsc. */
export function withCsp(html) {
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${hashes(html).join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' ${HOSTS}`,
    "manifest-src 'self'",
    "worker-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  // Musi stać przed skryptami, ale po deklaracji kodowania.
  return html.replace(
    /<meta charset="UTF-8" \/>/i,
    (charset) => `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`
  );
}
