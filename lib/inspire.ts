import fs from 'fs/promises';
import path from 'path';
import { shopScenes } from '@/lib/shop-scenes';
import { featuresWithdrawnPrint } from '@/lib/withdrawn';

// The Inspire wall: styled room scenes, each tagged with the prints in it.
// They live in ScanArt Control Centre (Mark, 11 Dec 2026; until then
// socialagent's Inspiration page). The build syncs the shown ones into
// public/notion-data/inspire.json via scripts/sync-articles.mjs, over the
// shop's Decisions token; the committed file doubles as the fallback snapshot
// for a local build without that token.
//
// To change or withdraw a scene: ask Dot or Claude in chat to change it in
// ScanArt Control Centre (inspire_list, inspire_tag, inspire_untag, ...; only
// after Mark's yes), and the shop shows it after its next build. A scene with
// no prints tagged is never shown: untagging every print is how a scene comes
// down when an artist withdraws (2026-10-08). The filter below keeps that
// rule here as well.

export interface InspireScene {
  image: string;
  alt: string;
  /** Product slugs featured in the scene, in display order. */
  slugs: string[];
  width: number;
  height: number;
}

export async function getInspireScenes(): Promise<InspireScene[]> {
  const filePath = path.join(process.cwd(), 'public', 'notion-data', 'inspire.json');
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    const scenes: InspireScene[] = JSON.parse(data);
    // A scene showing withdrawn work is dropped whole: the picture still shows it.
    return scenes.filter(s => s.image && s.slugs.length > 0 && !featuresWithdrawnPrint(s.slugs)).map(s => {
      // Do not replace a multi-print composition with a single-print scene.
      const latest = s.slugs.length === 1 ? shopScenes[s.slugs[0]] : undefined;
      return latest ? { ...s, ...latest } : s;
    });
  } catch {
    return [];
  }
}
