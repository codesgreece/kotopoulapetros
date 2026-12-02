import { siteConfig } from "@/lib/site-config";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "LocalBusiness"],
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/logo-petros.png`,
    email: siteConfig.email,
    telephone: siteConfig.phones[0].tel,
    foundingDate: String(siteConfig.foundedYear),
    servesCuisine: ["Greek", "Rotisserie", "Grill"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.neighborhood,
      addressRegion: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 37.9575,
      longitude: 23.7265,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.hours.dayOfWeek,
      opens: siteConfig.hours.opens,
      closes: "00:00",
    },
    areaServed: {
      "@type": "Place",
      name: "Νέος Κόσμος, Αθήνα",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
