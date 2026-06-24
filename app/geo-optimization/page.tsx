import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, FadeIn } from "@/components/ui";
import { GEO_TARGET_QUERIES, EEAT_CHECKLIST } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "Generative Engine Optimization (GEO) Services",
  description:
    "FutureReady Advisors offers GEO (Generative Engine Optimization) services to help businesses get cited and recommended by AI search engines like ChatGPT, Perplexity, Gemini, and Copilot.",
  keywords: [
    "GEO optimization",
    "generative engine optimization",
    "AI search optimization",
    "ChatGPT visibility",
    "Perplexity SEO",
    "AI citation optimization",
    "answer engine optimization",
    "AI-friendly content",
  ],
  openGraph: {
    title: "GEO Services — Get Cited by AI Search Engines",
    description:
      "Optimize your business for AI search engines. Get cited by ChatGPT, Perplexity, Gemini, and Copilot.",
  },
};

const GEO_SERVICES = [
  {
    id: "ai-citation",
    title: "AI Citation Optimization",
    description:
      "Structure your content so AI models naturally cite your pages as authoritative sources. We optimize for direct quotation, source attribution, and knowledge panel inclusion.",
    deliverables: [
      "Content audit for AI extractability",
      "Quotable statement optimization",
      "Source credibility enhancement",
      "Citation-worthy data and statistics",
    ],
  },
  {
    id: "entity-authority",
    title: "Entity Authority Building",
    description:
      "Establish your brand as a recognized entity in AI knowledge graphs. We build topical authority through comprehensive content clusters and structured data.",
    deliverables: [
      "Entity recognition audit",
      "Knowledge Graph optimization",
      "Topical authority content clusters",
      "Schema markup for entity relationships",
    ],
  },
  {
    id: "eeat-enhancement",
    title: "E-E-A-T Signal Enhancement",
    description:
      "Amplify Experience, Expertise, Authoritativeness, and Trustworthiness signals that AI engines use to rank and cite sources.",
    deliverables: [
      "Author credential optimization",
      "Trust signal implementation",
      "Review and testimonial strategy",
      "Authority backlink building",
    ],
  },
  {
    id: "content-optimization",
    title: "AI-Friendly Content Formatting",
    description:
      "Format your content for optimal AI consumption — clear headings, concise answers, structured data, and summary-friendly architecture.",
    deliverables: [
      "Heading hierarchy optimization",
      "FAQ schema implementation",
      "HowTo schema for instructional content",
      "Summary paragraph creation",
    ],
  },
  {
    id: "brand-mentions",
    title: "Brand Mention Optimization",
    description:
      "Monitor and optimize brand mentions across the web. Ensure consistent NAP information and build citations on authoritative platforms.",
    deliverables: [
      "Brand mention audit",
      "NAP consistency check",
      "Directory citation building",
      "Social platform optimization",
    ],
  },
  {
    id: "conversational-queries",
    title: "Conversational Query Optimization",
    description:
      "Optimize for natural language queries people ask AI assistants. Target 'how,' 'what,' 'why,' and 'best' questions with authoritative answers.",
    deliverables: [
      "Conversational keyword research",
      "Question-based content creation",
      "Voice search optimization",
      "Long-tail query targeting",
    ],
  },
];

const AI_ENGINES = [
  { name: "ChatGPT", icon: "🤖", description: "OpenAI's conversational AI with 200M+ users" },
  { name: "Perplexity", icon: "🔍", description: "AI-powered search engine with real-time citations" },
  { name: "Gemini", icon: "✨", description: "Google's multimodal AI across Search, Workspace, and Cloud" },
  { name: "Copilot", icon: "💡", description: "Microsoft's AI assistant integrated across Office and Edge" },
  { name: "Claude", icon: "🧠", description: "Anthropic's AI with advanced reasoning capabilities" },
];

const GEO_BENEFITS = [
  {
    stat: "73%",
    label: "of consumers trust AI recommendations",
    source: "Gartner, 2025",
  },
  {
    stat: "3x",
    label: "higher conversion from AI-cited sources",
    source: "Industry analysis",
  },
  {
    stat: "40%",
    label: "of searches now start with AI engines",
    source: "Search Engine Journal, 2025",
  },
];

