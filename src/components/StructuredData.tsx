export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ironflame Solutions",
    url: "https://ironflame.in",
    logo: "https://ironflame.in/favicon/favicon-96x96.png",
    description: "Web and mobile application development studio. Clean code, direct communication, no bloat.",
    sameAs: [
      "https://github.com/ironflame-solutions"
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
