import React from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { ProductActions } from '@/components/ProductActions';
import type { DeliveryGuide } from '@/lib/delivery-guide';
import { ProductImageGalleryWrapper } from '@/components/ProductImageGalleryWrapper';
import { PrintRow } from '@/components/v2/prints/PrintRow';
import { relatedHeading, relatedMatch } from '@/lib/related-prints';
import { sizeLabel } from '@/components/v2/product/artist-facts';
import { LandingCrossLinks } from '@/components/LandingCrossLinks';
import { FeedbackIntercept } from '@/components/FeedbackIntercept';
import { Breadcrumb, FactRow, Meta, Question, SectionHeader, TextLink } from '@/components/v2/ui';
import { ProductReadMore } from '@/components/v2/product/ReadMore';
import { LocalPrice } from '@/components/v2/product/LocalPrice';
import type { Product } from '@/contexts/CartContext';
import type { Artist } from '@/data/artists';
import { productImages, type ProductImage } from '@/lib/product-image-alt';
import { orientationsOf } from '@/lib/print-options';
import { OrientationProvider } from '@/components/v2/product/OrientationContext';
import type { ProductVideo } from '@/config/product-videos';
import { euroByCountry, getLowestProductPrices, type CurrencyPrices } from '@/lib/pricing';
import type { CrossLinksStrings, ProductActionsStrings } from '@/lib/i18n';
import { fill, type GalleryStrings, type ProductPageStrings } from '@/lib/product-page-copy';

export interface ProductViewProps {
  locale: 'en' | 'no';
  product: Product;
  images: ProductImage[];
  video?: ProductVideo;
  /** The catalogue description in the page's language. */
  description: string;
  /** The Merchant Center trial's listing summary, where the print has one. */
  listingSummary?: string;
  categoryLabel: string;
  /** The category landing this print belongs to, for "All illustrations". */
  categoryLink?: { href: string; label: string };
  artist: (Artist & { location: string; bio: string }) | null;
  artistStatement?: string;
  /** The artist's published prints, for the fact rows. */
  artistFacts?: { sizes: string[]; count: number; lowestPrices: CurrencyPrices; lowestEuro?: Record<string, number> };
  /** Other artists' prints for "More prints like this" (pickOtherArtistPrints). */
  recommended: Product[];
  /** Three buyable prints for the row under Add to basket (lib/related-prints.ts). */
  related?: Product[];
  exploreArtists: { slug: string; name: string }[];
  strings: ProductPageStrings;
  galleryStrings?: GalleryStrings;
  actionsStrings?: ProductActionsStrings;
  /** The store's "from" delivery prices (lib/server/delivery-guide.ts). */
  deliveryGuide: DeliveryGuide;
  crossLinksStrings?: CrossLinksStrings;
  outOfStockLabel?: string;
}

/**
 * The V2 product page body (Figma 116:379 desktop, 187:1609 mobile), shared by
 * /product/[slug] and /no/product/[slug]. The pages keep everything search
 * reads that is not body copy: metadata, the product meta tags and both
 * JSON-LD blocks stay in the page files, next to the data they describe.
 *
 * Top: the gallery on eight columns (two images of four) and the panel on
 * four. The panel carries the visible breadcrumb, the H1 (the product name,
 * H3 size on desktop, Mobile/H1 on mobile), the price, artist and category,
 * the description and listing summary (clamped by CSS only), the buying
 * controls, and the Details / Delivery / About rows as native <details>, so
 * their answers are in the HTML.
 *
 * The three related prints, the artist's own first ("More from {artist}",
 * "... and similar prints" when similar ones fill the row, or "You may also
 * like"), sit in the panel under the buying controls on phones, and from
 * tablet up as a full row right under the product.
 *
 * Then, a section apart each: the artist (statement on eight columns, name,
 * full bio, fact rows and link on four), "More prints like this" (other
 * artists' prints only, Mark 26 Nov 2026), and Explore the shop.
 */
