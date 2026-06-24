import { Section, Eyebrow, FadeIn } from "@/components/ui";

const PROBLEMS = [
  {
    icon: "📉",
    title: "Revenue Plateau",
    desc: "Growth that built the company has maxed out. The next level demands a different model entirely.",
  },
  {
    icon: "🔄",
    title: "Leadership Overload",
    desc: "The founder is the bottleneck. Every decision, every escalation runs through one person.",
  },
  {
    icon: "🧩",
    title: "Operational Complexity",
    desc: "Processes that worked at 20 people break at 60. Systems haven't kept pace with the company.",
  },
  {
    icon: "📣",
    title: "Marketing Inconsistency",
    desc: "Lead generation is unpredictable. There's no repeatable system reliably driving pipeline.",
  },
  {
    icon: "🤖",
    title: "AI Uncertainty",
    desc: "Competitors are adopting AI. Your team doesn't know where to start — or what to trust.",
  },
];

export default function ProblemSection() {
  return (
    <section
      style={{
        background: "#0A0E1A",
        padding: "100px 24px",
        borderTop: "1px solid #1C2235",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <div style={{ maxWidth: "600px", marginBottom: "56px" }}>
            <Eyebrow>The Challenge</Eyebrow>
            <h2
              className="display-md"
              style={{ color: "#F7F8FC", marginBottom: "16px" }}
            >
              Growth gets harder as you scale.
            </h2>
            <p style={{ color: "#8892A4", fontSize: "17px", lineHeight: 1.75 }}>
              The skills that built your company to $10M are the same skills
              holding it back from $50M. Most founders know something is wrong.
              Few have a clear map to fix it.
            </p>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
            gap: "2px",
          }}
        >
          {PROBLEMS.map((p, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div
                className="card-hover"
                style={{
                  background: "#0F1525",
                  padding: "28px 22px",
                  height: "100%",
                }}
              >
                <div style={{ fontSize: "26px", marginBottom: "14px" }}>
                  {p.icon}
                </div>
                <h3
                  style={{
                    color: "#F7F8FC",
                    fontSize: "15px",
                    fontWeight: 700,
                    marginBottom: "8px",
                  }}
                >
                  {p.title}
                </h3>
                <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: 1.65 }}>
                  {p.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
