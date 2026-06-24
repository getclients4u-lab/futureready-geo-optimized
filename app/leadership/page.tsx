import type { Metadata } from "next";
import Link from "next/link";
import { PARTNERS } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
import { generatePersonSchema } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the FutureReady Advisors partners: Robert Goldberg (Growth Strategy), Jack Lee (Marketing, Operations & Execution), and Hoel Bautista (AI, Technology & Digital Transformation).",
  openGraph: {
    title: "Leadership — FutureReady Advisors",
    description:
      "Three partners. One firm. No hierarchy. Meet the team behind FutureReady Advisors.",
  },
};

export default function LeadershipPage() {
  return (
    <>
      {/* GEO: Person schemas for each partner */}
      {PARTNERS.map((p) => {
        const personSchema = generatePersonSchema(
          p.name,
          p.title,
          p.bio,
          `https://futurereadyadvisors.com/leadership#${p.id}`,
          p.expertise
        );
        return (
          <script
            key={p.id}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          />
        );
      })}

      {/* Hero */}
      <section style={{ background: "#0A0E1A", padding: "140px 24px 80px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>The Team</Eyebrow>
          <h1 className="display-lg" style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "600px" }}>
            Three partners. One firm. No hierarchy.
          </h1>
          <p style={{ color: "#8892A4", fontSize: "18px", lineHeight: 1.75, maxWidth: "560px" }}>
            FutureReady Advisors is built on an equal partnership. Each partner owns a distinct capability domain. Together, they cover every dimension of the founder-led scaling challenge.
          </p>
        </div>
      </section>

      {/* Partner profiles */}
      {PARTNERS.map((p, i) => (
        <section
          key={p.id}
          id={p.id}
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
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "64px",
              alignItems: "start",
            }}
          >
            {/* Left: identity */}
            <div>
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: `${p.color}1A`,
                  border: `2px solid ${p.color}40`,
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                }}
              >
                <span style={{ color: p.color, fontWeight: 900, fontSize: "24px" }}>{p.initials}</span>
              </div>
              <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "6px" }}>{p.name}</h2>
              <p style={{ color: p.color, fontSize: "14px", fontWeight: 600, marginBottom: "24px" }}>{p.title}</p>

              <div className="flex flex-wrap gap-2" style={{ marginBottom: "32px" }}>
                {p.expertise.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      background: `${p.color}14`,
                      color: p.color,
                      borderRadius: "4px",
                      padding: "4px 10px",
                      fontSize: "11px",
                      fontWeight: 600,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {"techStack" in p && (p as typeof p & { techStack?: string[] }).techStack && (
                <div>
                  <p style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: "12px" }}>Technology Proficiency</p>
                  <div className="flex flex-wrap gap-2">
                    {((p as typeof p & { techStack?: string[] }).techStack ?? []).map((t: string) => (
                      <span
                        key={t}
                        style={{
                          background: "#1C2235",
                          color: "#8892A4",
                          borderRadius: "4px",
                          padding: "3px 9px",
                          fontSize: "11px",
                          fontFamily: "monospace",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: bio */}
            <div>
              <div
                style={{
                  color: "#8892A4",
                  fontSize: "15px",
                  lineHeight: 1.85,
                  whiteSpace: "pre-line",
                }}
              >
                {p.longBio}
              </div>
              <div
                style={{
                  marginTop: "32px",
                  padding: "18px 20px",
                  background: "#0F1525",
                  border: "1px solid #1C2235",
                  borderLeft: `3px solid ${p.color}`,
                  borderRadius: "0 8px 8px 0",
                }}
              >
                <p style={{ color: p.color, fontSize: "12px", fontWeight: 700, marginBottom: "5px" }}>
                  Schedule a conversation with {p.name.split(" ")[0]}
                </p>
                <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: 1.6 }}>
                  Book a Growth Readiness Assessment and connect directly with the FutureReady team.
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section style={{ background: "#0A0E1A", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "16px" }}>
            Ready to talk?
          </h2>
          <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px" }}>
            Schedule a Growth Readiness Assessment with our team. We'll identify your constraints and outline a path forward in a single conversation.
          </p>
          <Link href="/contact" style={{ background: "#4F6EF7", color: "#fff", borderRadius: "10px", padding: "14px 28px", fontSize: "15px", fontWeight: 700, textDecoration: "none", display: "inline-block" }}>
            Schedule Assessment →
          </Link>
        </div>
      </section>
    </>
  );
}
