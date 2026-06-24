import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background: "#0A0E1A",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "480px" }}>
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "64px",
            fontWeight: 900,
            color: "#1C2235",
            lineHeight: 1,
            marginBottom: "24px",
          }}
        >
          404
        </p>
        <h1
          style={{
            color: "#F7F8FC",
            fontSize: "26px",
            fontWeight: 700,
            marginBottom: "14px",
          }}
        >
          Page not found.
        </h1>
        <p
          style={{
            color: "#8892A4",
            fontSize: "16px",
            lineHeight: 1.7,
            marginBottom: "32px",
          }}
        >
          The page you're looking for doesn't exist. Try navigating back to the
          homepage or scheduling an assessment.
        </p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link
            href="/"
            style={{
              background: "#4F6EF7",
              color: "#fff",
              borderRadius: "8px",
              padding: "12px 24px",
              fontSize: "14px",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            style={{
              background: "transparent",
              color: "#F7F8FC",
              border: "1px solid #1C2235",
              borderRadius: "8px",
              padding: "12px 24px",
              fontSize: "14px",
              fontWeight: 600,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
