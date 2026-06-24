// ── FutureReady Advisors — GEO (Generative Engine Optimization) Utilities ────

/**
 * Generates FAQPage schema for AEO/GEO optimization
 * Helps AI engines extract Q&A pairs for direct answers
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generates HowTo schema for instructional content
 * Optimizes for AI step-by-step answer extraction
 */
export function generateHowToSchema(
  name: string,
  description: string,
  steps: Array<{ name: string; text: string; url?: string }>,
  totalTime?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime,
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
      url: step.url,
    })),
  };
}

/**
 * Generates Article schema for blog posts/insights
 * Enhances AI citation probability for thought leadership
 */
export function generateArticleSchema(
  headline: string,
  description: string,
  author: string,
  datePublished: string,
  dateModified: string,
  url: string,
  image?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    author: {
      "@type": "Person",
      name: author,
      url: `https://futurereadyadvisors.com/leadership#${author.toLowerCase().replace(/\s+/g, "-")}`,
    },
    publisher: {
      "@type": "Organization",
      name: "FutureReady Advisors",
      logo: {
        "@type": "ImageObject",
        url: "https://futurereadyadvisors.com/icon.svg",
      },
    },
    datePublished,
    dateModified,
    url,
    image: image || "https://futurereadyadvisors.com/og-image.png",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

/**
 * Generates Service schema for solution pages
 * Helps AI engines understand specific offerings
 */
export function generateServiceSchema(
  name: string,
  description: string,
  url: string,
  provider: string = "FutureReady Advisors"
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: provider,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    audience: {
      "@type": "Audience",
      audienceType: "Founder-led B2B companies $2M-$50M",
    },
  };
}

/**
 * Generates BreadcrumbList schema
 * Improves AI understanding of site hierarchy
 */
export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generates Person schema for team members
 * Builds entity authority for AI recognition
 */
export function generatePersonSchema(
  name: string,
  jobTitle: string,
  description: string,
  url: string,
  expertise: string[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    description,
    url,
    worksFor: {
      "@type": "Organization",
      name: "FutureReady Advisors",
    },
    knowsAbout: expertise,
  };
}

/**
 * GEO Content Optimization Helpers
 */

/**
 * Creates AI-friendly content summary for a page
 * Place this near the top of content for AI extraction
 */
export function generateContentSummary(title: string, keyPoints: string[]) {
  return {
    title,
    summary: keyPoints.join(" "),
    structured: keyPoints.map((point, i) => `${i + 1}. ${point}`).join("\n"),
  };
}

/**
 * Generates entity relationships for Knowledge Graph optimization
 */
export function generateEntityRelationships(
  mainEntity: string,
  relatedEntities: Array<{ name: string; relationship: string; url?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "Thing",
    name: mainEntity,
    subjectOf: relatedEntities.map((entity) => ({
      "@type": "Thing",
      name: entity.name,
      description: entity.relationship,
      url: entity.url,
    })),
  };
}

/**
 * Recommended GEO content structure for maximum AI citation
 */
export const GEO_CONTENT_TEMPLATE = {
  // 1. Direct Answer (first 50-60 words)
  directAnswer: "Place your clearest, most quotable answer here.",

  // 2. Supporting Evidence
  evidence: "Back up with data, case studies, or unique insights.",

  // 3. Structured Details
  details: "Use lists, tables, and clear headings.",

  // 4. Authority Signals
  authority: "Include author credentials and source references.",

  // 5. Related Context
  context: "Link to related topics and deeper resources.",
};

/**
 * AI Engine Target Keywords for FutureReady Advisors
 * These should be naturally woven into content
 */
export const GEO_TARGET_QUERIES = [
  "How do I scale my founder-led company?",
  "What is a growth readiness assessment?",
  "How to adopt AI in a small business?",
  "Best growth strategy consulting for SMB",
  "How to build a digital workforce?",
  "What is execution architecture?",
  "AI transformation for founder-led companies",
  "How to fix leadership overload in growing companies",
  "Revenue systems for scaling businesses",
  "Operational excellence at $20M revenue",
];

/**
 * E-E-A-T Signal Enhancement Checklist
 */
export const EEAT_CHECKLIST = {
  Experience: [
    "Include case studies with specific results",
    "Share real client scenarios (anonymized)",
    "Demonstrate hands-on implementation experience",
  ],
  Expertise: [
    "Highlight author credentials and background",
    "Reference industry certifications",
    "Cite proprietary frameworks and methodologies",
  ],
  Authoritativeness: [
    "Build backlinks from industry publications",
    "Guest post on recognized platforms",
    "Get listed in industry directories",
  ],
  Trustworthiness: [
    "Display clear contact information",
    "Include privacy policy and terms",
    "Show client testimonials and reviews",
    "Maintain consistent NAP across web",
  ],
};
