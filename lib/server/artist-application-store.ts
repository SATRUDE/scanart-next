import { randomUUID } from 'node:crypto';
import type { ArtistApplication } from '@/lib/artist-application';
import { decisionsConfigured, decisionsFetch, isJson } from '@/lib/decisions-client.mjs';

/**
 * Recording an application in ScanArt Control Centre (the scanart-analytics
 * Worker, "Decisions"), where Mark answers it. T-0639 phase 5, 11 Dec 2026:
 * applications moved out of socialagent, so the shop no longer writes
 * socialagent's Neon "ScoutedArtist" and "ArtistApplication" tables.
 *
 * One POST to /decisions/api/applications with the shop's own Access service
 * token (lib/decisions-client.mjs; the Worker admits it on exactly that route
 * for writing, and it can't read applications back). The app keeps the
 * submission as sent, with the offering and keepOnFile as real fields, shows
 * it to Mark on Today, and treats the applicant as already seen by the scouts.
 *
 * `submissionId` makes a retry safe: the app stores one row per id, so a
 * second attempt after a timeout never makes a second application.
 *
 * Never throws: an applicant has done their part, and the app having a bad
 * minute must not become an error on their screen or lose the Slack message.
 */
export function applicationBody(a: ArtistApplication, locale: 'en' | 'no', submissionId: string) {
  return {
    submissionId,
    name: a.name,
    basedIn: a.basedIn,
    styleNote: a.styleNote,
    whyFit: a.whyFit,
    email: a.email,
    website: a.website ?? null,
    instagram: a.instagram ?? null,
    offering: a.offering,
    keepOnFile: a.keepOnFile,
    locale,
  };
}

type Env = Record<string, string | undefined>;

export async function recordApplication(
  a: ArtistApplication,
  locale: 'en' | 'no' = 'en',
  { env = process.env as Env, fetchFn = fetch }: { env?: Env; fetchFn?: typeof fetch } = {},
): Promise<boolean> {
  if (!decisionsConfigured(env)) {
    console.error('[artist-application] ScanArt Control Centre is not configured: the application went to Slack only');
    return false;
  }
  const body = applicationBody(a, locale, randomUUID().replace(/-/g, ''));
  // Twice at most: once more after a network error or a 5xx, with the same id.
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await decisionsFetch('/decisions/api/applications', { method: 'POST', body, env, fetchFn, timeoutMs: 10_000 });
      if ((res.status === 200 || res.status === 201) && isJson(res)) return true;
      if (res.status < 500) {
        // A refused token (Access answers with a redirect) or a refused application: trying again won't help.
        console.error(`[artist-application] the app did not store the application (${res.status})`);
        return false;
      }
    } catch (error) {
      if (attempt === 2) console.error('[artist-application] could not reach the app:', error);
    }
  }
  return false;
}
