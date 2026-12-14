import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

// What checkout charges, print by print, is the same before and after T-0639 phase 6 (prices move from socialagent's
// Costs page to ScanArt Control Centre). Checkout prices a line with getProductPrice + getFramePrice (lib/server/order.ts),
// from the compiled lists with config/generated-prices.ts laid over them. That file is the only way a price reaches the
// shop, before and after: the app's Publish opens a pull request with it, as socialagent's committed it.
//
// The snapshot (__fixtures__/checkout-prices.json) was taken from main before the move. Two checks against it:
//   1. this build charges exactly the snapshot (nothing in the move changed a price);
//   2. with generated-prices.ts replaced by the file the app's Publish writes from the prices imported from socialagent on
//      11 Dec (__fixtures__/generated-prices.from-decisions.ts, rendered by datamachine-reports server/decisions/pricing.mjs,
//      whose own test renders the same bytes from the same rows), checkout still charges exactly the snapshot: the first
//      Publish from the app changes no price.
// UPDATE_CHECKOUT_SNAPSHOT=1 rewrites the snapshot; only ever on main, before a deliberate price change, never to make this pass.

const DIR = path.join(__dirname, '__fixtures__');
const SNAPSHOT = path.join(DIR, 'checkout-prices.json');
const CURRENCIES = ['GBP', 'USD', 'NOK', 'DKK', 'SEK', 'EUR'] as const;
const EURO = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES'];

type Table = Record<string, Record<string, { print: number[]; frame: number[] }>>;

/** Every live print, every size it sells: the six currencies, then the euro price in each euro country; the same for a frame. */
async function checkoutTable(): Promise<Table> {
  const { getAllProducts } = await import('@/lib/products');
  const { getProductPrice } = await import('@/lib/pricing');
  const { getFramePrice } = await import('@/config/frame');
  const table: Table = {};
  for (const product of await getAllProducts()) {
    table[product.slug] = {};
    for (const size of Object.keys(product.sizes ?? {}).sort()) {
      const print = [...CURRENCIES.map(c => getProductPrice(product, size, c)), ...EURO.map(country => getProductPrice(product, size, 'EUR', country))];
      const frame = [...CURRENCIES.map(c => getFramePrice('wood', size, c)), ...EURO.map(country => getFramePrice('wood', size, 'EUR', country))];
      table[product.slug][size] = { print, frame };
    }
  }
  return table;
}

afterEach(() => {
  vi.doUnmock('@/config/generated-prices');
  vi.resetModules();
});

describe('checkout prices across the move to ScanArt Control Centre (T-0639 phase 6)', () => {
  it('this build charges exactly what main charged before the move', async () => {
    vi.resetModules();
    const table = await checkoutTable();
    const { PUBLISHED_AT } = await import('@/config/generated-prices');
    if (process.env.UPDATE_CHECKOUT_SNAPSHOT === '1') fs.writeFileSync(SNAPSHOT, JSON.stringify({ publishedAt: PUBLISHED_AT, table }) + '\n');
    const before = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) as { publishedAt: string; table: Table };
    // A later Publish (a pull request from the app with new prices) is a deliberate change: this check is for the move.
    if (PUBLISHED_AT !== before.publishedAt) return;
    expect(Object.keys(table).length).toBeGreaterThan(40);
    expect(table).toEqual(before.table);
  });

  it('the file the app publishes from the imported prices changes no price checkout charges', async () => {
    vi.resetModules();
    const published = await import('./__fixtures__/generated-prices.from-decisions');
    vi.doMock('@/config/generated-prices', () => published);
    const live = await import('@/config/generated-prices');
    expect(live.PUBLISHED_ARTWORK).toEqual(published.PUBLISHED_ARTWORK);
    expect(Object.keys(live.PUBLISHED_ARTWORK)).toContain('Entry');
    const table = await checkoutTable();
    const before = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) as { table: Table };
    expect(table).toEqual(before.table);
  });

  it('would notice a changed price (the check is not blind)', async () => {
    vi.resetModules();
    const published = await import('./__fixtures__/generated-prices.from-decisions');
    const changed = { ...published, PUBLISHED_ARTWORK: { ...published.PUBLISHED_ARTWORK, Premium: { ...published.PUBLISHED_ARTWORK.Premium, A3: { ...published.PUBLISHED_ARTWORK.Premium.A3, GBP: 51 } } } };
    vi.doMock('@/config/generated-prices', () => changed);
    const table = await checkoutTable();
    const before = JSON.parse(fs.readFileSync(SNAPSHOT, 'utf8')) as { table: Table };
    expect(table).not.toEqual(before.table);
  });
});
