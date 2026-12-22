import type { Metadata } from "next";

export const siteUrl = "https://tuaev.com";

export function pageMetadata({ path, title, description, image, alt }: {
  path: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}): Metadata {
  const url = new URL(path, siteUrl).href;
  const images = [{ url: `${siteUrl}/images/social/${image}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, type: "website", locale: "en_IE", siteName: "Soslan Tuaev" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Soslan Tuaev",
      alternateName: "Tuaev.com",
      url: siteUrl,
      inLanguage: "en-IE",
      about: [{ "@id": `${siteUrl}/#services` }, { "@id": `${siteUrl}/#other-projects` }],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#about`,
      name: "Soslan Tuaev",
      jobTitle: "Software engineer",
      url: `${siteUrl}/#about`,
      workLocation: { "@type": "City", name: "Dublin" },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#other-projects`,
      name: "Custom websites and software",
      serviceType: ["Web design", "Custom software development", "AI tools"],
      provider: { "@id": `${siteUrl}/#about` },
      url: `${siteUrl}/#other-projects`,
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#services`,
      name: "The Local Enquiry System",
      serviceType: "Web design and local SEO for trades and service businesses",
      description: "A custom website, Google Business Profile optimisation and quote requests with photos sent straight to your phone.",
      provider: { "@id": `${siteUrl}/#about` },
      areaServed: { "@type": "Country", name: "Ireland" },
      url: `${siteUrl}/pricing`,
    },
  ],
};
