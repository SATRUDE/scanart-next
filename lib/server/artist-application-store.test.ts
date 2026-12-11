import { describe, expect, it, vi } from 'vitest';
import type { ArtistApplication } from '@/lib/artist-application';
import { applicationBody, recordApplication } from './artist-application-store';

const env = { DECISIONS_URL: 'https://decisions.test', DECISIONS_ACCESS_CLIENT_ID: 'id.access', DECISIONS_ACCESS_CLIENT_SECRET: 'secret' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const good: ArtistApplication = {
  name: 'Kari Nordmann', basedIn: 'Bergen', styleNote: 'Gouache fjords.', whyFit: 'Nordic light.',
  email: 'kari@example.com', website: 'kari.example', offering: 'Prints', keepOnFile: true,
};

describe('recording an application in ScanArt Control Centre (T-0639 phase 5)', () => {
  it('posts it once to the app with the shop token, the offering and keep-on-file as fields', async () => {
    const fetchFn = vi.fn().mockResolvedValue(json({ ok: true, id: 'c1', duplicate: false }, 201));
    expect(await recordApplication(good, 'no', { env, fetchFn })).toBe(true);
    expect(fetchFn).toHaveBeenCalledTimes(1);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('https://decisions.test/decisions/api/applications');
    expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
    expect(init.headers).toMatchObject({ 'CF-Access-Client-Id': 'id.access', 'CF-Access-Client-Secret': 'secret' });
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ name: 'Kari Nordmann', offering: 'Prints', keepOnFile: true, locale: 'no', website: 'kari.example', instagram: null });
    expect(body.submissionId).toMatch(/^[a-f0-9]{32}$/);
  });

  it('tries once more after a 5xx or a network error, with the same submission id, so a retry is never a second row', async () => {
    const fetchFn = vi.fn().mockResolvedValueOnce(json({ error: 'busy' }, 503)).mockResolvedValueOnce(json({ ok: true, id: 'c1', duplicate: true }));
    expect(await recordApplication(good, 'en', { env, fetchFn })).toBe(true);
    expect(fetchFn).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetchFn.mock.calls[0][1].body).submissionId).toBe(JSON.parse(fetchFn.mock.calls[1][1].body).submissionId);
    const failing = vi.fn().mockRejectedValue(new Error('offline'));
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await recordApplication(good, 'en', { env, fetchFn: failing })).toBe(false);
    expect(failing).toHaveBeenCalledTimes(2);
    quiet.mockRestore();
  });

  it('never throws, and gives up at once on a refused token (Access redirects) or a refused application', async () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const redirect = vi.fn().mockResolvedValue(new Response(null, { status: 302, headers: { location: 'https://login' } }));
    expect(await recordApplication(good, 'en', { env, fetchFn: redirect })).toBe(false);
    expect(redirect).toHaveBeenCalledTimes(1);
    const refused = vi.fn().mockResolvedValue(json({ error: 'Not stored' }, 400));
    expect(await recordApplication(good, 'en', { env, fetchFn: refused })).toBe(false);
    expect(refused).toHaveBeenCalledTimes(1);
    const unset = vi.fn();
    expect(await recordApplication(good, 'en', { env: {}, fetchFn: unset })).toBe(false);
    expect(unset).not.toHaveBeenCalled();
    quiet.mockRestore();
  });

  it('sends what the applicant typed, nothing invented', () => {
    const b = applicationBody({ ...good, website: undefined, instagram: '@kari' }, 'en', 'x'.repeat(32));
    expect(b).toEqual({ submissionId: 'x'.repeat(32), name: 'Kari Nordmann', basedIn: 'Bergen', styleNote: 'Gouache fjords.', whyFit: 'Nordic light.',
      email: 'kari@example.com', website: null, instagram: '@kari', offering: 'Prints', keepOnFile: true, locale: 'en' });
  });
});
