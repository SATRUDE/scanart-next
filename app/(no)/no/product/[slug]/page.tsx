import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShopProducts as getAllProducts, getShopProductBySlug as getProductBySlug } from '@/lib/products';
import { collections } from '@/lib/collections';
import { pickOtherArtistPrints, pickRelatedPrints } from '@/lib/related-prints';
import { getArtistById } from '@/data/artists';
import { getLowestProductPrices } from '@/lib/pricing';
import { metaSnippet } from '@/lib/meta-snippet';
import { productListingDetails } from '@/lib/product-listing-details';
import { productImages } from '@/lib/product-image-alt';
import { productImageLd } from '@/lib/licensable-image';
import { BASE_URL, SITE_NAME, TWITTER_SITE } from '@/lib/site';
import { hreflangPair } from '@/lib/i18n';
import { no } from '@/lib/i18n/no';
import { getCategoryLandingByCategory } from '@/lib/categories';
import { getShopArtists as getPublishedArtists } from '@/lib/published-artists';
import { getProductVideo } from '@/config/product-videos';
import { ProductView } from '@/components/v2/product/ProductView';
import { getOfferShippingRates } from '@/lib/server/offer-shipping';
import { lowestPricedSize, offerPrice, offerShippingDetails, productReturnPolicy } from '@/lib/offer-structured-data';
import { unframedOffer } from '@/lib/sale-promotion';
import { isSaleOn } from '@/lib/server/sale-promotion';
import { artistFactsFor } from '@/components/v2/product/artist-facts';

// The Norwegian product page: app/(en)/product/[slug]/page.tsx mirrored exactly,
// with the catalogue copy taken from lib/i18n/no.ts and every link, canonical
// and JSON-LD URL kept inside the /no tree. Prices, sizes, frames and the
// cart are shared with the English page: nothing about the purchase changes,
// only the language it is described in.
const t = no.productPage;

// Regenerated at most every ten minutes, so the price in the structured data
// (and the feed, app/product-feed.xml) follows GODJUL20 being switched on or
// off in the store without a deploy. The visible price already follows it
// live (LocalPrice); Google disapproves an offer whose markup disagrees.
export const revalidate = 600;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const copy = no.productCopy[slug];
  const artistName = product.artist || product.brand;
  const desc = copy?.description || `${product.name} ${t.by} ${artistName} - Scandinavian Art Gallery`;
  // Same rule as the English page: emit only the first sentence, because
  // Google truncates a full-length meta description mid-word.
  const snippet = metaSnippet(desc);
  const buyerTitle = `${product.name} ${t.by} ${artistName} | ${t.titleSuffix}`;
  const buyerDescription = copy?.buyerDescription ?? snippet;

  return {
    title: { absolute: buyerTitle },
    description: buyerDescription,
    alternates: {
      canonical: `/no/product/${slug}`,
      languages: hreflangPair(`/product/${slug}`),
    },
    openGraph: {
      title: buyerTitle,
      description: buyerDescription,
      url: `${BASE_URL}/no/product/${slug}`,
      siteName: SITE_NAME,
      locale: 'nb_NO',
      images: [{ url: new URL(product.image, BASE_URL).toString() }],
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_SITE,
      title: buyerTitle,
      description: buyerDescription,
      images: [new URL(product.image, BASE_URL).toString()],
    },
  };
}

