import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GET, POST } from './route';

// No network calls: every fetch this route makes to ScanArt Control Centre is stubbed.
const originalEnv = { ...process.env };
const TOKEN = 'A'.repeat(32);
const UPSTREAM = 'https://decisions.test/decisions/api/journal/preview/comments';

function jsonResponse(body: unknown, init: { status?: number } = {}) {
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers: { 'content-type': 'application/json' },
  });
}

beforeEach(() => {
  process.env.DECISIONS_URL = 'https://decisions.test/';
  process.env.DECISIONS_ACCESS_CLIENT_ID = 'id.access';
  process.env.DECISIONS_ACCESS_CLIENT_SECRET = 'secret';
});

afterEach(() => {
  vi.restoreAllMocks();
  process.env = { ...originalEnv };
});

describe('GET /api/preview-comments', () => {
  it('rejects a request with no token', async () => {
    const res = await GET(new Request('http://localhost/api/preview-comments'));
    expect(res.status).toBe(400);
  });

  it('answers 404 for a malformed token without asking upstream', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    const res = await GET(new Request('http://localhost/api/preview-comments?token=abc123'));
    expect(res.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('proxies to the app comments route for that token, with the shop token', async () => {
    const comments = { comments: [{ id: 'c1', blockIndex: 0, quote: '', name: 'Mark', comment: 'Nice line.', createdAt: '2026-12-11T10:00:00.000Z' }] };
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse(comments));

    const res = await GET(new Request(`http://localhost/api/preview-comments?token=${TOKEN}`));

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${UPSTREAM}?token=${TOKEN}`);
    expect(init).toMatchObject({ cache: 'no-store', redirect: 'manual' });
    expect((init as RequestInit).headers).toMatchObject({ 'CF-Access-Client-Id': 'id.access', 'CF-Access-Client-Secret': 'secret' });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(comments);
  });

  it('turns an upstream 404 into a 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({ error: 'Not found.' }, { status: 404 }));
    const res = await GET(new Request(`http://localhost/api/preview-comments?token=${TOKEN}`));
    expect(res.status).toBe(404);
  });

  it('turns a refused token (an Access redirect) into a 502', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 302, headers: { location: 'https://x.cloudflareaccess.com/login' } }));
    const res = await GET(new Request(`http://localhost/api/preview-comments?token=${TOKEN}`));
    expect(res.status).toBe(502);
  });

  it('answers 502 when the app is not configured', async () => {
    delete process.env.DECISIONS_URL;
    const res = await GET(new Request(`http://localhost/api/preview-comments?token=${TOKEN}`));
    expect(res.status).toBe(502);
  });
});

describe('POST /api/preview-comments', () => {
  const validBody = { token: TOKEN, blockIndex: 2, quote: 'a line', name: 'Mark', comment: 'Nice paragraph.' };
  const post = (body: unknown) =>
    POST(new Request('http://localhost/api/preview-comments', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }));

  it('rejects invalid JSON', async () => {
    expect((await post('{not json')).status).toBe(400);
  });

  it('rejects a request with no token', async () => {
    const rest: Record<string, unknown> = { ...validBody };
    delete rest.token;
    expect((await post(rest)).status).toBe(400);
  });

  it.each([
    { ...validBody, name: '' },
    { ...validBody, comment: '   ' },
    { ...validBody, blockIndex: 'two' },
  ])('rejects an incomplete payload %#', async (body) => {
    expect((await post(body)).status).toBe(400);
  });

  it('forwards a valid comment to the app, token in the body', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      jsonResponse({ comment: { id: 'c1', createdAt: '2026-12-11T10:00:00.000Z' } }, { status: 201 })
    );

    const res = await post(validBody);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(UPSTREAM);
    expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
    expect(JSON.parse((init as RequestInit).body as string)).toEqual({
      token: TOKEN,
      blockIndex: 2,
      quote: 'a line',
      name: 'Mark',
      comment: 'Nice paragraph.',
    });
    expect(res.status).toBe(201);
  });

  it('trims the name and comment before forwarding', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({ comment: { id: 'c1' } }, { status: 201 }));
    await post({ ...validBody, name: '  Mark  ', comment: '  Nice.  ' });
    const sent = JSON.parse((fetchMock.mock.calls[0][1] as RequestInit).body as string);
    expect(sent.name).toBe('Mark');
    expect(sent.comment).toBe('Nice.');
  });

  it('passes a 429 through with its reason', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({ error: 'That is a lot of comments at once. Try again in a minute.' }, { status: 429 }));
    const res = await post(validBody);
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ error: 'That is a lot of comments at once. Try again in a minute.' });
  });

  it('turns an upstream 404 into a 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({ error: 'Not found.' }, { status: 404 }));
    expect((await post(validBody)).status).toBe(404);
  });
});
