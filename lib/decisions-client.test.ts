import { describe, expect, it, vi } from 'vitest';

import {
  DecisionsError,
  decisionsConfigured,
  fetchPublishedArticles,
  fetchPublishedScenes,
  INSPIRE_MEDIA_REF,
  inspireMediaPath,
  mediaHeroName,
  mediaPath,
  MEDIA_REF,
} from './decisions-client.mjs';
import { previewImage } from './server/journal-preview';

const env = { DECISIONS_URL: 'https://decisions.test/', DECISIONS_ACCESS_CLIENT_ID: 'id.access', DECISIONS_ACCESS_CLIENT_SECRET: 'secret' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

describe('decisions client', () => {
  it('is configured only with all three settings', () => {
    expect(decisionsConfigured(env)).toBe(true);
    expect(decisionsConfigured({ ...env, DECISIONS_ACCESS_CLIENT_SECRET: '' })).toBe(false);
    expect(decisionsConfigured({})).toBe(false);
  });

  it('reads the published articles with the shop token, never following a redirect', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({ at: 'x', articles: [{ id: 'c1', slug: 's' }] }));
    const articles = await fetchPublishedArticles({ env, fetchFn });
    expect(articles).toEqual([{ id: 'c1', slug: 's' }]);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('https://decisions.test/decisions/api/journal/published');
    expect(init).toMatchObject({ method: 'GET', redirect: 'manual', cache: 'no-store' });
    expect(init.headers).toEqual({ 'CF-Access-Client-Id': 'id.access', 'CF-Access-Client-Secret': 'secret' });
  });

  it('reads the shown Inspire scenes with the same token, and names their media route', async () => {
    const scene = { id: 'cs1', image: 'media:i-0123456789ab', alt: 'Vinkveld above a cobalt side table', slugs: ['vinkveld'], width: 1080, height: 1600 };
    const fetchFn = vi.fn().mockResolvedValue(json({ at: 'x', scenes: [scene] }));
    expect(await fetchPublishedScenes({ env, fetchFn })).toEqual([scene]);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('https://decisions.test/decisions/api/inspire/published');
    expect(init.headers).toEqual({ 'CF-Access-Client-Id': 'id.access', 'CF-Access-Client-Secret': 'secret' });
    await expect(fetchPublishedScenes({ env, fetchFn: vi.fn().mockResolvedValue(json({ at: 'x' })) })).rejects.toThrow(/no scenes list/);
    expect(INSPIRE_MEDIA_REF.exec('media:i-0123456789ab')?.[1]).toBe('i-0123456789ab');
    expect(INSPIRE_MEDIA_REF.test('media:a-0123456789ab')).toBe(false);
    expect(inspireMediaPath('i-0123456789ab')).toBe('/decisions/api/inspire/media?id=i-0123456789ab');
  });

  it('says a refused token plainly (Access answers with a redirect)', async () => {
    const fetchFn = vi.fn().mockResolvedValue(new Response(null, { status: 302, headers: { location: 'https://x.cloudflareaccess.com/' } }));
    await expect(fetchPublishedArticles({ env, fetchFn })).rejects.toThrow(/refused the shop's service token/);
  });

  it('fails on an answer that is not JSON, and on a 404 with its reason', async () => {
    await expect(fetchPublishedArticles({ env, fetchFn: vi.fn().mockResolvedValue(new Response('<html>', { status: 200 })) })).rejects.toThrow(/without JSON/);
    const e = await fetchPublishedArticles({ env, fetchFn: vi.fn().mockResolvedValue(json({ error: 'forbidden' }, 404)) }).catch((x) => x);
    expect(e).toBeInstanceOf(DecisionsError);
    expect(e.status).toBe(404);
    expect(e.message).toMatch(/404 forbidden/);
  });

  it('refuses to call at all when not configured', async () => {
    const fetchFn = vi.fn();
    await expect(fetchPublishedArticles({ env: {}, fetchFn })).rejects.toThrow(/not configured/);
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('names media paths and hero files stably', () => {
    expect(MEDIA_REF.exec('media:a-0123456789ab')?.[1]).toBe('a-0123456789ab');
    expect(MEDIA_REF.test('media:m-0123456789ab')).toBe(false);
    expect(mediaPath('a-0123456789ab')).toBe('/decisions/api/journal/media?id=a-0123456789ab');
    expect(mediaPath('a-0123456789ab', 'tok')).toBe('/decisions/api/journal/media?id=a-0123456789ab&token=tok');
    expect(mediaHeroName('art-in-the-nordics', 'a-0123456789ab', 'image/png')).toBe('art-in-the-nordics-a-0123456789ab.png');
    expect(mediaHeroName('x', 'a-0123456789ab', 'image/jpeg; charset=binary')).toBe('x-a-0123456789ab.jpg');
    expect(mediaHeroName('x', 'a-0123456789ab', 'application/octet-stream')).toBe('x-a-0123456789ab.jpg');
  });

  it('shows a draft hero in R2 through the shop proxy, anything else as it is', () => {
    const t = 'T'.repeat(32);
    expect(previewImage('media:a-0123456789ab', t)).toBe(`/api/preview-media?token=${t}&id=a-0123456789ab`);
    expect(previewImage('/images/journal/x.jpg', t)).toBe('/images/journal/x.jpg');
    expect(previewImage('https://upload.wikimedia.org/x.jpg', t)).toBe('https://upload.wikimedia.org/x.jpg');
    expect(previewImage(null, t)).toBe('');
  });
});
