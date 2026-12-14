import { NextResponse } from 'next/server';
import { SHARE_TOKEN, decisionsFetch, isJson } from '@/lib/decisions-client.mjs';

/**
 * Same-origin proxy for a preview draft's comments, so ReaderComments (the
 * browser) never talks to ScanArt Control Centre directly: no CORS setup
 * needed there, and the shop's Access service token stays server side. The
 * shop is the only caller of the app's comment routes (T-0639 phase 4; they
 * were socialagent's /api/journal/preview/<token>/comments).
 */
const PATH = '/decisions/api/journal/preview/comments';

/** Upstream status to ours: 404 and 429 (with its error) pass through, the
 *  rest is a 502. */
async function failure(res: Response): Promise<NextResponse> {
  if (res.status === 404) return NextResponse.json({ error: 'not-found' }, { status: 404 });
  if (res.status === 429) {
    const data = isJson(res) ? await res.json().catch(() => null) : null;
    return NextResponse.json({ error: data?.error ?? 'Too many comments. Try again in a minute.' }, { status: 429 });
  }
  if (res.status === 400) return NextResponse.json({ error: 'invalid-payload' }, { status: 400 });
  return NextResponse.json({ error: 'upstream' }, { status: 502 });
}

export async function GET(request: Request): Promise<NextResponse> {
  const token = new URL(request.url).searchParams.get('token');
  if (!token) {
    return NextResponse.json({ error: 'missing-token' }, { status: 400 });
  }
  if (!SHARE_TOKEN.test(token)) {
    return NextResponse.json({ error: 'not-found' }, { status: 404 });
  }

  let res: Response;
  try {
    res = await decisionsFetch(`${PATH}?token=${encodeURIComponent(token)}`);
  } catch {
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }
  if (!res.ok || !isJson(res)) return failure(res);
  return NextResponse.json(await res.json());
}

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad-json' }, { status: 400 });
  }

  const { token, blockIndex, quote, name, comment } = (body ?? {}) as Record<string, unknown>;
  if (typeof token !== 'string' || !token) {
    return NextResponse.json({ error: 'missing-token' }, { status: 400 });
  }
  if (
    typeof blockIndex !== 'number' ||
    typeof name !== 'string' ||
    !name.trim() ||
    typeof comment !== 'string' ||
    !comment.trim()
  ) {
    return NextResponse.json({ error: 'invalid-payload' }, { status: 400 });
  }
  if (!SHARE_TOKEN.test(token)) {
    return NextResponse.json({ error: 'not-found' }, { status: 404 });
  }

  let res: Response;
  try {
    res = await decisionsFetch(PATH, {
      method: 'POST',
      body: {
        token,
        blockIndex,
        quote: typeof quote === 'string' ? quote : '',
        name: name.trim(),
        comment: comment.trim(),
      },
    });
  } catch {
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }
  if (!res.ok || !isJson(res)) return failure(res);
  return NextResponse.json(await res.json(), { status: res.status === 201 ? 201 : 200 });
}
