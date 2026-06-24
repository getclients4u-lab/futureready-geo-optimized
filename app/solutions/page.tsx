import type { Metadata } from "next";
import Link from "next/link";
import { SOLUTIONS, FAQS } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
import { generateFAQSchema, generateServiceSchema } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "FutureReady Advisors' three signature offers: the Growth Readiness Assessment™, Growth & Execution Architecture™, and Digital Workforce Blueprint™.",
  openGraph: {
    title: "Solutions — FutureReady Advisors",
    description:
      "Three engagements built for where you are: Assessment, Architecture, and Blueprint.",
  },
};

export default function SolutionsPage() {
  // GEO: Generate FAQ schema for AEO optimization
  const faqSchema = generateFAQSchema(FAQS);

  // GEO: Generate Service schemas for each offering
  const serviceSchemas = SOLUTIONS.map((sol) =>
    generateServiceSchema(
      sol.name,
      sol.description,
      `https://futurereadyadvisors.com/solutions#${sol.id}`
    )
  );

  return (
    <>
      {/* GEO: Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {serviceSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Hero */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "140px 24px 80px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>Signature Offers</Eyebrow>
          <h1
            className="display-lg"
            style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "660px" }}
          >
            Three engagements, built for where you are.
          </h1>
          <p
            style={{
              color: "#8892A4",
              fontSize: "18px",
              lineHeight: 1.75,
              maxWidth: "580px",
            }}
          >
            Every FutureReady engagement is designed around a specific moment in
            a company's growth. Start with the Assessment, deepen with the
            Architecture, or transform with the Blueprint.
          </p>
        </div>
      </section>

      {/* Solutions detail */}
      {SOLUTIONS.map((sol, i) => (
        <section
          key={sol.id}
          id={sol.id}
          style={{
            background: i % 2 === 0 ? "#0A0E1A" : "#060810",
            padding: "80px 24px",
            borderBottom: "1px solid #1C2235",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "60px",
              alignItems: "start",
            }}
          >
            <div>
              <p
                style={{
                  color: "#8892A4",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.10em",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                }}
              >
                {sol.badge}
              </p>
              <h2
                className="display-sm"
                style={{ color: "#F7F8FC", marginBottom: "10px" }}
              >
                {sol.name}
              </h2>
              <p
                style={{
                  color: "#4F6EF7",
                  fontSize: "16px",
                  fontWeight: 600,
                  marginBottom: "18px",
                }}
              >
                {sol.tagline}
              </p>
              <div
                style={{
                  color: "#8892A4",
                  fontSize: "15px",
                  lineHeight: 1.8,
                  marginBottom: "28px",
                  whiteSpace: "pre-line",
                }}
              >
                {sol.longDescription}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                  marginBottom: "28px",
                  background: "#0F1525",
                  border: "1px solid #1C2235",
                  borderRadius: "10px",
                  padding: "16px",
                }}
              >
                <div>
                  <p
                    style={{
                      color: "#8892A4",
                      fontSize: "11px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "4px",
                    }}
                  >
                    Format
                  </p>
                  <p style={{ color: "#F7F8FC", fontSize: "14px" }}>
                    {sol.format}
                  </p>
                </div>
                <div>
                  <p
                    style={{
                      color: "#8892A4",
                      fontSize: "11px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "4px",
                    }}
                  >
                    Ideal For
                  </p>
                  <p style={{ color: "#F7F8FC", fontSize: "14px" }}>
                    {sol.ideal}
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                style={{
                  background: "#4F6EF7",
                  color: "#fff",
                  borderRadius: "9px",
                  padding: "13px 26px",
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                {sol.cta} →
              </Link>
            </div>

            <div>
              <div
                style={{
                  background: "#0F1525",
                  border: "1px solid #1C2235",
                  borderRadius: "14px",
                  padding: "28px",
                }}
              >
                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    marginBottom: "20px",
                  }}
                >
                  Deliverables
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {sol.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-3">
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          background: "rgba(79,110,247,0.14)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "1px",
                        }}
                      >
                        <span
                          style={{
                            color: "#4F6EF7",
                            fontSize: "11px",
                            fontWeight: 800,
                          }}
                        >
                          ✓
                        </span>
                      </div>
                      <span
                        style={{
                          color: "#F7F8FC",
                          fontSize: "15px",
                          lineHeight: 1.4,
                        }}
                      >
                        {d}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ with GEO-optimized structured data */}
      <section
        style={{ background: "#0A0E1A", padding: "80px 24px" }}
        itemScope
        itemType="https://schema.org/FAQPage"
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <Eyebrow>Common Questions</Eyebrow>
          <h2
            className="display-sm"
            style={{ color: "#F7F8FC", marginBottom: "40px" }}
          >
            Frequently asked questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{ background: "#0F1525", padding: "24px 28px" }}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <h3
                  style={{
                    color: "#F7F8FC",
                    fontSize: "16px",
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                  itemProp="name"
                >
                  {faq.question}
                </h3>
                <div
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <p
                    style={{
                      color: "#8892A4",
                      fontSize: "14px",
                      lineHeight: 1.7,
                    }}
                    itemProp="text"
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
