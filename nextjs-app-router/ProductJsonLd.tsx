// Drop-in server component for Next.js App Router Product JSON-LD
export interface ProductJsonLdProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  price: number;
  currency: string;
  inStock?: boolean;
  brand?: string;
}

export function ProductJsonLd({
  name,
  description,
  url,
  image,
  price,
  currency,
  inStock = true,
  brand,
}: ProductJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url,
    ...(image ? { image } : {}),
    ...(brand ? { brand: { "@type": "Brand", name: brand } } : {}),
    offers: {
      "@type": "Offer",
      url,
      price: price.toFixed(2),
      priceCurrency: currency,
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
