import { MEDIA_ID, SHARE_TOKEN, decisionsFetch, mediaPath } from '@/lib/decisions-client.mjs';

/**
 * Same-origin proxy for a preview draft's image kept in the app's R2
 * (T-0639 phase 4). The Worker serves it only for the article behind a
 * readable share, so the share token goes along; the shop's Access token is
 * added here, server side. Never cached: a revoked share must stop showing it.
 */
const noStore = { 'Cache-Control': 'private, no-store' };

export async function GET(request: Request): Promise<Response> {
  const params = new URL(request.url).searchParams;
  const token = params.get('token') ?? '';
  const id = params.get('id') ?? '';
  if (!SHARE_TOKEN.test(token) || !MEDIA_ID.test(id)) {
    return new Response('Not found', { status: 404, headers: noStore });
  }
  let res: Response;
  try {
    res = await decisionsFetch(mediaPath(id, token));
  } catch {
    return new Response('Unavailable', { status: 502, headers: noStore });
  }
  const type = (res.headers.get('content-type') ?? '').split(';')[0].trim();
  if (!res.ok || !type.startsWith('image/') || !res.body) {
    return new Response('Not found', { status: 404, headers: noStore });
  }
  return new Response(res.body, {
    headers: { ...noStore, 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' },
  });
}
