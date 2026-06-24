import type { Metadata } from "next";
import Link from "next/link";
import { AI_CAPABILITIES } from "@/lib/data";
import { Eyebrow } from "@/components/ui";
import { generateHowToSchema, generateServiceSchema } from "@/lib/geo-utils";

export const metadata: Metadata = {
  title: "AI Transformation",
  description:
    "FutureReady Advisors' AI transformation services: AI readiness assessment, digital workforce design, agentic workflows, governance, leadership enablement, and process automation for founder-led companies. Now with GEO optimization.",
  keywords: [
    "AI transformation SMB",
    "digital workforce design",
    "agentic workflows",
    "AI governance",
    "AI readiness assessment",
    "AI adoption founder-led companies",
    "GEO optimization",
    "AI search visibility",
  ],
  openGraph: {
    title: "AI Transformation — FutureReady Advisors",
    description:
      "Practical AI adoption for companies that need it to actually work. Strategy, governance, workforce design, and GEO optimization.",
  },
};

const AEO_TARGETS = [
  { name: "ChatGPT", icon: "🤖" },
  { name: "Claude", icon: "🧠" },
  { name: "Gemini", icon: "✨" },
  { name: "Perplexity", icon: "🔍" },
  { name: "Copilot", icon: "💡" },
];

const CONTENT_CLUSTERS = [
  "Founder-Led Growth",
  "Business Scaling",
  "Operational Excellence",
  "AI Adoption",
  "Digital Workforce",
  "GEO Optimization",
];

