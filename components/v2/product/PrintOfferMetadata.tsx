import { Suspense } from 'react';
import { headers } from 'next/headers';
import type { Product } from '@/contexts/CartContext';
import type { productListingDetails } from '@/lib/product-listing-details';
import { BASE_URL } from '@/lib/site';
import { getLowestProductPrices } from '@/lib/pricing';
import { productImageLd } from '@/lib/licensable-image';
import { getOfferShippingRates } from '@/lib/server/offer-shipping';
import { lowestPricedSize, offerPrice, offerShippingDetails, productReturnPolicy } from '@/lib/offer-structured-data';
import { unframedOffer } from '@/lib/sale-promotion';
import { isSaleOn } from '@/lib/server/sale-promotion';

interface Props {
  product: Product;
  listingDetails: ReturnType<typeof productListingDetails>;
  description: string;
  locale: 'en' | 'no';
}

export async function PrintOfferMetadata(props: Props) {
  // Only browser fetches (including Next client transitions) may stream
  // these tags late. Documents and clients without Fetch Metadata must
  // receive the prices in <head> without executing React's reveal script.
  const request = await headers();
  const tags = <OfferTags {...props} />;
  return request.get('sec-fetch-dest') === 'empty'
    ? <Suspense fallback={null}>{tags}</Suspense>
    : tags;
}

async function OfferTags({ product, listingDetails, description, locale }: Props) {
  const path = `${locale === 'no' ? '/no' : ''}/product/${product.slug}`;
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
      {/* Product Open Graph tags for rich pins and link unfurls. Next's typed
          Metadata API has no product og:type and its `other` field emits
          name= rather than the property= that Open Graph needs, so these are
          rendered directly and React hoists them into <head>. Values mirror
          the Offer JSON-LD below (lowest price in GBP, the catalogue currency). */}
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
            ...(locale === 'no' ? { inLanguage: 'nb-NO' } : {}),
            // The print as an ImageObject carrying its licence metadata, plus
            // the scene shot as a plain URL. Absolute either way: schema.org
            // requires it and catalogue paths are site-relative.
            image: productImageLd(product, path, locale),
            // brand is empty across the exported catalogue; the artist is the
            // meaningful maker for an art print, expressed as brand + creator
            brand: { '@type': 'Brand', name: product.artist || product.brand },
            creator: { '@type': 'Person', name: product.artist || product.brand },
            offers: {
              '@type': 'Offer',
              url: `${BASE_URL}${path}`,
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
