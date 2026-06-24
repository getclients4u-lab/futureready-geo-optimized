import type { Metadata } from "next";
import Link from "next/link";
import { INSIGHTS } from "@/lib/data";
import { Eyebrow, FadeIn } from "@/components/ui";
import { generateArticleSchema } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Frameworks, not opinions. FutureReady Advisors shares practical insights on growth strategy, execution architecture, AI transformation, and operational excellence for founder-led companies.",
  openGraph: {
    title: "Insights — FutureReady Advisors",
    description:
      "Practical frameworks for founder-led growth, execution, and AI transformation.",
  },
};

export default function InsightsPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "140px 24px 80px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>Insights</Eyebrow>
          <h1
            className="display-lg"
            style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "600px" }}
          >
            Frameworks, not opinions.
          </h1>
          <p
            style={{
              color: "#8892A4",
              fontSize: "18px",
              lineHeight: 1.75,
              maxWidth: "560px",
            }}
          >
            Practical insights on growth strategy, execution architecture, and
            AI transformation — built from real advisory work with founder-led
            companies.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section style={{ background: "#0A0E1A", padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2px",
            }}
          >
            {INSIGHTS.map((ins, i) => {
              // GEO: Generate Article schema for each insight
              const articleSchema = generateArticleSchema(
                ins.title,
                ins.excerpt,
                ins.author,
                `2026-${String(6 - i).padStart(2, "0")}-01`,
                `2026-${String(6 - i).padStart(2, "0")}-01`,
                `https://futurereadyadvisors.com/insights/${ins.id}`
              );

              return (
                <FadeIn key={ins.id} delay={i * 80}>
                  <article
                    itemScope
                    itemType="https://schema.org/Article"
                    style={{ height: "100%" }}
                  >
                    <script
                      type="application/ld+json"
                      dangerouslySetInnerHTML={{
                        __html: JSON.stringify(articleSchema),
                      }}
                    />
                    <Link
                      href={`/insights/${ins.id}`}
                      style={{
                        textDecoration: "none",
                        display: "block",
                        height: "100%",
                      }}
                    >
                      <div
                        className="card-hover"
                        style={{
                          background: "#0F1525",
                          padding: "32px",
                          height: "100%",
                        }}
                      >
                        <div
                          className="flex justify-between items-center"
                          style={{ marginBottom: "16px" }}
                        >
                          <span
                            style={{
                              background: "rgba(79,110,247,0.12)",
                              color: "#4F6EF7",
                              borderRadius: "4px",
                              padding: "4px 10px",
                              fontSize: "11px",
                              fontWeight: 700,
                            }}
                          >
                            {ins.tag}
                          </span>
                          <span
                            style={{ color: "#8892A4", fontSize: "12px" }}
                          >
                            {ins.readTime}
                          </span>
                        </div>
                        <h2
                          itemProp="headline"
                          style={{
                            color: "#F7F8FC",
                            fontSize: "18px",
                            fontWeight: 700,
                            lineHeight: 1.4,
                            marginBottom: "12px",
                          }}
                        >
                          {ins.title}
                        </h2>
                        <p
                          itemProp="description"
                          style={{
                            color: "#8892A4",
                            fontSize: "14px",
                            lineHeight: 1.65,
                            marginBottom: "20px",
                          }}
                        >
                          {ins.excerpt}
                        </p>
                        <div
                          className="flex justify-between items-center"
                          style={{
                            borderTop: "1px solid #1C2235",
                            paddingTop: "14px",
                          }}
                        >
                          <span style={{ color: "#8892A4", fontSize: "12px" }}>
                            <span itemProp="author">{ins.author}</span> ·{" "}
                            <time itemProp="datePublished">{ins.date}</time>
                          </span>
                          <span
                            style={{
                              color: "#4F6EF7",
                              fontSize: "13px",
                              fontWeight: 600,
                            }}
                          >
                            Read →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
