import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRIES } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
import { generateServiceSchema } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "Who We Help",
  description:
    "FutureReady Advisors serves founder-led B2B companies between $5M and $50M in professional services, technology, industrial services, manufacturing, and distribution.",
  openGraph: {
    title: "Who We Help — FutureReady Advisors",
    description:
      "Founder-led B2B companies ready to scale. Professional services, technology, industrial services, manufacturing, and distribution.",
  },
};

const PHASES = [
  {
    phase: "Phase 1",
    title: "Own a Niche",
    timeline: "Next 12 Months",
    desc: "Become known as the Growth, Execution & AI Advisory firm for founder-led companies. Focused client acquisition, reputation building, reference clients.",
  },
  {
    phase: "Phase 2",
    title: "Build Recurring Revenue",
    timeline: "Months 12–24",
    desc: "Monthly advisory retainers, Fractional Growth Officer, Fractional AI Transformation Officer, leadership coaching, and KPI review programs.",
  },
  {
    phase: "Phase 3",
    title: "Productize IP",
    timeline: "Year 2+",
    desc: "Scale the Growth Readiness Assessment™, AI Readiness Assessment™, and Digital Workforce Blueprint™ as scalable assets beyond consulting hours.",
  },
];

export default function WhoWeHelpPage() {
  // GEO: Service schema for target audience
  const serviceSchema = generateServiceSchema(
    "Advisory Services for Founder-Led Companies",
    "Growth strategy, execution architecture, and AI transformation for founder-led B2B companies between $2M and $50M.",
    "https://futurereadyadvisors.com/who-we-help"
  );

  return (
    <>
      {/* GEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section style={{ background: "#0A0E1A", padding: "140px 24px 80px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow color="#22C9A0">Who We Help</Eyebrow>
          <h1 className="display-lg" style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "680px" }}>
            Founder-Led B2B Companies Ready to Scale.
          </h1>
          <p style={{ color: "#8892A4", fontSize: "18px", lineHeight: 1.75, maxWidth: "580px" }}>
            Our ideal client is a founder-led company between $5M and $50M, with 20 to 200 employees, caught between being a small company and becoming a scalable one.
          </p>
        </div>
      </section>

      {/* The core problem */}
      <section style={{ background: "#060810", padding: "80px 24px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "60px", alignItems: "center" }}>
          <div>
            <Eyebrow>The Core Challenge</Eyebrow>
            <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "16px" }}>
              Stuck between small and scalable.
            </h2>
            <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.8, marginBottom: "20px" }}>
              The companies we help have proven their model. They have real revenue, real customers, and real teams. What they've outgrown is the operating design that got them here.
            </p>
            <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.8 }}>
              The founder is still running everything. The team is executing on instinct, not systems. Marketing produces activity, not pipeline. And AI — which could be a genuine accelerator — feels like a distraction.
            </p>
          </div>
          <div style={{ background: "#0F1525", border: "1px solid #1C2235", borderLeft: "3px solid #F5A623", borderRadius: "0 12px 12px 0", padding: "28px 32px" }}>
            <p style={{ color: "#F5A623", fontSize: "13px", fontWeight: 700, marginBottom: "10px" }}>The Pain We Fix</p>
            <p style={{ color: "#F7F8FC", fontSize: "20px", fontWeight: 700, lineHeight: 1.4, fontStyle: "italic", marginBottom: "16px" }}>
              "We're stuck between being a small company and becoming a scalable company."
            </p>
            <p style={{ color: "#8892A4", fontSize: "14px", lineHeight: 1.7 }}>
              This tension is universal in founder-led companies at the $5M–$50M stage. It's also urgently expensive — every month without a fix costs real growth.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section style={{ background: "#0A0E1A", padding: "80px 24px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>Beachhead Markets</Eyebrow>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "12px" }}>
            Industries we serve.
          </h2>
          <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.7, maxWidth: "560px", marginBottom: "48px" }}>
            FutureReady Advisors focuses on five B2B sectors where operational excellence and AI adoption create immediate, measurable competitive advantage.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2px" }}>
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="card-hover"
                style={{ background: "#0F1525", padding: "28px 24px" }}
              >
                <div className="flex items-start gap-4">
                  <span style={{ fontSize: "28px" }}>{ind.icon}</span>
                  <div>
                    <h3 style={{ color: "#F7F8FC", fontSize: "16px", fontWeight: 700, marginBottom: "6px" }}>{ind.name}</h3>
                    <p style={{ color: "#8892A4", fontSize: "13px", marginBottom: "10px" }}>{ind.examples}</p>
                    <p style={{ color: "#4F6EF7", fontSize: "12px", fontWeight: 600 }}>{ind.pain}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue strategy phases */}
      <section style={{ background: "#060810", padding: "80px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow color="#22C9A0">Revenue Strategy</Eyebrow>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "48px", maxWidth: "480px" }}>
            How FutureReady grows with its clients.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2px" }}>
            {PHASES.map((ph, i) => (
              <div key={i} className="card-hover" style={{ background: "#0A0E1A", padding: "28px 24px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: i === 0 ? "#4F6EF7" : i === 1 ? "#22C9A0" : "#F5A623" }} />
                <p style={{ color: "#8892A4", fontSize: "11px", fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: "6px" }}>{ph.phase} · {ph.timeline}</p>
                <h3 style={{ color: "#F7F8FC", fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>{ph.title}</h3>
                <p style={{ color: "#8892A4", fontSize: "14px", lineHeight: 1.7 }}>{ph.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
