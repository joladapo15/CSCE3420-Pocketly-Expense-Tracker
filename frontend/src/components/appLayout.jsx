import { useEffect, useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "./sidebar";
import { getProfile } from "../api/profile";
import "./appLayout.css";

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    getProfile()
      .then((profile) => {
        setUser({
          name: profile.full_name,
          email: profile.email,
        });
      })
      .catch((err) => {
        console.error("Failed to load user:", err);
      });
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-layout">
      <header className="mobile-header">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="app-sidebar"
        >
          ☰
        </button>

        <span className="mobile-logo">POCKETLY</span>
      </header>

      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {user && (
        <Sidebar
          user={user}
          onLogout={handleLogout}
          isOpen={menuOpen}
          onClose={() => setMenuOpen(false)}
        />
      )}

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}