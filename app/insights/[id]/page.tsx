import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS, PARTNERS } from "@/lib/data";
import { Eyebrow, Tag } from "@/components/ui";

export async function generateStaticParams() {
  return INSIGHTS.map((ins) => ({ id: ins.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const article = INSIGHTS.find((i) => i.id === id);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

// Full article body content keyed by id
const ARTICLE_BODY: Record<string, string[]> = {
  "10m-ceiling": [
    "There's a moment every founder recognizes, even if they can't name it. Revenue has plateaued. The team is busy but not productive. Every major decision still runs through the founder. Something that used to feel like momentum now feels like friction.",
    "This is the $10M ceiling — and it isn't a revenue problem. It's an architecture problem.",
    "The skills, habits, and instincts that build a company from zero to $10M are exactly the skills that prevent it from scaling beyond. Founders who succeed early do so by being the decision-maker, the relationship, the standard-bearer. They're fast, intuitive, and deeply involved. That's a feature at $2M. It's a bug at $15M.",
    "**The three structural breaks that cause the plateau**",
    "First: the leadership team is executing on instinct, not systems. When decisions live in people's heads rather than documented processes, scale is impossible. Every new hire starts from scratch. Every departure takes institutional knowledge with them.",
    "Second: revenue is relationship-dependent. In early-stage companies, the founder's network IS the pipeline. That's fine until the founder runs out of bandwidth — which happens at roughly the same time the company needs to grow faster.",
    "Third: the operating model was never designed for scale. It was designed for survival. The org chart, the decision rights, the meeting cadence, the KPIs — all of it was built for a 15-person company. At 60 people, it breaks.",
    "**The fix isn't more effort. It's a different architecture.**",
    "Companies that successfully cross the $10M ceiling don't work harder. They rebuild. They document what they know into systems. They build revenue engines that generate pipeline without the founder's direct involvement. They design decision rights so the team can move without constant escalation.",
    "This is what FutureReady Advisors calls Growth & Execution Architecture™ — the structural redesign that makes a company scalable rather than just busy.",
    "The good news: the ceiling is a design problem, not a talent problem. Your team is probably capable. Your model just wasn't built for where you're trying to go.",
  ],
  "first-digital-employee": [
    "Most SMB leaders have been watching AI from a distance, waiting for it to become simpler, cheaper, or more obviously applicable to their business. The wait is over. The tools exist. The cost is accessible. The question is no longer whether to adopt — it's how to start without wasting the first six months.",
    "The fastest path to meaningful AI adoption is a single, focused use case that your team experiences as genuinely useful. Not a pilot. Not a proof of concept. An actual AI agent doing actual work.",
    "**What makes a good first AI agent**",
    "The best first deployment is one where the value is immediate and visible, the risk is low, and the process is already documented. Sales research is a classic example: an agent that pulls company information, news, and contact context before every sales call. The team sees the output immediately. The quality is measurable. And if the agent makes a mistake, it's easily caught before it matters.",
    "Other strong first candidates: meeting summarization and action item extraction, first-draft content generation for marketing, competitor monitoring and digest, and customer inquiry triage.",
    "**The three things most companies get wrong**",
    "They start with the most complex use case instead of the easiest one. They deploy without governance — no guidelines for when to trust AI output, when to verify it, when to override it. And they treat adoption as an IT project rather than a leadership initiative.",
    "Hoel Bautista, FutureReady Advisors' AI partner, has seen this pattern repeatedly across enterprise deployments: the technology is rarely the obstacle. The organizational readiness is.",
    "**A 30-day deployment path**",
    "Week one: pick one use case, one team, one clear success metric. Week two: configure and test with a small group. Week three: gather feedback, adjust the workflow. Week four: expand to the full team and document the governance model. That's your first digital employee — deployed, adopted, and generating real value.",
    "The goal isn't to transform the company in month one. The goal is to create one visible, credible win that gives your leadership team confidence that AI adoption is manageable and worth pursuing.",
  ],
  "strategy-without-accountability": [
    "Most companies that fail at execution don't fail because their strategy was wrong. They fail because the distance between the strategy document and the daily behavior of the team was never closed.",
    "Strategy without accountability is expensive storytelling. It creates the appearance of direction without the reality of movement.",
    "**Why execution breaks down**",
    "The pattern is predictable. A leadership offsite produces a set of priorities. Those priorities get communicated to the team. Two months later, the team is still doing exactly what they were doing before — because nobody changed the incentives, the metrics, or the operating rhythm to reflect the new direction.",
    "Accountability isn't about pressure. It's about design. A well-designed accountability system makes the right behavior the path of least resistance. It creates visible scorecards so the team can see how they're doing. It establishes a meeting cadence that surfaces obstacles before they become failures. It assigns clear ownership so there's no ambiguity about who decides and who delivers.",
    "**The five elements of a real accountability system**",
    "One: a small number of priorities — no more than three company-level objectives in any given quarter. Two: measurable KPIs for each priority, owned by a specific person. Three: a weekly operating rhythm where those KPIs are reviewed and obstacles are surfaced. Four: decision rights that are explicit — who decides what, without escalation. Five: a consequence model that's real — both recognition for delivery and honest conversation when it doesn't happen.",
    "**What this looks like in practice**",
    "Jack Lee, FutureReady Advisors' execution partner, builds these systems inside client companies as part of the Growth & Execution Architecture™ engagement. The work isn't conceptual — it's the actual design of the scorecards, the meeting agenda, the decision matrix, and the KPI dictionary.",
    "The result isn't a company that talks about accountability. It's a company where accountability is structurally inevitable — built into how the team works every day, not bolted on as a cultural initiative.",
    "Strategy is necessary. Execution architecture is what makes it real.",
  ],
  "ai-adoption-smb": [
    "There's a common mistake SMB leaders make when they decide to get serious about AI: they treat it as a technology decision. They evaluate platforms, compare pricing, assign implementation to IT, and wait for results.",
    "Results don't come. Or they come slowly, inconsistently, and not at the scale that justifies the investment. The tools weren't the problem. The approach was.",
    "AI adoption is an organizational transformation. And organizational transformations require leadership alignment, process redesign, and cultural change — not just software configuration.",
    "**The five failure modes**",
    "Tool-first thinking: buying before assessing organizational readiness. Shadow adoption: individuals using AI tools without governance, creating risk and inconsistency. Pilot paralysis: running tests indefinitely without committing to deployment. Skill gaps in leadership: executives who don't understand AI well enough to make good decisions about it. No governance model: no guidelines for when to trust AI output, when to verify it, and who owns the decisions AI informs.",
    "**What organizational AI readiness actually looks like**",
    "A ready organization has documented its core processes — you can't automate what you haven't defined. It has a leadership team that understands the basics of how LLMs work and what they're good and bad at. It has a data environment that's reasonably clean and accessible. And it has a culture where experimentation is encouraged but not ungoverned.",
    "Most SMB companies are partially ready — strong in some areas, weak in others. The Digital Workforce Blueprint™ maps exactly where you are and what needs to happen before each phase of deployment.",
    "**The right sequence**",
    "Assess first. Design the human-AI collaboration model before deploying any tools. Build governance before scaling. Start with high-visibility, low-risk use cases that create organizational confidence. Then expand.",
    "The companies that successfully adopt AI aren't the ones with the biggest budgets or the most sophisticated IT teams. They're the ones that treat adoption as a leadership initiative — and build the organizational capability to absorb change.",
  ],
  "revenue-systems": [
    "In most founder-led companies, revenue is a miracle that happens repeatedly. The founder knows the right people, makes the right calls, closes the right deals. The company grows. Everyone assumes this is sustainable.",
    "It isn't. And the ceiling arrives faster than most founders expect.",
    "A revenue system is the architecture that generates pipeline, advances opportunities, and closes business without requiring the founder's personal involvement at every stage. Building one is among the highest-leverage investments a scaling company can make.",
    "**Why founder-dependent revenue stalls growth**",
    "When revenue lives in the founder's relationships, the company's growth is capped by the founder's bandwidth. Every new relationship takes time. Every deal requires personal attention. The founder becomes the bottleneck — not because they're ineffective, but because there's only one of them.",
    "The problem compounds as the company grows. A larger team expects more leads. A larger cost structure demands more revenue. But the founder can't multiply. The result: a revenue plateau that looks like a market problem but is actually a systems problem.",
    "**The four components of a scalable revenue system**",
    "First: a defined ideal customer profile — specific enough that marketing can target it, sales can qualify against it, and the team can build messaging that resonates. Second: a repeatable lead generation engine — content, outreach, referral systems, and partnerships that produce pipeline without founder involvement. Third: a documented sales process — from first contact to closed deal, with clear stages, criteria for advancement, and owner accountability. Fourth: a measurement system — pipeline metrics, conversion rates, and leading indicators that tell you what's working before it shows up in revenue.",
    "**What this looks like to build**",
    "Robert Goldberg, FutureReady Advisors' growth strategy partner, builds revenue systems as part of the Growth & Execution Architecture™ engagement. The work is specific: designing the ICP, auditing the current pipeline, identifying the conversion gaps, and building the operating cadence that sustains the system.",
    "The goal isn't to replace the founder's relationships. It's to build a parallel engine that generates revenue independently — so the founder's involvement becomes high-value and selective rather than universal and exhausting.",
  ],
  "operational-excellence": [
    "There's a specific moment in the life of a growing company when operational complexity stops being a nuisance and becomes an existential threat. It usually happens somewhere between $15M and $30M in revenue, though the timing varies.",
    "The symptoms are familiar: delivery quality becomes inconsistent. Costs rise faster than revenue. New hires take too long to become productive. The leadership team spends more time fighting fires than building the business.",
    "This isn't a people problem. It's an operations problem — and it's almost entirely predictable.",
    "**Why operations fail at scale**",
    "Companies build their operations for the stage they're at, not the stage they're heading toward. The processes that work at 20 people are informal, fast, and heavily dependent on individual judgment. At 60 people, that informality becomes chaos. The judgment that worked when the founder knew everyone personally breaks down when the founder doesn't know most of the team.",
    "The $20M mark is where this typically crystallizes. Revenue has scaled. Headcount has scaled. But the operating model — the documented processes, the technology stack, the decision rights, the quality standards — hasn't kept pace.",
    "**What changes and what doesn't**",
    "What changes at $20M: the need for documented, repeatable processes becomes acute. The cost of inconsistency becomes visible in customer outcomes and margin. The informal communication that worked at 20 people starts to fail as the primary coordination mechanism.",
    "What doesn't change: the fundamental importance of execution discipline. The companies that scale past $20M without operational breakdown are the ones that built execution habits early — regular operating reviews, visible KPIs, clear ownership, and a culture where surfacing problems early is rewarded.",
    "**The operational redesign**",
    "Jack Lee, FutureReady Advisors' operations partner, focuses on the specific redesign work that companies need at this stage: mapping core processes, identifying where informal coordination needs to be replaced by documented systems, and building the operating cadence that keeps a larger organization aligned and moving.",
    "Operational excellence at $20M isn't about bureaucracy. It's about building the infrastructure that lets talented people do their best work at scale — without the founder needing to be everywhere at once.",
  ],
};

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = INSIGHTS.find((i) => i.id === id);
  if (!article) notFound();

  const body = ARTICLE_BODY[article.id] ?? [article.excerpt];
  const author = PARTNERS.find((p) => p.name === article.author);
  const related = INSIGHTS.filter((i) => i.id !== article.id).slice(0, 2);

  return (
    <>
      {/* Article hero */}
      <section
        style={{
          background: "#0A0E1A",
          padding: "140px 24px 60px",
          borderBottom: "1px solid #1C2235",
        }}
      >
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <div className="flex items-center gap-3" style={{ marginBottom: "24px" }}>
            <Tag>{article.tag}</Tag>
            <span style={{ color: "#8892A4", fontSize: "13px" }}>{article.readTime}</span>
            <span style={{ color: "#8892A4", fontSize: "13px" }}>·</span>
            <span style={{ color: "#8892A4", fontSize: "13px" }}>{article.date}</span>
          </div>
          <h1
            className="display-md"
            style={{ color: "#F7F8FC", marginBottom: "20px" }}
          >
            {article.title}
          </h1>
          <p style={{ color: "#8892A4", fontSize: "18px", lineHeight: 1.75 }}>
            {article.excerpt}
          </p>

          {author && (
            <div
              className="flex items-center gap-3"
              style={{ marginTop: "32px", paddingTop: "28px", borderTop: "1px solid #1C2235" }}
            >
              <div
                style={{
                  width: "40px", height: "40px",
                  background: `${author.color}1A`,
                  border: `2px solid ${author.color}35`,
                  borderRadius: "10px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <span style={{ color: author.color, fontWeight: 800, fontSize: "13px" }}>{author.initials}</span>
              </div>
              <div>
                <p style={{ color: "#F7F8FC", fontSize: "14px", fontWeight: 700 }}>{author.name}</p>
                <p style={{ color: author.color, fontSize: "12px" }}>{author.title}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Article body */}
      <section style={{ background: "#0A0E1A", padding: "60px 24px" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          {body.map((para, i) => {
            const isBold = para.startsWith("**");
            const text = para.replace(/\*\*/g, "");
            return isBold ? (
              <h3
                key={i}
                style={{
                  color: "#F7F8FC",
                  fontSize: "20px",
                  fontWeight: 700,
                  lineHeight: 1.4,
                  margin: "36px 0 14px",
                  letterSpacing: "-0.01em",
                }}
              >
                {text}
              </h3>
            ) : (
              <p
                key={i}
                style={{
                  color: "#8892A4",
                  fontSize: "16px",
                  lineHeight: 1.85,
                  marginBottom: "20px",
                }}
              >
                {para}
              </p>
            );
          })}

          {/* CTA inset */}
          <div
            style={{
              marginTop: "48px",
              background: "#0F1525",
              border: "1px solid #1C2235",
              borderLeft: "3px solid #4F6EF7",
              borderRadius: "0 12px 12px 0",
              padding: "24px 28px",
            }}
          >
            <p style={{ color: "#4F6EF7", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
              Work with FutureReady Advisors
            </p>
            <p style={{ color: "#8892A4", fontSize: "14px", lineHeight: 1.7, marginBottom: "16px" }}>
              If this resonates with where your company is, a Growth Readiness Assessment is the right next step. One conversation identifies your constraints and maps a path forward.
            </p>
            <Link
              href="/contact"
              style={{
                background: "#4F6EF7", color: "#fff",
                borderRadius: "7px", padding: "10px 20px",
                fontSize: "13px", fontWeight: 700,
                textDecoration: "none", display: "inline-block",
              }}
            >
              Schedule Assessment →
            </Link>
          </div>
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section style={{ background: "#060810", padding: "60px 24px 80px", borderTop: "1px solid #1C2235" }}>
          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            <Eyebrow>Continue Reading</Eyebrow>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2px", marginTop: "24px" }}>
              {related.map((r) => (
                <Link key={r.id} href={`/insights/${r.id}`} style={{ textDecoration: "none" }}>
                  <div className="card-hover" style={{ background: "#0F1525", padding: "24px" }}>
                    <Tag>{r.tag}</Tag>
                    <h3 style={{ color: "#F7F8FC", fontSize: "16px", fontWeight: 700, lineHeight: 1.4, margin: "12px 0 8px" }}>{r.title}</h3>
                    <p style={{ color: "#4F6EF7", fontSize: "13px", fontWeight: 600 }}>Read →</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
