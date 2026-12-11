// The shop's one way into ScanArt Control Centre (the scanart-analytics Worker, "Decisions"), where the journal lives
// since T-0639 phase 4 (it was socialagent's Neon "Article" table and its /api/journal/preview routes), and the Inspire
// page's room scenes since 11 Dec 2026 (they were socialagent's Neon "InspireScene" table).
//
// Every call carries the shop's own Cloudflare Access service token (CF-Access-Client-Id / CF-Access-Client-Secret).
// The Worker admits that token on a handful of exact routes only: the published articles, their images, a
// preview share's draft and comments, the shown Inspire scenes and their images, and (T-0639 phase 5) posting an
// artist application. Server side only: the build script (scripts/sync-articles.mjs), the preview page and its two
// proxies, and the application route (lib/server/artist-application-store.ts). The secret never reaches a browser.
//
// Plain .mjs on purpose: scripts/sync-articles.mjs runs under plain `node`, and the TypeScript routes import the same
// file (allowJs), so there is one client, not two.
//
// Env: DECISIONS_URL (https://scanart-analytics.markdiffey.workers.dev), DECISIONS_ACCESS_CLIENT_ID,
// DECISIONS_ACCESS_CLIENT_SECRET.

/** A media reference to a file in the app's R2: "media:a-" and 12 hex characters. */
export const MEDIA_REF = /^media:(a-[a-f0-9]{12})$/;
export const MEDIA_ID = /^a-[a-f0-9]{12}$/;
/** An Inspire scene's image in the app's R2: "media:i-" and 12 hex characters. */
export const INSPIRE_MEDIA_REF = /^media:(i-[a-f0-9]{12})$/;
/** A preview share token: 24 random bytes as base64url. */
export const SHARE_TOKEN = /^[A-Za-z0-9_-]{32}$/;

/**
 * True when all three settings are present.
 * @param {Record<string, string | undefined>} [env]
 */
export function decisionsConfigured(env = process.env) {
  return Boolean(env.DECISIONS_URL && env.DECISIONS_ACCESS_CLIENT_ID && env.DECISIONS_ACCESS_CLIENT_SECRET);
}

/**
 * The Access service token headers.
 * @param {Record<string, string | undefined>} [env]
 */
export function decisionsHeaders(env = process.env) {
  return {
    'CF-Access-Client-Id': env.DECISIONS_ACCESS_CLIENT_ID ?? '',
    'CF-Access-Client-Secret': env.DECISIONS_ACCESS_CLIENT_SECRET ?? '',
  };
}

export class DecisionsError extends Error {
  /** @param {string} message @param {number} status */
  constructor(message, status) {
    super(message);
    this.name = 'DecisionsError';
    this.status = status;
  }
}

/**
 * One request to the Worker. Never follows a redirect: Access answers a refused or missing token with a redirect to
 * its login page, which is a failure here, not a page to read.
 *
 * @param {string} path  e.g. /decisions/api/journal/published
 * @param {{ method?: string, body?: unknown, env?: Record<string, string | undefined>, fetchFn?: typeof fetch, timeoutMs?: number }} [options]
 * @returns {Promise<Response>}
 */
export async function decisionsFetch(path, { method = 'GET', body, env = process.env, fetchFn = fetch, timeoutMs = 20_000 } = {}) {
  if (!decisionsConfigured(env)) throw new DecisionsError('ScanArt Control Centre is not configured (DECISIONS_URL and its Access service token)', 0);
  return fetchFn(`${String(env.DECISIONS_URL).replace(/\/+$/, '')}${path}`, {
    method,
    cache: 'no-store',
    redirect: 'manual',
    headers: { ...decisionsHeaders(env), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
}

/** Is this a JSON answer from the Worker itself (not Access's login page)? */
export function isJson(res) {
  return (res.headers.get('content-type') || '').includes('application/json');
}

/**
 * A JSON answer, or a DecisionsError that says what went wrong (refused token, not found, not JSON).
 * @returns {Promise<any>}
 */
export async function decisionsJson(path, options = {}) {
  const res = await decisionsFetch(path, options);
  if (res.status >= 300 && res.status < 400) throw new DecisionsError(`${path}: Access refused the shop's service token (${res.status} redirect)`, res.status);
  if (!isJson(res)) throw new DecisionsError(`${path}: answered ${res.status} without JSON (is the shop's token admitted?)`, res.status);
  const data = await res.json();
  if (!res.ok) throw new DecisionsError(`${path}: ${res.status}${data?.error ? ` ${data.error}` : ''}`, res.status);
  return data;
}

/** Every PUBLISHED article, for the build (scripts/sync-articles.mjs). */
export async function fetchPublishedArticles(options = {}) {
  const data = await decisionsJson('/decisions/api/journal/published', options);
  if (!Array.isArray(data?.articles)) throw new DecisionsError('/decisions/api/journal/published: no articles list in the answer', 200);
  return data.articles;
}

/** The Inspire page's shown scenes, in the page's order, for the build (scripts/sync-articles.mjs). */
export async function fetchPublishedScenes(options = {}) {
  const data = await decisionsJson('/decisions/api/inspire/published', options);
  if (!Array.isArray(data?.scenes)) throw new DecisionsError('/decisions/api/inspire/published: no scenes list in the answer', 200);
  return data.scenes;
}

/** The media route for one Inspire scene's image. */
export function inspireMediaPath(id) {
  return `/decisions/api/inspire/media?id=${encodeURIComponent(id)}`;
}

/** The media route for one file; with a share token for a draft's image. */
export function mediaPath(id, token) {
  return `/decisions/api/journal/media?id=${encodeURIComponent(id)}${token ? `&token=${encodeURIComponent(token)}` : ''}`;
}

/** The stable file name a hero from the app's R2 is kept under in public/notion-data/heroes. */
export function mediaHeroName(baseName, id, contentType) {
  const ext = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/avif': '.avif' }[String(contentType || '').split(';')[0].trim()] || '.jpg';
  return `${baseName}-${id}${ext}`;
}
