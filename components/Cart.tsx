'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { useCart } from '@/contexts/CartContext';
import { useLanguage, type Currency } from '@/contexts/LanguageContext';
import { basketStrings, chromeAria, isNoPath } from '@/lib/i18n';
import { SmartImage } from '@/components/SmartImage';
import { warmImage } from '@/lib/warm-image';
import { getProductPrices, formatDisplayPrice } from '@/lib/pricing';
import { getFramePrice } from '@/config/frame';
import { formatDeliveryPrice } from '@/lib/delivery-guide';
import {
  amountToFreeDelivery,
  formatFreeDeliveryAmount,
  freeDeliveryProgress,
  freeDeliveryVerdict,
  isFramed,
} from '@/config/free-delivery';
import { track } from '@/lib/analytics';
import { trackAdvertisingCheckoutStarted } from '@/lib/commerce-measurement';
import { printImageAlt } from '@/lib/product-image-alt';
import { Button, Hairline } from '@/components/v2/ui';
import { useSalePromotion } from '@/contexts/SalePromotionContext';
import { SALE_CODE, saleDiscount, salePrice, salePromotionStrings } from '@/lib/sale-promotion';
import { SaleAmount } from '@/components/v2/product/LocalPrice';

/** '50x70cm' → '50 × 70 cm' (as PrintCard's sizeLabel). */
function sizeLabel(size: string): string {
  const m = size.match(/^(\d+)x(\d+)cm$/i);
  return m ? `${m[1]} × ${m[2]} cm` : size;
}

/**
 * The basket panel (Figma Basket panel 242:4070; pages 215:3131 desktop,
 * 215:3414 mobile, 215:3297 / 215:3477 empty). A 480 panel from the right over
 * the scrim on desktop, a full-screen sheet on mobile. Opens from the
 * header's Basket button and after Add to basket.
 *
 * All the cart logic is CartContext's, unchanged: items, quantity, remove,
 * totals in the buyer's currency. This file only draws it, and keeps the
 * funnel events it always fired (cart-open, remove-from-cart, checkout).
 * Checkout follows the page's language: /no/checkout from the Norwegian tree.
 */
