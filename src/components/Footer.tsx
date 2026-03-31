export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-color)",
        marginTop: "48px",
        backgroundColor: "var(--surface-soft)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "24px 20px",
          textAlign: "center",
          color: "var(--text-color)",
          lineHeight: 1.7,
        }}
      >
        <p style={{ margin: "0 0 6px", fontWeight: 600, color: "var(--text-color)" }}>
          Thanks for visiting~~~~
        </p>
        <p style={{ margin: 0 }}>
          © 2026 Raymond O. Pedriña. Built with React and TypeScript.
        </p>
      </div>
    </footer>
  );
}