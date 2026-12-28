import { siteConfig } from "@/lib/site";

const siteOrigin = `${siteConfig.url}/`;
const logoUrl = `${siteConfig.url}/trailblaiz-logo.png`;

export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteOrigin,
    logo: logoUrl,
    sameAs: [siteConfig.social.instagram, siteConfig.social.linkedin],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.tagline,
    url: siteOrigin,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  const pageAndApp = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteOrigin,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "ProductivityApplication",
        operatingSystem: "iOS",
        description: siteConfig.appDescription,
        keywords: siteConfig.keywords.join(", "),
        offers: {
          "@type": "Offer",
          price: "119.99",
          priceCurrency: "USD",
          url: siteConfig.appStoreUrl,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageAndApp) }}
      />
    </>
  );
}
