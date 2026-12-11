import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Checkout's two run-time reads, since T-0639 phase 6, from ScanArt Control Centre (the shop's Access token) instead of
// socialagent's Neon: a discount code (and its redemption) and delivery to one country. The rules are the shop's own and
// unchanged: no answer from the app is no discount, and delivery from the fallback table (charging more, never less).
// The codes here are made up; a real one never goes in this public repository.

const ENV = { DECISIONS_URL: 'https://app.example', DECISIONS_ACCESS_CLIENT_ID: 'id.access', DECISIONS_ACCESS_CLIENT_SECRET: 'secret' };
const calls: { url: string; method: string; body: unknown; headers: Record<string, string> }[] = [];
let answer: (url: string) => Response = () => new Response('{}', { status: 500 });

beforeEach(() => {
  calls.length = 0;
  for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v);
  vi.stubGlobal('fetch', async (u: string, init: RequestInit = {}) => {
    calls.push({ url: String(u), method: init.method || 'GET', body: init.body ? JSON.parse(String(init.body)) : null, headers: init.headers as Record<string, string> });
    return answer(String(u));
  });
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

describe('discount codes from the app', () => {
  it('asks for one code with the shop token and applies the shop\'s own rules', async () => {
    const { lookupDiscountCode } = await import('./discounts');
    answer = () => json({ discount: { code: 'MADE-UP-20', percentage: 20, active: true, expiresAt: null, scope: 'UNFRAMED' } });
    expect(await lookupDiscountCode(' made-up-20 ')).toEqual({ code: 'MADE-UP-20', percentage: 20, scope: 'UNFRAMED' });
    expect(calls[0].url).toBe('https://app.example/decisions/api/shop/discount?code=MADE-UP-20');
    expect(calls[0].headers['CF-Access-Client-Id']).toBe('id.access');
    answer = () => json({ discount: { code: 'OLD', percentage: 20, active: true, expiresAt: '2020-01-01T00:00:00.000Z', scope: 'ALL' } });
    expect(await lookupDiscountCode('OLD')).toBeNull();
    answer = () => json({ discount: null });
    expect(await lookupDiscountCode('NOPE')).toBeNull();
  });

  it('fails closed: a refused token, an error, no network or no settings is no discount', async () => {
    const { lookupDiscountCode } = await import('./discounts');
    answer = () => new Response(null, { status: 302, headers: { location: 'https://login.example' } });
    expect(await lookupDiscountCode('MADE-UP-20')).toBeNull();
    answer = () => json({ error: 'x' }, 500);
    expect(await lookupDiscountCode('MADE-UP-20')).toBeNull();
    answer = () => { throw new Error('offline'); };
    expect(await lookupDiscountCode('MADE-UP-20')).toBeNull();
    vi.stubEnv('DECISIONS_URL', '');
    calls.length = 0;
    expect(await lookupDiscountCode('MADE-UP-20')).toBeNull();
    expect(calls).toEqual([]);
  });

  it('counts a paid order once, by its PaymentIntent, and never throws', async () => {
    const { recordRedemption } = await import('./discounts');
    answer = () => json({ counted: true });
    await recordRedemption('made-up-20', 'pi_123');
    expect(calls[0]).toMatchObject({ url: 'https://app.example/decisions/api/shop/discount/redeemed', method: 'POST', body: { code: 'MADE-UP-20', paymentIntent: 'pi_123' } });
    answer = () => { throw new Error('offline'); };
    await expect(recordRedemption('MADE-UP-20', 'pi_123')).resolves.toBeUndefined();
  });
});

describe('delivery from the app', () => {
  const ROWS = {
    rates: [
      { size: 'A3', frame: 'no-frame', shipCost: 5.51, shipCostAdditional: 1.2, quotedAt: new Date().toISOString() },
      { size: 'A3', frame: 'wood', shipCost: 12.4, shipCostAdditional: null, quotedAt: new Date().toISOString() },
    ],
    overrides: [{ size: 'A3', frame: 'wood', price: 149, currency: 'NOK', priceEur: 12.956522, updatedAt: new Date().toISOString() }],
    perEur: 11.5,
  };

  it('prices from the same rows Neon gave: Gelato\'s rate, and a price set by hand charged as typed', async () => {
    const { quoteDelivery, priceFromCost, roundUp } = await import('./shipping-rates');
    answer = () => json(ROWS);
    expect(await quoteDelivery('NO', 'NOK', [{ size: 'A3', frame: 'black', quantity: 1 }])).toMatchObject({ amount: 149, source: 'set-by-hand' });
    expect(calls[0].url).toBe('https://app.example/decisions/api/shop/delivery?country=NO&currency=NOK');
    expect(await quoteDelivery('NO', 'NOK', [{ size: 'A3', frame: 'no-frame', quantity: 1 }])).toMatchObject({ amount: roundUp(priceFromCost(5.51) * 11.5, 'NOK'), source: 'gelato' });
    // Euro needs no exchange rate.
    answer = () => json({ ...ROWS, overrides: [], perEur: null });
    expect(await quoteDelivery('NO', 'EUR', [{ size: 'A3', frame: 'no-frame', quantity: 1 }])).toMatchObject({ amount: roundUp(priceFromCost(5.51), 'EUR'), source: 'gelato' });
  });

  it('falls back to the table (charging more) when the app does not answer, has no rows, or no exchange rate', async () => {
    const { quoteDelivery } = await import('./shipping-rates');
    for (const a of [() => { throw new Error('offline'); }, () => json({ error: 'x' }, 400), () => json({ rates: [], overrides: [], perEur: 11.5 }), () => json({ ...ROWS, overrides: [], perEur: null })]) {
      answer = a;
      expect((await quoteDelivery('NO', 'NOK', [{ size: 'A3', frame: 'no-frame', quantity: 1 }])).source).toBe('fallback');
    }
    vi.stubEnv('DECISIONS_ACCESS_CLIENT_SECRET', '');
    calls.length = 0;
    expect((await quoteDelivery('NO', 'NOK', [{ size: 'A3', quantity: 1 }])).source).toBe('fallback');
    expect(calls).toEqual([]);
  });
});
