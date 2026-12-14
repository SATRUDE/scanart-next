// The journal preview, from ScanArt Control Centre (T-0639 phase 4; it was
// socialagent's /api/journal/preview routes). Shared by the preview page, which
// fetches the draft itself, and the two same-origin proxies the browser uses
// (app/api/preview-comments for its comments, app/api/preview-media for an
// image kept in the app's R2). Server side only: the shop's Access service
// token never reaches a browser.
import { MEDIA_REF, SHARE_TOKEN, decisionsFetch, isJson } from '@/lib/decisions-client.mjs';

/** The shape GET /decisions/api/journal/preview answers with. `body` is
 *  markdown, private `[note: …]` asides already stripped by the app. */
export interface PreviewArticle {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  body: string;
  updatedAt: string;
  expiresAt: string;
}

/**
 * One draft's preview payload. Never cached (`no-store`): a stale preview
 * would show an editor a version of their own unpublished draft that no longer
 * matches what they just saved, and a revoked link must stop at once. Returns
 * null for a malformed token, a 404 (unknown, expired or revoked) or any other
 * failure: the page has one response to all of them, `notFound()`.
 */
export async function fetchPreviewArticle(token: string): Promise<PreviewArticle | null> {
  if (!SHARE_TOKEN.test(token)) return null;
  try {
    const res = await decisionsFetch(`/decisions/api/journal/preview?token=${encodeURIComponent(token)}`);
    if (!res.ok || !isJson(res)) return null;
    const article = (await res.json()) as PreviewArticle;
    return { ...article, image: previewImage(article.image, token) };
  } catch {
    return null;
  }
}

/** A hero in the app's R2 ("media:a-...") is shown through the shop's own
 *  proxy for this share; anything else (a site path, an https address) as is. */
export function previewImage(image: string | null | undefined, token: string): string {
  const m = MEDIA_REF.exec(String(image ?? ''));
  if (!m) return image ?? '';
  return `/api/preview-media?token=${encodeURIComponent(token)}&id=${m[1]}`;
}
