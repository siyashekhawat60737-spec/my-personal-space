/**
 * JSON-LD structured data for BlogPosting schema.
 * Injected into the <head> of article pages for SEO.
 */
export default function JsonLd({
  title,
  description,
  url,
  imageUrl,
  publishedAt,
  authorName,
}: {
  title: string;
  description: string;
  url: string;
  imageUrl?: string | null;
  publishedAt: string;
  authorName: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    image: imageUrl ?? undefined,
    datePublished: publishedAt,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "My Personal Space",
      logo: {
        "@type": "ImageObject",
        url: "https://my-personal-space.vercel.app/og-image.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