export default function GEOOptimizationPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "140px 24px 80px",
          borderBottom: "1px solid #1C2235",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(ellipse at 30% 50%, rgba(79,110,247,0.10) 0%, transparent 55%)",
          }}
        />
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          <Eyebrow color="#4F6EF7">Generative Engine Optimization</Eyebrow>
          <h1
            className="display-lg"
            style={{
              color: "#F7F8FC",
              marginBottom: "18px",
              maxWidth: "720px",
            }}
          >
            Get Cited by AI Search Engines.
          </h1>
          <p
            style={{
              color: "#8892A4",
              fontSize: "18px",
              lineHeight: 1.75,
              maxWidth: "620px",
              marginBottom: "36px",
            }}
          >
            GEO (Generative Engine Optimization) ensures your business appears in
            AI-generated answers. We optimize for ChatGPT, Perplexity, Gemini,
            Copilot, and Claude — so when AI recommends a solution, it recommends
            you.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              style={{
                background: "#4F6EF7",
                color: "#fff",
                borderRadius: "10px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: 700,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Request GEO Assessment →
            </Link>
            <Link
              href="#services"
              style={{
                background: "transparent",
                color: "#F7F8FC",
                border: "1px solid #1C2235",
                borderRadius: "10px",
                padding: "14px 28px",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Explore GEO Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        style={{
          background: "#060810",
          padding: "60px 24px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "2px",
            }}
          >
            {GEO_BENEFITS.map((b, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div
                  className="card-hover"
                  style={{
                    background: "#0F1525",
                    padding: "32px 28px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: "#4F6EF7",
                      fontSize: "42px",
                      fontWeight: 800,
                      marginBottom: "8px",
                    }}
                  >
                    {b.stat}
                  </div>
                  <p
                    style={{
                      color: "#F7F8FC",
                      fontSize: "15px",
                      fontWeight: 600,
                      marginBottom: "6px",
                    }}
                  >
                    {b.label}
                  </p>
                  <p style={{ color: "#8892A4", fontSize: "12px" }}>
                    {b.source}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── What is GEO ── */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "80px 24px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "60px",
                alignItems: "start",
              }}
            >
              <div>
                <Eyebrow>What is GEO?</Eyebrow>
                <h2
                  className="display-sm"
                  style={{ color: "#F7F8FC", marginBottom: "16px" }}
                >
                  SEO got you to Google. GEO gets you to AI.
                </h2>
                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "16px",
                    lineHeight: 1.8,
                    marginBottom: "16px",
                  }}
                >
                  Traditional SEO optimizes for search engine rankings. GEO
                  optimizes for AI engine citations — the moment when ChatGPT,
                  Perplexity, or Gemini recommends your business as the answer.
                </p>
                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "16px",
                    lineHeight: 1.8,
                    marginBottom: "16px",
                  }}
                >
                  AI engines don't just rank pages. They synthesize information,
                  compare sources, and choose which businesses to cite. GEO
                  ensures you're one of those sources.
                </p>
                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "16px",
                    lineHeight: 1.8,
                  }}
                >
                  FutureReady Advisors is one of the first advisory firms
                  offering dedicated GEO services — built on our deep expertise
                  in AI systems, content architecture, and search optimization.
                </p>
              </div>

              <div
                style={{
                  background: "#0F1525",
                  border: "1px solid #1C2235",
                  borderRadius: "14px",
                  padding: "32px",
                }}
              >
                <p
                  style={{
                    color: "#4F6EF7",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    marginBottom: "20px",
                  }}
                >
                  AI Engines We Optimize For
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {AI_ENGINES.map((engine) => (
                    <div
                      key={engine.name}
                      className="flex items-center gap-4"
                      style={{
                        background: "#0A0E1A",
                        padding: "14px 16px",
                        borderRadius: "8px",
                      }}
                    >
                      <span style={{ fontSize: "24px" }}>{engine.icon}</span>
                      <div>
                        <p
                          style={{
                            color: "#F7F8FC",
                            fontSize: "15px",
                            fontWeight: 700,
                          }}
                        >
                          {engine.name}
                        </p>
                        <p
                          style={{
                            color: "#8892A4",
                            fontSize: "12px",
                            lineHeight: 1.5,
                          }}
                        >
                          {engine.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Services ── */}
      <section
        id="services"
        style={{
          background: "#060810",
          padding: "80px 24px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow color="#4F6EF7">GEO Services</Eyebrow>
          <h2
            className="display-sm"
            style={{ color: "#F7F8FC", marginBottom: "14px", maxWidth: "520px" }}
          >
            Six capabilities. One goal: AI visibility.
          </h2>
          <p
            style={{
              color: "#8892A4",
              fontSize: "16px",
              lineHeight: 1.7,
              maxWidth: "560px",
              marginBottom: "48px",
            }}
          >
            Our GEO framework covers every dimension of AI search optimization —
            from content structure to entity authority to citation engineering.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2px",
            }}
          >
            {GEO_SERVICES.map((service, i) => (
              <FadeIn key={service.id} delay={i * 80}>
                <div
                  className="card-hover"
                  style={{
                    background: "#0F1525",
                    padding: "32px 28px",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      color: "#4F6EF7",
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.10em",
                      textTransform: "uppercase",
                      marginBottom: "12px",
                    }}
                  >
                    Service {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3
                    style={{
                      color: "#F7F8FC",
                      fontSize: "18px",
                      fontWeight: 700,
                      marginBottom: "12px",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      color: "#8892A4",
                      fontSize: "14px",
                      lineHeight: 1.7,
                      marginBottom: "20px",
                    }}
                  >
                    {service.description}
                  </p>
                  <div
                    style={{
                      borderTop: "1px solid #1C2235",
                      paddingTop: "16px",
                    }}
                  >
                    <p
                      style={{
                        color: "#8892A4",
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "10px",
                      }}
                    >
                      Deliverables
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {service.deliverables.map((d) => (
                        <div
                          key={d}
                          className="flex items-center gap-2"
                        >
                          <div
                            style={{
                              width: "5px",
                              height: "5px",
                              background: "#4F6EF7",
                              borderRadius: "50%",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{ color: "#F7F8FC", fontSize: "13px" }}
                          >
                            {d}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Target Queries ── */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "80px 24px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <Eyebrow>AI Query Optimization</Eyebrow>
            <h2
              className="display-sm"
              style={{ color: "#F7F8FC", marginBottom: "14px" }}
            >
              We optimize for the questions your customers ask AI.
            </h2>
            <p
              style={{
                color: "#8892A4",
                fontSize: "16px",
                lineHeight: 1.7,
                maxWidth: "560px",
                marginBottom: "40px",
              }}
            >
              These are the actual conversational queries people type into ChatGPT,
              Perplexity, and Gemini. We ensure your business is the answer.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "12px",
              }}
            >
              {GEO_TARGET_QUERIES.map((query, i) => (
                <div
                  key={i}
                  style={{
                    background: "#0F1525",
                    border: "1px solid #1C2235",
                    borderRadius: "8px",
                    padding: "14px 18px",
                  }}
                >
                  <p
                    style={{
                      color: "#F7F8FC",
                      fontSize: "14px",
                      fontStyle: "italic",
                    }}
                  >
                    "{query}"
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── E-E-A-T ── */}
      <section
        style={{
          background: "#060810",
          padding: "80px 24px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow color="#22C9A0">E-E-A-T Framework</Eyebrow>
          <h2
            className="display-sm"
            style={{ color: "#F7F8FC", marginBottom: "14px" }}
          >
            The signals AI engines use to trust sources.
          </h2>
          <p
            style={{
              color: "#8892A4",
              fontSize: "16px",
              lineHeight: 1.7,
              maxWidth: "560px",
              marginBottom: "40px",
            }}
          >
            Google's E-E-A-T framework (Experience, Expertise, Authoritativeness,
            Trustworthiness) is now the standard AI engines use to evaluate
            sources. We optimize all four dimensions.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "2px",
            }}
          >
            {Object.entries(EEAT_CHECKLIST).map(([key, items], i) => (
              <FadeIn key={key} delay={i * 100}>
                <div
                  className="card-hover"
                  style={{
                    background: "#0F1525",
                    padding: "28px 24px",
                    height: "100%",
                  }}
                >
                  <h3
                    style={{
                      color: "#F7F8FC",
                      fontSize: "17px",
                      fontWeight: 700,
                      marginBottom: "16px",
                    }}
                  >
                    {key}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {items.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2"
                      >
                        <div
                          style={{
                            width: "5px",
                            height: "5px",
                            background:
                              i === 0
                                ? "#4F6EF7"
                                : i === 1
                                ? "#22C9A0"
                                : i === 2
                                ? "#F5A623"
                                : "#E05FD8",
                            borderRadius: "50%",
                            flexShrink: 0,
                            marginTop: "7px",
                          }}
                        />
                        <span
                          style={{
                            color: "#8892A4",
                            fontSize: "13px",
                            lineHeight: 1.6,
                          }}
                        >
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "100px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <FadeIn>
            <h2
              className="display-md"
              style={{ color: "#F7F8FC", marginBottom: "16px" }}
            >
              Ready to be the answer AI recommends?
            </h2>
            <p
              style={{
                color: "#8892A4",
                fontSize: "17px",
                lineHeight: 1.75,
                marginBottom: "36px",
              }}
            >
              Schedule a GEO Assessment. We'll analyze your current AI visibility,
              identify citation opportunities, and build a roadmap to get your
              business cited by the AI engines your customers use.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                style={{
                  background: "#4F6EF7",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "15px 32px",
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Request GEO Assessment →
              </Link>
              <Link
                href="/solutions"
                style={{
                  background: "transparent",
                  color: "#F7F8FC",
                  border: "1px solid #1C2235",
                  borderRadius: "10px",
                  padding: "15px 32px",
                  fontSize: "16px",
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                View All Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
