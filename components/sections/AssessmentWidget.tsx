"use client";

import { useState } from "react";
import { ScoreBar } from "@/components/ui";

const QUESTIONS = [
  { q: "Revenue has grown consistently for 3+ years", key: "clarity" },
  { q: "Leadership executes without my daily involvement", key: "execution" },
  { q: "We have documented, repeatable revenue systems", key: "revenue" },
  { q: "Operations scale without proportional headcount", key: "ops" },
  { q: "We have a clear, active AI strategy", key: "ai" },
];

const SCORE_LABELS: Record<string, string> = {
  clarity: "Strategic Clarity",
  execution: "Execution Discipline",
  revenue: "Revenue Systems",
  ops: "Operational Excellence",
  ai: "AI Readiness",
};

const SCORE_COLORS: Record<string, string> = {
  clarity: "#4F6EF7",
  execution: "#22C9A0",
  revenue: "#F5A623",
  ops: "#E05FD8",
  ai: "#4F6EF7",
};

const YES_SCORES: Record<string, number> = {
  clarity: 82, execution: 78, revenue: 85, ops: 74, ai: 71,
};
const NO_SCORES: Record<string, number> = {
  clarity: 34, execution: 29, revenue: 41, ops: 38, ai: 22,
};

export default function AssessmentWidget() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = Object.keys(answers).length === QUESTIONS.length;

  function toggle(key: string, val: string) {
    setAnswers((prev) => ({ ...prev, [key]: val }));
  }

  return (
    <div
      style={{
        background: "#0F1525",
        border: "1px solid #1C2235",
        borderRadius: "16px",
        padding: "36px",
        width: "100%",
        maxWidth: "520px",
      }}
    >
      <p className="eyebrow" style={{ marginBottom: "8px" }}>
        Growth Readiness Assessment™
      </p>
      <h3
        style={{
          color: "#F7F8FC",
          fontSize: "19px",
          fontWeight: 700,
          lineHeight: 1.35,
          marginBottom: "24px",
        }}
      >
        Where does your company stand?
      </h3>

      {!submitted ? (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "24px" }}>
            {QUESTIONS.map(({ q, key }) => (
              <div
                key={key}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <span style={{ color: "#8892A4", fontSize: "13px", flex: 1, lineHeight: 1.5 }}>
                  {q}
                </span>
                <div style={{ display: "flex", gap: "6px" }}>
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      key={v}
                      onClick={() => toggle(key, v)}
                      style={{
                        padding: "5px 14px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                        border: answers[key] === v ? "none" : "1px solid #1C2235",
                        background:
                          answers[key] === v
                            ? v === "yes" ? "#4F6EF7" : "#E05FD8"
                            : "transparent",
                        color: answers[key] === v ? "#fff" : "#8892A4",
                        cursor: "pointer",
                        transition: "all 0.15s",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {v === "yes" ? "Yes" : "No"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => allAnswered && setSubmitted(true)}
            disabled={!allAnswered}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "8px",
              border: "none",
              background: allAnswered ? "#4F6EF7" : "#1C2235",
              color: allAnswered ? "#fff" : "#8892A4",
              fontWeight: 700,
              fontSize: "14px",
              cursor: allAnswered ? "pointer" : "not-allowed",
              transition: "all 0.2s",
            }}
          >
            See Your Scores →
          </button>

          {!allAnswered && (
            <p
              style={{
                color: "#8892A4",
                fontSize: "11px",
                marginTop: "8px",
                textAlign: "center",
              }}
            >
              Answer all five to reveal your results.
            </p>
          )}
        </>
      ) : (
        <div>
          <p style={{ color: "#8892A4", fontSize: "13px", marginBottom: "20px" }}>
            Your preliminary Growth Readiness profile:
          </p>

          {QUESTIONS.map(({ key }, i) => (
            <ScoreBar
              key={key}
              label={SCORE_LABELS[key]}
              value={answers[key] === "yes" ? YES_SCORES[key] : NO_SCORES[key]}
              color={SCORE_COLORS[key]}
              delay={i * 150}
            />
          ))}

          <div
            style={{
              marginTop: "20px",
              padding: "14px 16px",
              background: "#0A0E1A",
              borderRadius: "8px",
              borderLeft: "3px solid #F5A623",
            }}
          >
            <p
              style={{
                color: "#F5A623",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "5px",
              }}
            >
              This is your starting point — not your limit.
            </p>
            <p style={{ color: "#8892A4", fontSize: "12px", lineHeight: 1.6 }}>
              A full Growth Readiness Assessment gives you a complete strategic
              roadmap, not just scores.
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <a
              href="/contact"
              style={{
                flex: 1,
                background: "#4F6EF7",
                color: "#fff",
                borderRadius: "7px",
                padding: "10px",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
                textAlign: "center",
                display: "block",
              }}
            >
              Schedule Full Assessment
            </a>
            <button
              onClick={() => { setAnswers({}); setSubmitted(false); }}
              style={{
                background: "transparent",
                border: "1px solid #1C2235",
                color: "#8892A4",
                borderRadius: "7px",
                padding: "10px 14px",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Retake
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