export default async function NorwegianProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const artist = product.artistId ? getArtistById(product.artistId) : null;

  const images = productImages(product, 'no');
  const listingDetails = productListingDetails(product, 'no');
  const description = no.productCopy[slug]?.description ?? product.description;
  const categoryLabel = no.shared.categoryLabels[product.category] ?? product.category;

  const landing = getCategoryLandingByCategory(product.category);
  // One read of the shop serves the artist facts, the artist's prints under
  // Add to basket and the other artists' row lower down (lib/related-prints.ts).
  const shop = await getAllProducts();
  const artistProducts = artist ? shop.filter(p => p.artistId === artist.id) : [];
  const related = pickRelatedPrints(product, shop, collections);
  // The lower "More prints like this" row: other artists only (Mark, 26 Nov 2026).
  const others = pickOtherArtistPrints(product, shop, collections, related);
  const exploreArtists = (await getPublishedArtists()).map(a => ({ slug: a.slug, name: a.name }));
  const artistCopy = artist ? no.artists[artist.slug] : undefined;


  return (
    <>
      <ProductView
        locale="no"
        product={product}
        images={images}
        video={getProductVideo(product.slug)}
        description={description}
        listingSummary={listingDetails?.summary}
        categoryLabel={categoryLabel}
        categoryLink={
          landing
            ? { href: `/no/category/${landing.slug}`, label: (no.crossLinks.categoryLabels as Record<string, string>)[landing.slug] ?? landing.heading }
            : undefined
        }
        artist={artist ? { ...artist, location: artistCopy?.location ?? artist.location, from: artist.from && (artistCopy?.from ?? artist.from), bio: artistCopy?.bio ?? artist.bio } : null}
        artistStatement={artist ? no.artistStatements[artist.slug] : undefined}
        artistFacts={artistFactsFor(artistProducts)}
        recommended={others}
        related={related}
        exploreArtists={exploreArtists}
        strings={t.page}
        galleryStrings={t.gallery}
        actionsStrings={t.actions}
        crossLinksStrings={no.crossLinks}
        outOfStockLabel={no.shared.outOfStock}
      />

      {/* The product body can stream before the display-only offer data. */}
      <Suspense fallback={null}>
        <PrintOfferMetadata product={product} listingDetails={listingDetails} description={description} />
      </Suspense>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: no.shared.home, item: `${BASE_URL}/no` },
              { '@type': 'ListItem', position: 2, name: t.breadcrumbPrints, item: `${BASE_URL}/no/products` },
              { '@type': 'ListItem', position: 3, name: product.name, item: `${BASE_URL}/no/product/${product.slug}` },
            ],
          }),
        }}
      />
    </>
  );
}

async function PrintOfferMetadata({ product, listingDetails, description }: {
  product: NonNullable<Awaited<ReturnType<typeof getProductBySlug>>>;
  listingDetails: ReturnType<typeof productListingDetails>;
  description: string;
}) {
  // Delivery for one unframed print at the Offer's price, for the JSON-LD.
  // The Offer is the unframed print at its lowest price, at the sale price
  // while GODJUL20 is on, which is what the page shows. Delivery is judged on
  // that price, as checkout judges free delivery after the discount.
  const [shippingRates, saleOn] = await Promise.all([
    getOfferShippingRates(lowestPricedSize(product)),
    isSaleOn(),
  ]);
  const fullPrice = getLowestProductPrices(product).GBP;
  const shownPrice = unframedOffer(fullPrice, saleOn).price;
  return (
    <>
      {/* Product Open Graph tags, rendered directly because Next's typed
          Metadata API has no product og:type and its `other` field emits
          name= rather than property=. Values mirror the Offer JSON-LD below
          (lowest price in GBP, the catalogue currency). */}
      <meta property="og:type" content="product" />
      <meta property="og:price:amount" content={String(shownPrice)} />
      <meta property="og:price:currency" content="GBP" />
      <meta property="product:price:amount" content={String(shownPrice)} />
      <meta property="product:price:currency" content="GBP" />
      <meta
        property="product:availability"
        content={product.inStock ? 'in stock' : 'out of stock'}
      />

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            ...(listingDetails ? { size: listingDetails.size, color: listingDetails.colour, material: listingDetails.material } : {}),
            description,
            inLanguage: 'nb-NO',
            // Same licence metadata as the English twin, with the acquire link
            // kept inside the /no tree so a Norwegian image result lands on the
            // Norwegian page.
            image: productImageLd(product, `/no/product/${product.slug}`, 'no'),
            brand: { '@type': 'Brand', name: product.artist || product.brand },
            creator: { '@type': 'Person', name: product.artist || product.brand },
            offers: {
              '@type': 'Offer',
              url: `${BASE_URL}/no/product/${product.slug}`,
              availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              ...offerPrice(fullPrice, saleOn),
              itemCondition: 'https://schema.org/NewCondition',
              hasMerchantReturnPolicy: productReturnPolicy(),
              shippingDetails: offerShippingDetails(shownPrice, shippingRates),
            },
          }),
        }}
      />
    </>
  );
}
