import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { GET } from './route';

const originalEnv = { ...process.env };
const TOKEN = 'b'.repeat(32);
const ID = 'a-0123456789ab';

beforeEach(() => {
  process.env.DECISIONS_URL = 'https://decisions.test';
  process.env.DECISIONS_ACCESS_CLIENT_ID = 'id.access';
  process.env.DECISIONS_ACCESS_CLIENT_SECRET = 'secret';
});

afterEach(() => {
  vi.restoreAllMocks();
  process.env = { ...originalEnv };
});

const get = (q: string) => GET(new Request(`http://localhost/api/preview-media?${q}`));

describe('GET /api/preview-media', () => {
  it.each([`token=${TOKEN}&id=bad`, `token=short&id=${ID}`, `id=${ID}`])('answers 404 for %s without asking upstream', async (q) => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');
    expect((await get(q)).status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('streams the image from the app with the share token and the shop token', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(new Uint8Array([0xff, 0xd8, 0xff]), { headers: { 'content-type': 'image/jpeg' } })
    );
    const res = await get(`token=${TOKEN}&id=${ID}`);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`https://decisions.test/decisions/api/journal/media?id=${ID}&token=${TOKEN}`);
    expect((init as RequestInit).headers).toMatchObject({ 'CF-Access-Client-Id': 'id.access' });
    expect(res.status).toBe(200);
    expect(res.headers.get('content-type')).toBe('image/jpeg');
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(new Uint8Array([0xff, 0xd8, 0xff]));
  });

  it('refuses anything that is not an image', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('<html>', { headers: { 'content-type': 'text/html' } }));
    expect((await get(`token=${TOKEN}&id=${ID}`)).status).toBe(404);
  });

  it('answers 404 when the app does', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('Not found', { status: 404 }));
    expect((await get(`token=${TOKEN}&id=${ID}`)).status).toBe(404);
  });
});
