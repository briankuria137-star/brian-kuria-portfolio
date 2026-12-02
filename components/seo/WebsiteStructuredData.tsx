import { siteConfig } from "@/lib/site";

export function WebsiteStructuredData() {
  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: siteConfig.name,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/profile/brian-kuria.jpg`,
      jobTitle: siteConfig.professional.headline,
      description: siteConfig.description,
      email: `mailto:${siteConfig.social.email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: siteConfig.location,
      },
      sameAs: [
        siteConfig.social.linkedin,
      ].filter(Boolean),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en",
      publisher: {
        "@id": personId,
      },
    },
  ];

  return (
    <>
      {structuredData.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