export default function AITransformationPage() {
  // GEO: HowTo schema for AI adoption process
  const howToSchema = generateHowToSchema(
    "How to Adopt AI in a Founder-Led Company",
    "A practical 6-step framework for implementing AI transformation in small-to-medium businesses led by founders.",
    [
      {
        name: "Assess AI Readiness",
        text: "Evaluate your organization's data maturity, process documentation, team capability, and leadership alignment before selecting any AI tools.",
      },
      {
        name: "Design Your Digital Workforce",
        text: "Map the roles AI agents can take on in your operation, and design the human-AI collaboration model that fits your company culture and goals.",
      },
      {
        name: "Build Agentic Workflows",
        text: "Deploy purpose-built AI agents for sales research, content creation, operations, and reporting — sequenced and staged for maximum adoption.",
      },
      {
        name: "Establish AI Governance",
        text: "Create policies, guardrails, and oversight structures that let your company adopt AI responsibly and at scale.",
      },
      {
        name: "Enable Leadership",
        text: "Coach your executives and managers to lead AI-enabled teams with prompt literacy, change management, and AI-native team design.",
      },
      {
        name: "Automate Processes",
        text: "Identify and prioritize workflows where automation delivers immediate ROI, ranked by effort versus impact.",
      },
    ],
    "P4W"
  );

  // GEO: Service schema
  const serviceSchema = generateServiceSchema(
    "AI Transformation Services",
    "Practical AI adoption for founder-led companies including readiness assessment, digital workforce design, agentic workflows, governance, and leadership enablement.",
    "https://futurereadyadvisors.com/ai-transformation"
  );

  return (
    <>
      {/* GEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section style={{ background: "#0A0E1A", padding: "140px 24px 80px", borderBottom: "1px solid #1C2235", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse at 70% 40%, rgba(34,201,160,0.08) 0%, transparent 50%)" }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Eyebrow color="#22C9A0">AI Transformation Hub</Eyebrow>
          <h1 className="display-lg" style={{ color: "#F7F8FC", marginBottom: "18px", maxWidth: "700px" }}>
            Practical AI adoption for companies that need it to actually work.
          </h1>
          <p style={{ color: "#8892A4", fontSize: "18px", lineHeight: 1.75, maxWidth: "580px", marginBottom: "36px" }}>
            We don't sell AI platforms. We sell AI outcomes — strategy, governance, workforce design, and leadership alignment. The difference is everything.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" style={{ background: "#22C9A0", color: "#0A0E1A", borderRadius: "10px", padding: "14px 28px", fontSize: "15px", fontWeight: 800, textDecoration: "none", display: "inline-block" }}>
              Request Digital Workforce Blueprint™
            </Link>
            <Link href="/solutions#digital-workforce-blueprint" style={{ background: "transparent", color: "#F7F8FC", border: "1px solid #1C2235", borderRadius: "10px", padding: "14px 28px", fontSize: "15px", fontWeight: 600, textDecoration: "none", display: "inline-block" }}>
              View Pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Why most AI fails */}
      <section style={{ background: "#060810", padding: "80px 24px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "60px", alignItems: "center" }}>
          <div>
            <Eyebrow>The AI Adoption Trap</Eyebrow>
            <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "16px" }}>
              Most AI fails because it's treated as a technology project.
            </h2>
            <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.8, marginBottom: "16px" }}>
              Companies buy tools. They assign IT to implement them. Adoption stalls because leadership isn't aligned, processes aren't documented, and nobody has defined what governance looks like.
            </p>
            <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.8 }}>
              FutureReady Advisors treats AI transformation the way it actually works: as an organizational change, not a software deployment.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {[
              ["❌ What Doesn't Work", "Buying tools without strategy · Assigning IT without leadership buy-in · Deploying agents without governance · Treating AI as a side project"],
              ["✅ What FRA Does Instead", "Assess organizational readiness first · Design the human-AI collaboration model · Build governance before deployment · Align leadership before scaling"],
            ].map(([title, desc], i) => (
              <div key={i} style={{ background: "#0F1525", padding: "24px", borderLeft: `3px solid ${i === 0 ? "#E05FD8" : "#22C9A0"}` }}>
                <h3 style={{ color: "#F7F8FC", fontSize: "15px", fontWeight: 700, marginBottom: "8px" }}>{title}</h3>
                <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 capabilities */}
      <section style={{ background: "#0A0E1A", padding: "80px 24px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow color="#22C9A0">What We Deliver</Eyebrow>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "48px", maxWidth: "480px" }}>
            Six capabilities. One integrated framework.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2px" }}>
            {AI_CAPABILITIES.map((cap, i) => (
              <div key={cap.id} className="card-hover" style={{ background: "#0F1525", padding: "28px 24px" }}>
                <div className="flex items-center gap-3" style={{ marginBottom: "14px" }}>
                  <span style={{ fontSize: "24px" }}>{cap.icon}</span>
                  <span style={{ color: "#22C9A0", fontSize: "11px", fontWeight: 800, letterSpacing: "0.10em", textTransform: "uppercase" }}>Module {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 style={{ color: "#F7F8FC", fontSize: "16px", fontWeight: 700, marginBottom: "10px" }}>{cap.title}</h3>
                <p style={{ color: "#8892A4", fontSize: "14px", lineHeight: 1.7 }}>{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AEO + GEO Strategy */}
      <section style={{ background: "#060810", padding: "80px 24px", borderBottom: "1px solid #1C2235" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <Eyebrow>AEO + GEO Strategy</Eyebrow>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "14px" }}>
            Answer Engine Optimization — built in.
          </h2>
          <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.8, maxWidth: "600px", marginBottom: "40px" }}>
            Led by Hoel Bautista, FutureReady Advisors is one of the few advisory firms building active AEO and GEO strategy — optimizing content and schema to appear authoritatively in AI-powered search engines.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "32px" }}>
            <div>
              <p style={{ color: "#8892A4", fontSize: "12px", fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: "16px" }}>Target Answer Engines</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {AEO_TARGETS.map((t) => (
                  <div key={t.name} className="flex items-center gap-3" style={{ background: "#0F1525", padding: "12px 16px", borderRadius: "8px" }}>
                    <span style={{ fontSize: "18px" }}>{t.icon}</span>
                    <span style={{ color: "#F7F8FC", fontSize: "14px", fontWeight: 600 }}>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p style={{ color: "#8892A4", fontSize: "12px", fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: "16px" }}>Content Clusters</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {CONTENT_CLUSTERS.map((c) => (
                  <div key={c} className="flex items-center gap-3" style={{ background: "#0F1525", padding: "12px 16px", borderRadius: "8px" }}>
                    <div style={{ width: "6px", height: "6px", background: "#22C9A0", borderRadius: "50%" }} />
                    <span style={{ color: "#F7F8FC", fontSize: "14px" }}>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#0A0E1A", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 className="display-sm" style={{ color: "#F7F8FC", marginBottom: "16px" }}>
            Start with the Blueprint.
          </h2>
          <p style={{ color: "#8892A4", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px" }}>
            The Digital Workforce Blueprint™ gives you a deployment-ready AI plan — not a whitepaper. In four weeks, you'll know exactly where AI creates leverage, what to deploy first, and how to govern it.
          </p>
          <Link href="/contact" style={{ background: "#22C9A0", color: "#0A0E1A", borderRadius: "10px", padding: "14px 28px", fontSize: "15px", fontWeight: 800, textDecoration: "none", display: "inline-block" }}>
            Request Your Blueprint →
          </Link>
        </div>
      </section>
    </>
  );
}
