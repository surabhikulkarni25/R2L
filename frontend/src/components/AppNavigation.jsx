import { NavLink } from "react-router-dom";
import brandMark from "../assets/r2l-mark.svg";

const navigation = [
  { to: "/dashboard", label: "Dashboard", icon: "◫" },
  { to: "/services", label: "Services", icon: "▤" },
  { to: "/drills", label: "Recovery Drills", icon: "↻" },
  { to: "/results", label: "Recovery Results", icon: "◷" },
  { to: "/insights", label: "Insights", icon: "⌁" },
];

export default function AppNavigation() {
  return (
    <aside className="sidebar">
      <a className="brand" href="/dashboard" aria-label="R2L Dashboard">
        <img src={brandMark} alt="" className="brand-mark" />
        <span className="brand-copy">
          <strong>R2L</strong>
          <small>RECOVERY READINESS</small>
        </span>
      </a>

      <div className="nav-section-label">WORKSPACE</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="environment-tag">PLATFORM STATUS</div>
        <div className="sidebar-status">
          <span className="status-dot" aria-hidden="true" />
          Systems operational
        </div>
        <div className="sidebar-version">Recovery Readiness Lab</div>
      </div>
    </aside>
  );
}
