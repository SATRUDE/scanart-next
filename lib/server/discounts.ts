import { decisionsConfigured, decisionsJson } from '@/lib/decisions-client.mjs';

// Discount codes live in ScanArt Control Centre (the scanart-analytics Worker,
// D1 shop_discount_codes) since T-0639 phase 6; before that, in socialagent's
// Neon "DiscountCode" table, and before that in the DISCOUNT_CODES env var,
// which could never say how often a code had actually been paid with.
//
// Read at the moment a buyer applies a code or pays, exactly as the Neon read
// was, over the shop's own Access service token (lib/decisions-client.mjs),
// which the app admits on one code at a time: it can't list codes.
//
// Failing closed is the rule throughout: the app unreachable, no row, an expired or
// switched-off code, all mean no discount. A checkout that charges full price
// when the store is unreachable is a bad afternoon; one that gives money away
// is a bad quarter.

/**
 * What a code's percentage applies to. ALL is the original behaviour (print and
 * frame) and is what any row without a scope means, so a code created before
 * the column existed is unchanged. UNFRAMED discounts only lines with no frame:
 * framed prints carry a thin margin, so a sale leaves them at full price.
 */
export type DiscountScope = 'ALL' | 'UNFRAMED';

export interface Discount {
  code: string;
  percentage: number;
  scope: DiscountScope;
}

export interface DiscountRow {
  code: string;
  percentage: number;
  active: boolean;
  expiresAt: string | Date | null;
  /** Absent before the scope migration ran; absent or unknown means ALL. */
  scope?: string | null;
}

/** Injected so the maths can be tested without a database. */
export type DiscountLookup = (code: string) => Promise<Discount | null>;

/** Buyers type codes in any case and with stray spaces; the store is upper-case. */
export function normaliseCode(raw: string): string | null {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toUpperCase();
  if (!code || code.length > 40) return null;
  return code;
}

/**
 * Decide whether a row from the store is usable right now. Pure, so the two
 * ways a code can be dead (switched off, expired) are covered by tests rather
 * than by hoping the SQL was right.
 */
export function selectValidDiscount(row: DiscountRow | undefined | null, now: Date): Discount | null {
  if (!row) return null;
  if (!row.active) return null;
  if (row.expiresAt && new Date(row.expiresAt).getTime() <= now.getTime()) return null;
  const percentage = Number(row.percentage);
  if (!Number.isFinite(percentage) || percentage <= 0 || percentage > 100) return null;
  // Anything but the exact word UNFRAMED is the old behaviour. The narrower
  // scope has to be asked for by name; it can never be reached by a typo.
  const scope: DiscountScope = row.scope === 'UNFRAMED' ? 'UNFRAMED' : 'ALL';
  return { code: row.code, percentage, scope };
}

// A buyer is waiting: a slow answer is no discount, never a stuck checkout.
const LOOKUP_TIMEOUT_MS = 5_000;

/** Look a code up in the app. Any failure means no discount, never a throw. */
export const lookupDiscountCode: DiscountLookup = async code => {
  const normalised = normaliseCode(code);
  if (!normalised || !decisionsConfigured()) return null;

  try {
    const data = (await decisionsJson(`/decisions/api/shop/discount?code=${encodeURIComponent(normalised)}`, {
      timeoutMs: LOOKUP_TIMEOUT_MS,
    })) as { discount?: DiscountRow | null };
    return selectValidDiscount(data?.discount ?? null, new Date());
  } catch (error) {
    console.error('[discounts] lookup failed, treating as no discount:', error);
    return null;
  }
};

/**
 * Count a code as redeemed. Called from the Stripe webhook on a completed
 * payment, so the number means paid orders and never attempts. Keyed by the
 * PaymentIntent, so a webhook Stripe sends again is not counted twice. A
 * failure here must not fail the webhook: the order matters, the counter does not.
 */
export async function recordRedemption(code: string, paymentIntent: string): Promise<void> {
  const normalised = normaliseCode(code);
  if (!normalised || !paymentIntent || !decisionsConfigured()) return;
  try {
    await decisionsJson('/decisions/api/shop/discount/redeemed', {
      method: 'POST',
      body: { code: normalised, paymentIntent },
      timeoutMs: LOOKUP_TIMEOUT_MS,
    });
  } catch (error) {
    console.error('[discounts] could not record the redemption:', error);
  }
}
