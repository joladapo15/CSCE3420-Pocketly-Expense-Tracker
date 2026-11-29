import { NavLink } from "react-router-dom";
import "./sidebar.css";

export default function Sidebar({
  user,
  onLogout,
  isOpen = false,
  onClose,
}) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <aside
      id="app-sidebar"
      className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
    >
      <div className="sidebar-heading">
        <div className="sidebar-logo">POCKETLY</div>

        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          ×
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={navClass} onClick={onClose}>
          Dashboard
        </NavLink>

        <NavLink to="/transactions" className={navClass} onClick={onClose}>
          Transactions
        </NavLink>

        <NavLink to="/profile" className={navClass} onClick={onClose}>
          Profile
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>

          <div>
            <div className="sidebar-name" title={user.name}>
              {user.name}
            </div>

            <div className="sidebar-email" title={user.email}>
              {user.email}
            </div>
          </div>
        </div>

        <button className="sidebar-logout" onClick={onLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}