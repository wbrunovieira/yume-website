import { MODALITIES } from "@/lib/nav";
import { SITE, SITE_URL } from "@/lib/site";

/** schema.org local business markup (feeds Google's local results). */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "@id": `${SITE_URL}/#escola`,
    name: SITE.name,
    description: SITE.description,
    url: SITE_URL,
    telephone: SITE.phone,
    image: `${SITE_URL}/opengraph-image.jpg`,
    logo: `${SITE_URL}/brand/yume-logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    areaServed: { "@type": "City", name: "Osasco" },
    sameAs: [SITE.instagram],
    knowsAbout: [...MODALITIES],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
