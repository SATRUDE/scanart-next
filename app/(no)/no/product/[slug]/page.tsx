import { PrintOfferMetadata } from '@/components/v2/product/PrintOfferMetadata';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getShopProducts as getAllProducts, getShopProductBySlug as getProductBySlug } from '@/lib/products';
import { collections } from '@/lib/collections';
import { pickOtherArtistPrints, pickRelatedPrints } from '@/lib/related-prints';
import { getArtistById } from '@/data/artists';
import { metaSnippet } from '@/lib/meta-snippet';
import { productListingDetails } from '@/lib/product-listing-details';
import { productImages } from '@/lib/product-image-alt';
import { BASE_URL, SITE_NAME, TWITTER_SITE } from '@/lib/site';
import { hreflangPair } from '@/lib/i18n';
import { no } from '@/lib/i18n/no';
import { getCategoryLandingByCategory } from '@/lib/categories';
import { artistsForShop } from '@/lib/published-artists';
import { getProductVideo } from '@/config/product-videos';
import { ProductView } from '@/components/v2/product/ProductView';
import { artistFactsFor } from '@/components/v2/product/artist-facts';

// The Norwegian product page: app/(en)/product/[slug]/page.tsx mirrored exactly,
// with the catalogue copy taken from lib/i18n/no.ts and every link, canonical
// and JSON-LD URL kept inside the /no tree. Prices, sizes, frames and the
// cart are shared with the English page: nothing about the purchase changes,
// only the language it is described in.
const t = no.productPage;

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
  const shop = await getAllProducts();
  const product = shop.find(p => p.slug === slug);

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
  const artistProducts = artist ? shop.filter(p => p.artistId === artist.id) : [];
  const related = pickRelatedPrints(product, shop, collections);
  // The lower "More prints like this" row: other artists only (Mark, 26 Nov 2026).
  const others = pickOtherArtistPrints(product, shop, collections, related);
  const exploreArtists = artistsForShop(shop).map(a => ({ slug: a.slug, name: a.name }));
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

      <PrintOfferMetadata product={product} listingDetails={listingDetails} description={description} locale="no" />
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
