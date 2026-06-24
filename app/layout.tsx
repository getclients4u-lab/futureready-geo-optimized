import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://futurereadyadvisors.com"),
  title: {
    default: "FutureReady Advisors — Growth, Execution & AI Transformation",
    template: "%s | FutureReady Advisors",
  },
  description:
    "FutureReady Advisors helps founder-led companies eliminate growth bottlenecks, align leadership teams, and build AI-enabled organizations that scale. Serving companies $2M–$50M.",
  keywords: [
    "founder-led growth consulting",
    "AI transformation for SMB",
    "growth strategy consulting",
    "execution consulting",
    "digital workforce design",
    "business scaling consultant",
    "operational excellence",
    "revenue systems",
    "AI adoption SMB",
    "growth readiness assessment",
    "GEO optimization",
    "generative engine optimization",
    "AI search optimization",
    "ChatGPT visibility",
    "Perplexity SEO",
  ],
  authors: [
    { name: "Robert Goldberg", url: "https://futurereadyadvisors.com/leadership#robert-goldberg" },
    { name: "Jack Lee", url: "https://futurereadyadvisors.com/leadership#jack-lee" },
    { name: "Hoel Bautista", url: "https://futurereadyadvisors.com/leadership#hoel-bautista" },
  ],
  creator: "FutureReady Advisors",
  publisher: "FutureReady Advisors",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://futurereadyadvisors.com",
    siteName: "FutureReady Advisors",
    title: "FutureReady Advisors — Build the Company Your Growth Demands",
    description:
      "Growth Strategy, Execution Architecture, and AI Transformation for founder-led companies between $2M and $50M.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FutureReady Advisors — Growth, Execution & AI Transformation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FutureReady Advisors",
    description:
      "Growth Strategy, Execution Architecture, and AI Transformation for founder-led companies.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://futurereadyadvisors.com",
  },
  verification: {
    google: "your-google-verification-code",
  },
};

// ── Enhanced JSON-LD Schema for SEO/AEO/GEO ──────────────────────────────────
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://futurereadyadvisors.com/#organization",
  name: "FutureReady Advisors",
  url: "https://futurereadyadvisors.com",
  logo: "https://futurereadyadvisors.com/icon.svg",
  description:
    "FutureReady Advisors helps founder-led companies eliminate growth bottlenecks and build AI-enabled organizations that scale.",
  foundingDate: "2024",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  serviceType: [
    "Growth Strategy Consulting",
    "Execution Architecture",
    "AI Transformation",
    "Digital Workforce Design",
    "Revenue Systems",
    "Generative Engine Optimization",
  ],
  knowsAbout: [
    "Business Growth Strategy",
    "AI Adoption for SMB",
    "Operational Excellence",
    "Digital Transformation",
    "Founder-Led Companies",
    "Revenue System Design",
    "AI Governance",
    "Agentic Workflows",
  ],
  employee: [
    {
      "@type": "Person",
      "@id": "https://futurereadyadvisors.com/leadership#robert-goldberg",
      name: "Robert Goldberg",
      jobTitle: "Partner, Growth Strategy",
      worksFor: { "@type": "Organization", name: "FutureReady Advisors" },
      knowsAbout: ["Growth Architecture", "Revenue Systems", "Strategic Planning"],
    },
    {
      "@type": "Person",
      "@id": "https://futurereadyadvisors.com/leadership#jack-lee",
      name: "Jack Lee",
      jobTitle: "Partner, Marketing, Operations & Execution",
      worksFor: { "@type": "Organization", name: "FutureReady Advisors" },
      knowsAbout: ["Marketing Systems", "Operational Excellence", "Process Design"],
    },
    {
      "@type": "Person",
      "@id": "https://futurereadyadvisors.com/leadership#hoel-bautista",
      name: "Hoel Bautista",
      jobTitle: "Partner, AI, Technology & Digital Transformation",
      worksFor: { "@type": "Organization", name: "FutureReady Advisors" },
      knowsAbout: ["AI Strategy", "Digital Workforce Design", "AEO/SEO Architecture", "LLM Implementation"],
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Advisory Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Growth Readiness Assessment™",
          description:
            "A structured diagnostic that scores your company across Strategic Clarity, Revenue Systems, Operational Excellence, AI Readiness, and Execution Discipline.",
          url: "https://futurereadyadvisors.com/solutions#growth-readiness-assessment",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Growth & Execution Architecture™",
          description:
            "90-day engagement to fix alignment, set priorities, design accountability systems, and build a scalable revenue engine.",
          url: "https://futurereadyadvisors.com/solutions#growth-execution-architecture",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Workforce Blueprint™",
          description:
            "Practical AI transformation: opportunity assessment, agent architecture, process automation mapping, and leadership playbook.",
          url: "https://futurereadyadvisors.com/solutions#digital-workforce-blueprint",
        },
      },
    ],
  },
  sameAs: [
    "https://www.linkedin.com/company/futureready-advisors",
  ],
};

// WebSite schema for GEO — helps AI engines understand site structure
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://futurereadyadvisors.com/#website",
  url: "https://futurereadyadvisors.com",
  name: "FutureReady Advisors",
  description: "Growth Strategy, Execution Architecture, and AI Transformation for founder-led companies.",
  publisher: {
    "@id": "https://futurereadyadvisors.com/#organization",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://futurereadyadvisors.com/insights?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0A0E1A" />
        
        {/* GEO-specific meta tags */}
        <meta name="author" content="FutureReady Advisors" />
        <meta name="copyright" content="© 2024 FutureReady Advisors. All rights reserved." />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        
        {/* AI Engine directives */}
        <meta name="ai-purpose" content="Business advisory services for founder-led companies" />
        <meta name="ai-target" content="Founders, CEOs, and leadership teams of $2M-$50M B2B companies" />
        <meta name="ai-expertise" content="Growth strategy, execution architecture, AI transformation, digital workforce design" />
      </head>
      <body>{children}</body>
    </html>
  );
}
