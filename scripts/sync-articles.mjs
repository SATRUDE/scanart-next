// Sync journal articles from ScanArt Control Centre (the scanart-analytics
// Worker, "Decisions") into public/notion-data/ at build time. Since T-0639
// phase 4 (11 Dec 2026) the journal lives there: Dot and Claude write it
// through the app's tools, and the publisher flips a scheduled article to
// PUBLISHED and calls this project's deploy hook, which runs this script.
// Until then it was socialagent's Neon "Article" table (2026-08-05 to
// 2026-12-11). Bodies are markdown and are converted here into the block JSON
// shape the NotionBlockRenderer already consumes.
//
// Caching: published pages are static, built from this snapshot. Nothing on a
// published page calls the Worker per request; a new or edited article reaches
// the site with the next build (the publisher's deploy hook, or a redeploy).
//
// Only PUBLISHED rows come over (the Worker's route returns nothing else): a
// draft never gets a block file or an articles.json entry. A reader previewing
// a draft hits /preview/[token], which asks the Worker for that one draft at
// request time; nothing about that route goes through this snapshot.
//
// Env: DECISIONS_URL, DECISIONS_ACCESS_CLIENT_ID, DECISIONS_ACCESS_CLIENT_SECRET
// (the shop's Access service token). Absent locally: the committed snapshot is
// kept. Absent on a production build: fail, a stale snapshot would 404 newer
// articles.
//
// The inspiration wall (InspireScene) is still read from socialagent's Neon
// with ARTICLES_DATABASE_URL until it moves (T-0639 phase 6).
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';
// The converter lives in lib/markdown-blocks.ts so the preview route can also
// convert a draft's body at request time with the exact same output. This
// script stays plain-`node`-runnable, so it reaches that TypeScript module
// through a small transpile-on-the-fly shim; see the shim for why.
import { markdownToBlocks } from './markdown-blocks-shim.mjs';
import { isPublished } from './lib/published.mjs';
import {
  MEDIA_REF,
  decisionsConfigured,
  decisionsFetch,
  fetchPublishedArticles,
  mediaHeroName,
  mediaPath,
} from '../lib/decisions-client.mjs';

const production = process.env.VERCEL_ENV === 'production';
const OUT_DIR = path.join(process.cwd(), 'public', 'notion-data');
const HEROES_DIR = path.join(OUT_DIR, 'heroes');
const keptHeroFiles = new Set();

// --- images ----------------------------------------------------------------

// Google Images credits the host that serves the file, and article heroes and
// inspire scenes have been serving from the Blob store's domain, so the
// gallery-wall image queries we surface for never credit our site. Localise
// every remote image at sync time: download once into public (content-hashed
// per source URL so a changed image re-downloads), rewrite the path, and on
// any failure keep the remote URL so a flaky fetch can never break a build.
await fs.mkdir(HEROES_DIR, { recursive: true });

const localiseImage = async (url, baseName) => {
  if (!url || !url.startsWith('http')) return url;
  try {
    const hash = crypto.createHash('sha256').update(url).digest('hex').slice(0, 8);
    const extMatch = new URL(url).pathname.match(/\.(jpe?g|png|webp|avif)$/i);
    const ext = extMatch ? extMatch[0].toLowerCase() : '.jpg';
    const file = `${baseName}-${hash}${ext}`;
    const target = path.join(HEROES_DIR, file);
    keptHeroFiles.add(file);
    try {
      await fs.access(target);
    } catch {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`fetch ${res.status}`);
      await fs.writeFile(target, Buffer.from(await res.arrayBuffer()));
    }
    return `/notion-data/heroes/${file}`;
  } catch (err) {
    console.warn(`[sync-articles] keeping remote image for ${baseName}: ${err.message}`);
    return url;
  }
};

// A hero kept in the app's R2 ("media:a-..."): downloaded once through the
// Worker's media route with the shop's token, under a stable name (slug plus
// the media id, so a new image is a new file). Unlike a remote URL there is no
// public address to fall back to, so a failed download fails the build rather
// than shipping an article with a broken hero.
const localiseMedia = async (ref, baseName) => {
  const id = MEDIA_REF.exec(ref)[1];
  const existing = (await fs.readdir(HEROES_DIR)).find((f) => f.startsWith(`${baseName}-${id}.`));
  if (existing) {
    keptHeroFiles.add(existing);
    return `/notion-data/heroes/${existing}`;
  }
  const res = await decisionsFetch(mediaPath(id), { timeoutMs: 60_000 });
  const type = res.headers.get('content-type') || '';
  if (!res.ok || !type.startsWith('image/')) throw new Error(`[sync-articles] could not download ${ref} for ${baseName}: ${res.status} ${type}`);
  const file = mediaHeroName(baseName, id, type);
  await fs.writeFile(path.join(HEROES_DIR, file), Buffer.from(await res.arrayBuffer()));
  keptHeroFiles.add(file);
  return `/notion-data/heroes/${file}`;
};

// --- articles ----------------------------------------------------------------