export const Cart: React.FC = () => {
  const { state, removeFromCart, updateQuantity, closeCart, getTotalPriceInCurrency, getTotalItems } = useCart();
  const { selectedCountry, euroCountry } = useLanguage();
  const locale = isNoPath(usePathname() || '/') ? 'no' : 'en';
  const aria = chromeAria[locale];
  const t = basketStrings[locale];
  const prefix = locale === 'no' ? '/no' : '';
  const router = useRouter();
  const currency = selectedCountry.currency;
  const count = getTotalItems();
  const saleActive = useSalePromotion();
  const sale = salePromotionStrings[locale];

  // The cart-open step sits between add-to-cart and checkout in the funnel.
  useEffect(() => {
    if (state.isOpen) {
      track('cart-open', {
        itemCount: state.items.reduce((n, i) => n + i.quantity, 0),
      });
    }
    // Deliberately only on open/close: mutating items with the cart open is
    // not a second "open".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.isOpen]);

  const subtotal = getTotalPriceInCurrency(currency, euroCountry);
  // GODJUL20, taken off automatically while the store says it is live: 20% of
  // the unframed lines, rounded as the server rounds it. Checkout applies the
  // code itself and the server's quote is what is charged.
  const unframedSubtotal = state.items
    .filter(i => !isFramed(i.frame))
    .reduce((sum, i) => sum + getProductPrices(i.product, i.size, euroCountry)[currency] * i.quantity, 0);
  const discount = saleActive ? saleDiscount(unframedSubtotal) : 0;
  const goods = Math.round((subtotal - discount) * 100) / 100;
  // Free delivery (config/free-delivery.ts), the same rule the server charges
  // with. The basket does not know the destination or a discount code yet, so
  // it is judged on the subtotal and the frames, and the copy names the
  // countries and says the amount counts after a code.
  const verdict = freeDeliveryVerdict({
    goods,
    currency,
    country: null,
    hasFramed: state.items.some(i => isFramed(i.frame)),
  });
  const free = verdict === 'free';
  const awayText = t.freeAway.replace('{amount}', formatFreeDeliveryAmount(amountToFreeDelivery(goods, currency), currency));

  // A currency choice is not a delivery address. Name the example destination
  // explicitly and don't guess a country for an anonymous euro selection.
  const countryCode = selectedCountry.code === 'EU' ? euroCountry : selectedCountry.code;
  const estimateBody = state.isOpen && count > 0 && !free && countryCode
    ? JSON.stringify({
        countryCode,
        currency,
        items: state.items.map(({ product, size, frame, quantity }) => ({
          productId: product.id, slug: product.slug, size, frame, quantity,
        })),
        discountCode: saleActive ? SALE_CODE : undefined,
      })
    : null;

  const handleCheckout = () => {
    trackAdvertisingCheckoutStarted();
    track('checkout', {
      itemCount: state.items.reduce((n, i) => n + i.quantity, 0),
      total: goods,
      currency,
    });
    closeCart();
    // Norwegian visitors check out in Norwegian: /no/checkout exists and is
    // noindex like the English one.
    router.push(locale === 'no' ? '/no/checkout' : '/checkout');
  };

  return (
    <Dialog.Root open={state.isOpen} onOpenChange={open => { if (!open) closeCart(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim overlay-fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="cart-slide-in fixed inset-y-0 right-0 z-50 flex w-full flex-col gap-5 overflow-y-auto bg-bg px-margin pt-6 pb-8 tab:w-[480px] tab:gap-group tab:p-10"
        >
          <div className="flex items-baseline justify-between gap-6">
            <Dialog.Title className="type-h2">
              {count > 0 ? t.titleCount.replace('{count}', String(count)) : t.title}
            </Dialog.Title>
            <Dialog.Close className="type-small transition-colors hover:text-brand">{t.close}</Dialog.Close>
          </div>

          {state.items.length === 0 ? (
            <div className="flex flex-col gap-group border-t border-ink pt-8">
              <p className="type-h3">{t.emptyHeading}</p>
              <p className="type-body">{t.emptyBody}</p>
              <div className="flex flex-wrap items-center gap-group">
                <Button href={`${prefix}/products`} onClick={closeCart}>{t.seePrints}</Button>
                <Link href={`${prefix}/inspire`} onClick={closeCart} className="type-body transition-colors hover:text-brand">
                  {t.startFromWall}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <ul>
                {state.items.map(item => {
                  const unit = getProductPrices(item.product, item.size, euroCountry)[currency] + getFramePrice(item.frame || 'no-frame', item.size, currency, euroCountry);
                  const line = Math.round(unit * item.quantity * 100) / 100;
                  const lineOnSale = saleActive && !isFramed(item.frame);
                  const description = [item.size ? sizeLabel(item.size) : null, t.frames[item.frame || 'no-frame']].filter(Boolean).join(', ');
                  return (
                    <li
                      key={`${item.product.id}-${item.size || 'no-size'}-${item.frame || 'no-frame'}`}
                      className="flex gap-5 border-t border-ink py-5"
                    >
                      <Link
                        href={`${prefix}/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="h-[120px] w-[96px] shrink-0 bg-image-bg"
                      >
                        {/* 96 × 120 box: without this hint SmartImage's '100vw'
                            default makes the browser pick a full-viewport
                            variant to fill a thumbnail. */}
                        <SmartImage
                          // The warm-backdrop shot, as on the prints grid (lib/warm-image.ts).
                          src={warmImage(item.product.image)}
                          alt={printImageAlt({ name: item.product.name, artist: item.product.artist, brand: item.product.brand, category: item.product.category }, locale)}
                          className="h-full w-full"
                          sizes="96px"
                        />
                      </Link>
                      <div className="flex min-h-[120px] min-w-0 flex-1 flex-col justify-between gap-3">
                        <div className="flex flex-col gap-[2px]">
                          <div className="flex items-start justify-between gap-4 type-body">
                            <p>{item.product.name}</p>
                            <p className="shrink-0 text-right">
                              {lineOnSale ? (
                                <SaleAmount now={formatDisplayPrice(salePrice(line), currency)} was={formatDisplayPrice(line, currency)} wasLabel={sale.was} />
                              ) : formatDisplayPrice(line, currency)}
                            </p>
                          </div>
                          {(item.product.artist || item.product.brand) && <p className="type-small">{item.product.artist || item.product.brand}</p>}
                          <p className="type-small">{description}</p>
                        </div>
                        <div className="flex items-center justify-between type-small">
                          {/* Quantity 237:3701 */}
                          {/* 44 × 44 targets in one bordered group: the bare − and +
                              were too small to hit and hard to spot (Mark, 2026-11-11). */}
                          <div role="group" aria-label={`${aria.cart.quantity}, ${item.product.name}`} className="flex items-center border border-ink">
                            <button
                              type="button"
                              aria-label={aria.cart.decreaseQuantity}
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.size, item.frame)}
                              className="flex size-11 items-center justify-center type-body transition-colors hover:bg-surface-strong"
                            >
                              −
                            </button>
                            <span aria-live="polite" className="min-w-8 text-center">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={aria.cart.increaseQuantity}
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.size, item.frame)}
                              className="flex size-11 items-center justify-center type-body transition-colors hover:bg-surface-strong"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`${aria.cart.removePrefix} ${item.product.name}`}
                            onClick={() => {
                              track('remove-from-cart', { productId: item.product.id, productName: item.product.name, size: item.size, frame: item.frame });
                              removeFromCart(item.product.id, item.size, item.frame);
                            }}
                            className="transition-colors hover:text-brand"
                          >
                            {t.remove}
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Basket summary 240:4490 */}
              <div className="flex flex-col gap-[10px] border-t border-ink pt-5">
                <div className="flex items-start justify-between type-body">
                  <p>{t.subtotal}</p>
                  <p>{formatDisplayPrice(subtotal, currency)}</p>
                </div>
                {discount > 0 && (
                  <div className="flex items-start justify-between gap-4 type-body text-brand">
                    <p>{sale.basketLine}</p>
                    <p>−{formatDisplayPrice(discount, currency)}</p>
                  </div>
                )}
                <div className="flex items-start justify-between gap-4 type-small">
                  <p>{t.delivery}</p>
                  <p>{free ? t.freeValue : t.deliveryValue}</p>
                </div>
                {free ? (
                  <p className="type-caption">{t.freeNote}</p>
                ) : estimateBody && (
                  <DeliveryEstimate
                    key={estimateBody}
                    body={estimateBody}
                    locale={locale}
                    country={countryCode}
                    currency={currency}
                  />
                )}
                {/* Free delivery 492:921: under the threshold, how far off it is,
                    with a 3px line that fills towards it. The sentence is the
                    text equivalent of the line (which is hidden from assistive
                    technology), and this region is live so a change of quantity,
                    a frame or a removal is announced. Over the threshold it
                    announces where delivery is free; with a framed print in the
                    basket it says plainly that free delivery does not apply. */}
                <div role="status" className={free ? 'sr-only' : 'flex flex-col gap-[10px] overflow-clip pt-[14px] pb-4'}>
                  {free ? (
                    <p>{`${t.delivery}: ${t.freeValue}`}</p>
                  ) : verdict === 'framed' ? (
                    <p className="type-small">{t.freeFramed}</p>
                  ) : (
                    <>
                      <p className="type-small">{awayText}</p>
                      <div aria-hidden className="h-[3px] w-full overflow-clip bg-surface-strong">
                        <div
                          className="h-[3px] bg-brand transition-[width] duration-300 motion-reduce:transition-none"
                          style={{ width: `${Math.round(freeDeliveryProgress(goods, currency) * 10000) / 100}%` }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <ul className="flex flex-col gap-[6px]">
                {t.assurance.map(line => (
                  <li key={line} className="flex items-center gap-[10px] type-caption">
                    <Hairline />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="p-[3px]">
                <Button onClick={handleCheckout} fullWidth price={formatDisplayPrice(goods, currency)}>
                  {t.checkout}
                </Button>
              </div>
              <button type="button" onClick={closeCart} className="self-start type-body transition-colors hover:text-brand">
                {t.continueShopping}
              </button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

// Keyed by every quote input so an old price cannot flash when the basket
// changes. The delivery row above always keeps the checkout caveat.
function DeliveryEstimate({ body, locale, country, currency }: {
  body: string;
  locale: 'en' | 'no';
  country: string;
  currency: Currency;
}) {
  const [amount, setAmount] = React.useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    // Coalesce quick quantity changes. Checkout still requests its own quote.
    const timer = setTimeout(async () => {
      try {
        const response = await fetch('/api/order-quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          signal: controller.signal,
        });
        if (!response.ok) return;
        const { shipping } = await response.json();
        if (!controller.signal.aborted && Number.isFinite(shipping) && shipping > 0) {
          setAmount(shipping);
        }
      } catch {
        // Offline, timed out or closed. The estimate is optional.
      } finally {
        clearTimeout(timeout);
      }
    }, 150);
    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [body]);

  if (amount === null) return null;
  const t = basketStrings[locale];
  const destination = t.regions[country] ?? new Intl.DisplayNames(locale, { type: 'region' }).of(country) ?? country;
  return (
    <p className="type-caption">
      {t.deliveryEstimate.replace('{country}', destination).replace('{amount}', formatDeliveryPrice(amount, currency, locale))}
    </p>
  );
}
