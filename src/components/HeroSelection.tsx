import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "28px",
        alignItems: "center",
        padding: "20px 0 10px",
      }}
    >
      <div>
        <p
          style={{
          color: "var(--link-color)",
            fontWeight: 700,
            marginBottom: "10px",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            fontSize: "0.9rem",
          }}
        >
          Hello, I’m Raymond O. Pedriña
        </p>

        <h2
          style={{
            fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
            lineHeight: 1.2,
            margin: "0 0 16px",
            color: "var(--text-color)",
          }}
        >
          An aspiring web developer creating clean and practical user experiences.
        </h2>

        <p
          style={{
            color: "var(--text-color)",
            lineHeight: 1.8,
            fontSize: "1rem",
            marginBottom: "24px",
            maxWidth: "620px",
          }}
        >
          Currently focused on learning web development and building projects that help me grow with React and TypeScript.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/about"
            style={{
              textDecoration: "none",
            backgroundColor: "var(--link-color)",
            color: "#ffffff",
              padding: "12px 18px",
              borderRadius: "12px",
              fontWeight: 700,
              boxShadow: "0 8px 20px rgba(59, 130, 246, 0.2)",
            }}
          >
            About Me
          </Link>

          <Link
            to="/contact"
            style={{
              textDecoration: "none",
            backgroundColor: "var(--surface)",
            color: "var(--text-color)",
            border: "1px solid var(--border-color)",
              padding: "12px 18px",
              borderRadius: "12px",
              fontWeight: 700,
            }}
          >
            Contact Me
          </Link>
        </div>
      </div>

      <div
        style={{
          background: "linear-gradient(135deg, var(--surface), var(--surface-soft))",
          border: "1px solid var(--border-color)",
          borderRadius: "24px",
          padding: "28px",
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.2)",
        }}
      >
        <div
          style={{
            backgroundColor: "var(--surface-soft)",
            borderRadius: "18px",
            padding: "22px",
            border: "1px solid var(--border-color)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: "14px", color: "var(--text-color)" }}>
            Quick Snapshot
          </h3>

          <div style={{ display: "grid", gap: "14px" }}>
            <div>
              <p style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--text-color)" }}>
                Currently learning
              </p>
              <p style={{ margin: 0, color: "var(--text-color)" }}>
                React, TypeScript, React Router, and reusable UI components
              </p>
            </div>

            <div>
              <p style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--text-color)" }}>
                Interests
              </p>
              <p style={{ margin: 0, color: "var(--text-color)" }}>
                Frontend development, clean design, and responsive pages
              </p>
            </div>

            <div>
              <p style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--text-color)" }}>
                Goal
              </p>
              <p style={{ margin: 0, color: "var(--text-color)" }}>
                Become a confident full-stack developer and build useful projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}