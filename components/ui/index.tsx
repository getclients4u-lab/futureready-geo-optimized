"use client";

import { useState, useEffect, useRef } from "react";

// ── Section wrapper ───────────────────────────────────────────────────────────
export function Section({
  children,
  id,
  className = "",
  bg = "#0A0E1A",
  style = {},
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  bg?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      className={className}
      style={{ background: bg, padding: "100px 24px", ...style }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>{children}</div>
    </section>
  );
}

// ── Eyebrow label ─────────────────────────────────────────────────────────────
export function Eyebrow({
  children,
  color = "#4F6EF7",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <p
      style={{
        color,
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        marginBottom: "16px",
      }}
    >
      {children}
    </p>
  );
}

// ── Animated score bar ────────────────────────────────────────────────────────
export function ScoreBar({
  label,
  value,
  color = "#4F6EF7",
  delay = 0,
}: {
  label: string;
  value: number;
  color?: string;
  delay?: number;
}) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(value), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, delay]);

  return (
    <div ref={ref} style={{ marginBottom: "12px" }}>
      <div
        className="flex justify-between"
        style={{ marginBottom: "5px" }}
      >
        <span style={{ fontSize: "12px", color: "#8892A4", letterSpacing: "0.04em" }}>
          {label}
        </span>
        <span
          style={{
            fontSize: "12px",
            color,
            fontWeight: 700,
            fontFamily: "monospace",
          }}
        >
          {width}%
        </span>
      </div>
      <div
        style={{
          height: "3px",
          background: "#1C2235",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          className="score-bar"
          style={{
            height: "100%",
            width: `${width}%`,
            background: color,
            borderRadius: "2px",
          }}
        />
      </div>
    </div>
  );
}

// ── Fade-in-up wrapper ────────────────────────────────────────────────────────
export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── Tag / badge ───────────────────────────────────────────────────────────────
export function Tag({
  children,
  color = "#4F6EF7",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span
      style={{
        background: `${color}18`,
        color,
        borderRadius: "4px",
        padding: "3px 10px",
        fontSize: "11px",
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
}

// ── Primary button ────────────────────────────────────────────────────────────
export function Button({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}) {
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: "#4F6EF7", color: "#fff", border: "none" },
    secondary: { background: "transparent", color: "#F7F8FC", border: "1px solid #1C2235" },
    ghost: { background: "transparent", color: "#4F6EF7", border: "1px solid #4F6EF740" },
  };
  const sizes: Record<string, React.CSSProperties> = {
    sm: { padding: "8px 16px", fontSize: "13px" },
    md: { padding: "12px 24px", fontSize: "14px" },
    lg: { padding: "14px 28px", fontSize: "15px" },
  };

  const base: React.CSSProperties = {
    borderRadius: "8px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.2s",
    display: "inline-block",
    textDecoration: "none",
    ...styles[variant],
    ...sizes[size],
  };

  if (href) {
    return (
      <a href={href} style={base}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} style={base}>
      {children}
    </button>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({
  children,
  accentColor,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  accentColor?: string;
  onClick?: () => void;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={className}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#131929" : "#0F1525",
        padding: "28px",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.2s",
        cursor: onClick ? "pointer" : "default",
      }}
    >
      {accentColor && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: accentColor,
          }}
        />
      )}
      {children}
    </div>
  );
}