export function ProductView({
  locale,
  product,
  images,
  video,
  description,
  listingSummary,
  categoryLabel,
  categoryLink,
  artist,
  artistStatement,
  artistFacts,
  recommended,
  related = [],
  exploreArtists,
  strings: t,
  galleryStrings,
  actionsStrings,
  deliveryGuide,
  crossLinksStrings,
  outOfStockLabel,
}: ProductViewProps) {
  const prefix = locale === 'no' ? '/no' : '';
  const artistName = artist?.name || product.artist || product.brand;
  const artistHref = artist ? `${prefix}/artist/${artist.slug}` : undefined;
  const sizes = Object.entries(product.sizes ?? {})
    .filter(([, available]) => available)
    .map(([size]) => sizeLabel(size));
  const deliveryHref = `${prefix}/delivery`;
  // Portrait and landscape (lib/print-options.ts): each orientation's own
  // gallery, the first being the default the server renders.
  const orientations = orientationsOf(product);
  const orientationImages = orientations.map(o => ({
    id: o.id,
    images: productImages({ ...product, image: o.image, secondaryImage: o.secondaryImage }, locale),
  }));
  const heading = artist ? relatedHeading(related, product.artistId) : 'general';
  const relatedTitle =
    heading === 'artist' && artist ? fill(t.moreByArtist, { name: artist.name })
    : heading === 'artist-and-similar' && artist ? fill(t.moreByArtistAndSimilar, { name: artist.name })
    : t.youMayAlsoLike;
  // The click event's `match` tells the artist's own prints from the similar
  // ones that fill the row, and both from the other artists' row lower down.
  const matchRelated = (p: Product) => relatedMatch(p, product.artistId);
  // The three related prints: one SectionHeader and PrintRow, placed in the
  // buying panel on phones and as a full row under the product from tablet up.
  // `placement` tells the two apart in the click event.
  const relatedRow = (id: string, placement: string, className: string) =>
    related.length > 0 && (
      <section aria-labelledby={id} className={className}>
        <SectionHeader id={id} title={relatedTitle} />
        <PrintRow className="mt-band" products={related} from={product.slug} locale={locale} placement={placement} match={matchRelated} />
      </section>
    );
  const top = (
      <div className="page-grid gap-y-6 tab:gap-y-band">
        <div className="col-span-full desk:col-span-8">
          <ProductImageGalleryWrapper
            images={images}
            orientationImages={orientationImages.length > 0 ? orientationImages : undefined}
            productName={product.name}
            video={video}
            videoLabel={video?.label[locale]}
            strings={galleryStrings}
          />
        </div>

        <div className="col-span-full flex flex-col gap-group tab:col-span-6 desk:col-span-4">
          <div className="flex flex-col gap-4">
            <Breadcrumb
              locale={locale}
              items={[
                { label: t.breadcrumbHome, href: prefix || '/' },
                { label: t.breadcrumbPrints, href: `${prefix}/products` },
                // The print's name is the H1 right below, so the visible trail
                // stops at its parent (Mark, 2026-09-26). The BreadcrumbList
                // JSON-LD keeps all three steps.
              ]}
            />
            <div className="flex flex-col gap-1">
              <h1 className="type-h1 tab:type-h3">{product.name}</h1>
              <p className="type-body">
                {/* The lowest price is always the smallest unframed print, so the sale applies. */}
                <LocalPrice prices={getLowestProductPrices(product)} euro={euroByCountry(country => getLowestProductPrices(product, country).EUR)} sale locale={locale} />
              </p>
              <Meta
                className="type-small"
                items={[
                  artistHref ? (
                    <TrackedLink key="a" event="artist-link-click" eventData={{ artist: artist?.slug }} href={artistHref} className="transition-colors hover:text-brand">
                      {artistName}
                    </TrackedLink>
                  ) : (
                    artistName
                  ),
                  categoryLink ? (
                    <TrackedLink key="c" event="category-link-click" eventData={{ from: product.slug, to: categoryLink.href }} href={categoryLink.href} className="transition-colors hover:text-brand">
                      {categoryLabel}
                    </TrackedLink>
                  ) : (
                    categoryLabel
                  ),
                ]}
              />
            </div>
          </div>

          {/* 15 px and two lines on every screen: 18 px on phones pushed Add to basket
              too far down (Mark, 2026-11-11). */}
          {(description || listingSummary) && (
            <ProductReadMore moreLabel={t.readMore} lessLabel={t.readLess} className="type-small">
              {description && <p>{description}</p>}
              {listingSummary && <p>{listingSummary}</p>}
            </ProductReadMore>
          )}

          <ProductActions product={product} strings={actionsStrings} deliveryGuide={deliveryGuide} locale={locale} />
          <FeedbackIntercept placement="product" />

          {/* Phones: the three prints right under the buying controls, where
              visitors who stayed went looking for other prints (Meta ad
              recordings, Nov 2026). From tablet up the panel is narrow, so the
              same row moves under the product as a full row (below). */}
          {relatedRow('related-prints', 'under-basket', 'tab:hidden')}

          <div className="flex flex-col">
            <Question question={t.questions.details} size="small" as="h2">
              <p>{fill(t.detailsBody, { sizes: sizes.join(', ') })}</p>
              {!product.unframedOnly && <p>{t.detailsFrames}</p>}
            </Question>
            <Question question={t.questions.delivery} size="small" as="h2">
              <p>{t.deliveryBody}</p>
              <p>{t.returnsBody}</p>
              <p>
                <TextLink href={deliveryHref} size="body">{t.deliveryLink}</TextLink>
              </p>
            </Question>
            {artist && artistHref && (
              <Question question={fill(t.questions.about, { name: artist.name })} size="small" as="h2">
                {/* The bio, not just the town: opened, this row was nearly empty (Mark, 2026-11-11). */}
                {artist.bio && <p>{artist.bio}</p>}
                <p>{artist.from ?? artist.location}</p>
                <p>
                  <TextLink href={artistHref} size="body">{fill(t.aboutLink, { name: artist.name })}</TextLink>
                </p>
              </Question>
            )}
          </div>
        </div>
      </div>
  );
  return (
    <div className="page-x tab:pt-8">
      {orientations.length > 0 ? <OrientationProvider offered={orientations.map(o => o.id)}>{top}</OrientationProvider> : top}

      {/* Tablet and desktop: the same row, full width under the product and
          its Details / Delivery rows (Mark, 18 Nov 2026: "on desktop it's
          broken and should be a full row and has to come under the
          accordion"). Only one of the two placements is ever displayed; both
          are in the HTML, so there is no layout shift and nothing to hydrate. */}
      {relatedRow('related-prints-wide', 'below-product', 'hidden tab:block mt-section')}

      {artist && artistHref && (
        <section aria-labelledby="about-the-artist" className="page-grid mt-section gap-y-6">
          {artistStatement && (
            <div className="col-span-full border-t border-ink pt-4 tab:pt-6 desk:col-span-8">
              <p className="type-h2 tab:type-h1 desk:max-w-[733px]">{artistStatement}</p>
            </div>
          )}
          <div
            className={`col-span-full flex flex-col gap-group tab:col-span-6 desk:col-span-4 desk:border-t desk:border-ink desk:pt-6 ${artistStatement ? 'desk:col-start-9' : 'border-t border-ink pt-4 tab:pt-6'}`}
          >
            <h2 id="about-the-artist" className="type-h3">
              <TrackedLink event="artist-link-click" eventData={{ artist: artist.slug }} href={artistHref} className="transition-colors hover:text-brand">
                {artist.name}
              </TrackedLink>
            </h2>
            {artist.bio && <p className="type-body">{artist.bio}</p>}
            <dl>
              {/* An artist living outside the Nordics shows where they are from (data/artists.ts `from`). */}
              {artist.from ? <FactRow label={t.facts.from}>{artist.from}</FactRow> : artist.location && <FactRow label={t.facts.basedIn}>{artist.location}</FactRow>}
              {artistFacts && artistFacts.sizes.length > 0 && (
                <FactRow label={t.facts.sizes}>{artistFacts.sizes.join(', ')}</FactRow>
              )}
              {artistFacts && artistFacts.count > 0 && (
                <FactRow label={t.facts.inTheShop}>
                  {fill(artistFacts.count === 1 ? t.facts.printsFromOne : t.facts.printsFromOther, { count: artistFacts.count })}{' '}
                  <LocalPrice prices={artistFacts.lowestPrices} euro={artistFacts.lowestEuro} sale locale={locale} />
                </FactRow>
              )}
            </dl>
            <TextLink href={artistHref} size="body" arrow={false}>
              {artistFacts && artistFacts.count > 1 ? fill(t.allPrintsOther, { count: artistFacts.count }) : t.allPrintsOne}
            </TextLink>
          </div>
        </section>
      )}

      {recommended.length > 0 && (
        <section aria-labelledby="more-prints" className="mt-section">
          <SectionHeader id="more-prints" title={t.moreLikeThis} link={categoryLink ? { href: categoryLink.href, label: fill(t.allInCategory, { label: categoryLink.label.toLowerCase() }) } : undefined} />
          <PrintRow
            className="mt-band"
            products={recommended}
            from={product.slug}
            locale={locale}
            match={() => 'other-artist'}
            {...(outOfStockLabel ? { outOfStockLabel } : {})}
          />
        </section>
      )}

      <LandingCrossLinks
        className="mt-section mb-section"
        locale={locale}
        artists={exploreArtists}
        {...(crossLinksStrings ? { strings: crossLinksStrings } : {})}
      />
    </div>
  );
}
