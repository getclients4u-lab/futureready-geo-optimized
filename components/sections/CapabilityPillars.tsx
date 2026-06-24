import Link from "next/link";
import { Eyebrow, FadeIn } from "@/components/ui";
import { PARTNERS } from "@/lib/data";

export default function CapabilityPillars() {
  return (
    <section style={{ background: "#060810", padding: "100px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <div
            className="flex flex-wrap justify-between items-end gap-8"
            style={{ marginBottom: "56px" }}
          >
            <div style={{ maxWidth: "520px" }}>
              <Eyebrow color="#22C9A0">Our Capabilities</Eyebrow>
              <h2
                className="display-md"
                style={{ color: "#F7F8FC", marginBottom: "14px" }}
              >
                Three disciplines. One firm.
              </h2>
              <p style={{ color: "#8892A4", fontSize: "17px", lineHeight: 1.75 }}>
                FutureReady Advisors is built on an equal partnership — each
                partner owns a distinct capability domain. Together, they cover
                every dimension of the founder-led scaling challenge.
              </p>
            </div>
            <Link
              href="/leadership"
              style={{
                color: "#4F6EF7",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid #1C2235",
                borderRadius: "8px",
                padding: "10px 18px",
                whiteSpace: "nowrap",
              }}
            >
              Meet the Team →
            </Link>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2px",
          }}
        >
          {PARTNERS.map((p, i) => (
            <FadeIn key={p.id} delay={i * 100}>
              <div
                className="card-hover"
                style={{
                  background: "#0F1525",
                  padding: "32px 28px",
                  position: "relative",
                  overflow: "hidden",
                  height: "100%",
                }}
              >
                {/* Top accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: p.color,
                  }}
                />

                {/* Avatar + name */}
                <div
                  className="flex items-start gap-4"
                  style={{ marginBottom: "20px" }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      background: `${p.color}1A`,
                      border: `2px solid ${p.color}35`,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        color: p.color,
                        fontWeight: 800,
                        fontSize: "15px",
                      }}
                    >
                      {p.initials}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#F7F8FC",
                        fontWeight: 800,
                        fontSize: "17px",
                      }}
                    >
                      {p.name}
                    </div>
                    <div
                      style={{
                        color: p.color,
                        fontSize: "12px",
                        fontWeight: 600,
                        marginTop: "3px",
                      }}
                    >
                      {p.title}
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    color: "#8892A4",
                    fontSize: "14px",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                  }}
                >
                  {p.bio}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {p.expertise.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: `${p.color}14`,
                        color: p.color,
                        borderRadius: "4px",
                        padding: "3px 9px",
                        fontSize: "11px",
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
