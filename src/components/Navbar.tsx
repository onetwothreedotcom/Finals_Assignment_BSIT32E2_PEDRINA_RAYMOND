import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext"; 

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    textDecoration: "none",
    color: isActive ? "var(--bg-color)" : "var(--text-color)",
    backgroundColor: isActive ? "var(--link-color)" : "transparent",
    fontWeight: isActive ? 700 : 600,
    padding: "10px 16px",
    borderRadius: "999px",
    transition: "all 0.2s ease",
  });

  const selectStyle = {
    padding: "6px 12px",
    borderRadius: "8px",
    border: "1px solid var(--link-color)",
    backgroundColor: "var(--bg-color)",
    color: "var(--text-color)",
    fontWeight: 600,
    cursor: "pointer",
    outline: "none",
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        backgroundColor: "var(--bg-color)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        {/* Logo / Site Name */}
        <div
          style={{
            fontWeight: 800,
            fontSize: "1.05rem",
            color: "var(--text-color)",
          }}
        >
          My Portfolio
        </div>

        {/* Nav Links */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <NavLink to="/" style={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/about" style={linkStyle}>
            About Me
          </NavLink>
          <NavLink to="/contact" style={linkStyle}>
            Contact Me
          </NavLink>
        </div>

        {/* Theme Dropdown */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <select
            style={selectStyle}
            value={theme}
            onChange={(e) => setTheme(e.target.value as any)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="ocean">Ocean</option>
            <option value="galaxy">Galaxy</option>
            <option value="sunset">Sunset</option>
          </select>
        </div>
      </div>
    </nav>
  );
}