const syncArticles = async () => {
  if (!decisionsConfigured()) {
    if (production) {
      console.error('[sync-articles] DECISIONS_URL, DECISIONS_ACCESS_CLIENT_ID and DECISIONS_ACCESS_CLIENT_SECRET are required for a production build. Refusing to ship the committed fallback snapshot.');
      process.exit(1);
    }
    console.warn('[sync-articles] ScanArt Control Centre not configured; keeping the committed articles snapshot.');
    return false;
  }

  // The Worker answers PUBLISHED articles only; the filter is a second guard.
  const rows = (await fetchPublishedArticles()).filter((r) => isPublished({ status: r.status ?? 'PUBLISHED' }));
  const list = (v) => (Array.isArray(v) ? v : []);

  const articles = rows.map((r) => ({
    id: r.id,
    slug: r.slug ?? '',
    title: r.title,
    excerpt: r.excerpt ?? '',
    published: true,
    featured: Boolean(r.featured),
    image: r.image ?? '',
    author: '',
    category: r.category ?? '',
    tags: list(r.tags),
    relatedArticles: list(r.relatedArticles),
    selectedArtworkIds: list(r.selectedArtworkIds),
    created_time: new Date(r.createdAt).toISOString(),
    last_edited_time: new Date(r.updatedAt).toISOString(),
    // When it actually went live. NOT scheduledAt: that is the intended time,
    // and it disagrees with publishedAt where a piece went out a day late.
    published_time: r.publishedAt ? new Date(r.publishedAt).toISOString() : null,
  }));

  for (const a of articles) {
    a.image = MEDIA_REF.test(a.image)
      ? await localiseMedia(a.image, a.slug || a.id)
      : await localiseImage(a.image, a.slug || a.id);
  }

  await fs.mkdir(OUT_DIR, { recursive: true });

  // Drop every existing per-article block file (Notion page ids, previous
  // runs' ids) before rewriting: a removed row, or a row that dropped out of
  // PUBLISHED, simply has nothing recreated for it below, so it disappears
  // instead of lingering. The previous articles.json names the ids whatever
  // their shape.
  let previous = [];
  try {
    previous = JSON.parse(await fs.readFile(path.join(OUT_DIR, 'articles.json'), 'utf-8')).map((a) => `${a.id}.json`);
  } catch {
    // no previous snapshot
  }
  for (const entry of await fs.readdir(OUT_DIR)) {
    if (previous.includes(entry) || /^[0-9a-f]{8}-[0-9a-f-]{27}\.json$/.test(entry) || /^c[a-z0-9]{20,}\.json$/.test(entry)) {
      await fs.rm(path.join(OUT_DIR, entry));
    }
  }

  await fs.writeFile(path.join(OUT_DIR, 'articles.json'), JSON.stringify(articles, null, 2));
  for (const r of rows) {
    await fs.writeFile(path.join(OUT_DIR, `${r.id}.json`), JSON.stringify(markdownToBlocks(r.body ?? ''), null, 2));
  }

  console.log(`[sync-articles] wrote ${articles.length} published articles from ScanArt Control Centre.`);
  return true;
};

// --- inspire scenes (socialagent's Neon until T-0639 phase 6) -----------------

const syncInspire = async () => {
  const url = process.env.ARTICLES_DATABASE_URL ?? process.env.DATABASE_URL;
  if (!url) {
    if (production) {
      console.error('[sync-articles] ARTICLES_DATABASE_URL is required for a production build (the inspiration wall) but is not set. Refusing to ship the committed fallback snapshot.');
      process.exit(1);
    }
    console.warn('[sync-articles] no database URL set; keeping the committed inspire snapshot.');
    return false;
  }
  const sql = neon(url);
  // The inspiration wall: scenes tagged on the socialagent Inspiration page.
  const sceneRows = await sql`SELECT * FROM "InspireScene" ORDER BY "createdAt" ASC`;
  // A scene with no prints tagged is never shown (lib/inspire.ts), so it is not
  // downloaded into public either: clearing a scene's slugs in socialagent is how
  // a scene is taken down (an artist's withdrawal, 2026-10-08).
  const scenes = sceneRows.map((r) => ({
    image: r.imageUrl,
    alt: r.alt,
    slugs: (() => { try { const v = JSON.parse(r.slugs); return Array.isArray(v) ? v : []; } catch { return []; } })(),
    width: r.width,
    height: r.height,
  })).filter((s) => s.slugs.length > 0);
  for (const [i, s] of scenes.entries()) {
    s.image = await localiseImage(s.image, `inspire-scene-${i + 1}`);
  }
  await fs.writeFile(path.join(OUT_DIR, 'inspire.json'), JSON.stringify(scenes, null, 2));
  console.log(`[sync-articles] wrote ${scenes.length} inspire scenes from Neon.`);
  return true;
};

const articlesDone = await syncArticles();
const inspireDone = await syncInspire();

// Heroes whose source is gone from the data age out rather than pile up. Only
// when both halves ran: a half that kept its committed snapshot still points at
// its files.
if (articlesDone && inspireDone) {
  for (const entry of await fs.readdir(HEROES_DIR)) {
    if (!keptHeroFiles.has(entry)) await fs.rm(path.join(HEROES_DIR, entry));
  }
}
