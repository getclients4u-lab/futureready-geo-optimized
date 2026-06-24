"use client";

import Link from "next/link";
import { useState } from "react";
import { Eyebrow, FadeIn, Tag } from "@/components/ui";
import { SOLUTIONS, AI_CAPABILITIES, INSIGHTS } from "@/lib/data";

// ── Solutions Preview ─────────────────────────────────────────────────────────
export function SolutionsPreview() {
  const [active, setActive] = useState(0);
  const sol = SOLUTIONS[active];

  return (
    <section style={{ background: "#0A0E1A", padding: "100px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <Eyebrow>Signature Offers</Eyebrow>
          <h2
            className="display-md"
            style={{ color: "#F7F8FC", marginBottom: "40px", maxWidth: "520px" }}
          >
            Three ways to engage. One direction: forward.
          </h2>
        </FadeIn>

        {/* Tab switcher */}
        <div
          className="flex flex-wrap gap-2"
          style={{ marginBottom: "40px" }}
        >
          {SOLUTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s",
                background: active === i ? "#4F6EF7" : "#0F1525",
                color: active === i ? "#fff" : "#8892A4",
                border: active === i ? "none" : "1px solid #1C2235",
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "40px",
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
            <h3
              className="display-sm"
              style={{ color: "#F7F8FC", marginBottom: "10px" }}
            >
              {sol.name}
            </h3>
            <p
              style={{
                color: "#4F6EF7",
                fontSize: "15px",
                fontWeight: 600,
                marginBottom: "14px",
              }}
            >
              {sol.tagline}
            </p>
            <p
              style={{
                color: "#8892A4",
                fontSize: "16px",
                lineHeight: 1.75,
                marginBottom: "28px",
              }}
            >
              {sol.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/solutions#${sol.id}`}
                style={{
                  background: "#4F6EF7",
                  color: "#fff",
                  borderRadius: "8px",
                  padding: "11px 22px",
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                {sol.cta} →
              </Link>
              <Link
                href="/contact"
                style={{
                  color: "#8892A4",
                  fontSize: "14px",
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "11px 0",
                }}
              >
                Schedule a call
              </Link>
            </div>
          </div>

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
                marginBottom: "18px",
              }}
            >
              What You Receive
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {sol.deliverables.map((d) => (
                <div
                  key={d}
                  className="flex items-center gap-3"
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      background: "#4F6EF7",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ color: "#F7F8FC", fontSize: "15px" }}>{d}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: "24px",
                paddingTop: "18px",
                borderTop: "1px solid #1C2235",
              }}
            >
              <p style={{ color: "#8892A4", fontSize: "12px", marginBottom: "4px" }}>
                Format
              </p>
              <p style={{ color: "#F7F8FC", fontSize: "14px", fontWeight: 600 }}>
                {sol.format}
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <Link
            href="/solutions"
            style={{
              color: "#8892A4",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            View all solutions and pricing details →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ── AI Preview ────────────────────────────────────────────────────────────────
export function AIPreview() {
  return (
    <section style={{ background: "#060810", padding: "100px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <div
            className="flex flex-wrap justify-between items-end gap-8"
            style={{ marginBottom: "56px" }}
          >
            <div style={{ maxWidth: "600px" }}>
              <Eyebrow color="#22C9A0">AI Transformation Hub</Eyebrow>
              <h2
                className="display-md"
                style={{ color: "#F7F8FC", marginBottom: "14px" }}
              >
                Practical AI adoption.
                <br />
                Not hype.
              </h2>
              <p style={{ color: "#8892A4", fontSize: "17px", lineHeight: 1.75 }}>
                Most AI firms sell technology. FutureReady Advisors sells
                outcomes: strategy, governance, workforce design, and leadership
                alignment. We help SMB leadership teams adopt AI in a way that
                actually sticks.
              </p>
            </div>
            <Link
              href="/ai-transformation"
              style={{
                color: "#22C9A0",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid #1C2235",
                borderRadius: "8px",
                padding: "10px 18px",
                whiteSpace: "nowrap",
              }}
            >
              Explore AI Services →
            </Link>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "2px",
          }}
        >
          {AI_CAPABILITIES.map((cap, i) => (
            <FadeIn key={cap.id} delay={i * 70}>
              <div
                className="card-hover"
                style={{
                  background: "#0A0E1A",
                  padding: "26px 22px",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    color: "#22C9A0",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    marginBottom: "10px",
                  }}
                >
                  {`0${i + 1}`}
                </div>
                <h3
                  style={{
                    color: "#F7F8FC",
                    fontSize: "15px",
                    fontWeight: 700,
                    marginBottom: "9px",
                  }}
                >
                  {cap.title}
                </h3>
                <p style={{ color: "#8892A4", fontSize: "13px", lineHeight: 1.65 }}>
                  {cap.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA bar */}
        <FadeIn delay={200}>
          <div
            className="flex flex-wrap justify-between items-center gap-6"
            style={{
              marginTop: "48px",
              background: "linear-gradient(135deg, rgba(79,110,247,0.10), rgba(34,201,160,0.07))",
              border: "1px solid rgba(79,110,247,0.20)",
              borderRadius: "16px",
              padding: "32px 36px",
            }}
          >
            <div>
              <h3
                style={{
                  color: "#F7F8FC",
                  fontSize: "21px",
                  fontWeight: 800,
                  marginBottom: "6px",
                }}
              >
                Request a Digital Workforce Blueprint™
              </h3>
              <p style={{ color: "#8892A4", fontSize: "14px" }}>
                Find out exactly where AI creates immediate leverage in your
                organization.
              </p>
            </div>
            <Link
              href="/contact"
              style={{
                background: "#4F6EF7",
                color: "#fff",
                borderRadius: "10px",
                padding: "13px 26px",
                fontSize: "14px",
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Start the Conversation →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── Insights Preview ──────────────────────────────────────────────────────────
export function InsightsPreview() {
  const shown = INSIGHTS.slice(0, 3);

  return (
    <section style={{ background: "#0A0E1A", padding: "100px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <FadeIn>
          <div
            className="flex flex-wrap justify-between items-end gap-6"
            style={{ marginBottom: "48px" }}
          >
            <div>
              <Eyebrow color="#F5A623">Insights</Eyebrow>
              <h2
                className="display-md"
                style={{ color: "#F7F8FC" }}
              >
                Frameworks, not opinions.
              </h2>
            </div>
            <Link
              href="/insights"
              style={{
                color: "#8892A4",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid #1C2235",
                borderRadius: "8px",
                padding: "10px 18px",
              }}
            >
              View All Articles →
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
          {shown.map((ins, i) => (
            <FadeIn key={ins.id} delay={i * 80}>
              <Link
                href={`/insights/${ins.id}`}
                style={{ textDecoration: "none", display: "block" }}
              >
                <div
                  className="card-hover"
                  style={{ background: "#0F1525", padding: "28px", height: "100%" }}
                >
                  <div
                    className="flex justify-between items-center"
                    style={{ marginBottom: "16px" }}
                  >
                    <Tag>{ins.tag}</Tag>
                    <span style={{ color: "#8892A4", fontSize: "11px" }}>
                      {ins.readTime}
                    </span>
                  </div>
                  <h3
                    style={{
                      color: "#F7F8FC",
                      fontSize: "17px",
                      fontWeight: 700,
                      lineHeight: 1.4,
                      marginBottom: "12px",
                    }}
                  >
                    {ins.title}
                  </h3>
                  <p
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
                    style={{ borderTop: "1px solid #1C2235", paddingTop: "14px" }}
                  >
                    <span style={{ color: "#8892A4", fontSize: "12px" }}>
                      {ins.author} · {ins.date}
                    </span>
                    <span style={{ color: "#4F6EF7", fontSize: "13px", fontWeight: 600 }}>
                      Read →
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Home CTA ──────────────────────────────────────────────────────────────────
export function HomeCTA() {
  return (
    <section style={{ background: "#060810", padding: "100px 24px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <div
            className="inline-flex items-center gap-2"
            style={{
              background: "rgba(79,110,247,0.10)",
              border: "1px solid rgba(79,110,247,0.28)",
              borderRadius: "100px",
              padding: "6px 16px",
              marginBottom: "28px",
            }}
          >
            <span style={{ color: "#4F6EF7", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em" }}>
              READY TO START?
            </span>
          </div>

          <h2
            className="display-lg"
            style={{ color: "#F7F8FC", marginBottom: "20px" }}
          >
            Build the company your
            <br />
            <span className="gradient-text">growth demands.</span>
          </h2>

          <p
            style={{
              color: "#8892A4",
              fontSize: "18px",
              lineHeight: 1.75,
              marginBottom: "40px",
              maxWidth: "580px",
              margin: "0 auto 40px",
            }}
          >
            Schedule a Growth Readiness Assessment. In one conversation,
            we'll identify your biggest constraints and show you exactly what
            a path forward looks like.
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
              Schedule Your Assessment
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
              View Solutions
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
