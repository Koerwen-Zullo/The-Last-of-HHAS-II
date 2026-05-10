import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, UserRound, Users, LogOut, KeyRound } from "lucide-react";
import "../static/CSS/SideBarPage.css";
import whiteLogoImg from "../static/images/whitelogo.png";

// Shared sidebar navigation for the admin pages.
export default function AdminSidebar({
  username = "ADMINISTRATOR",
  active = "overview",
}) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        avatarRef.current &&
        !avatarRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const initials = username
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const navItems = [
    {
      key: "overview",
      label: "Overview",
      hint: "Overview",
      Icon: Home,
      path: "/admin-page",
    },
    {
      key: "doctors",
      label: "View Doctors",
      hint: "View Doctors",
      Icon: UserRound,
      path: "/admin-view-doctors",
    },
    {
      key: "admins",
      label: "View Admins",
      hint: "View Admins",
      Icon: Users,
      path: "/admin-view-admins",
    },
  ];

  function handleLogout() {
    // Navigate to LoginPage when logging out from admin menu
    navigate("/login");
  }

  return (
    <aside className="fc-sidebar" aria-label="FlexiCare admin sidebar">
      <div className="fc-sidebar-top">
        <div
          className="fc-logo"
          onClick={() => navigate("/admin-page")}
          role="button"
          tabIndex={0}
          aria-label="Go to admin overview"
          title="Go to admin overview"
        >
          <div className="fc-logo-mark">
            <img src={whiteLogoImg} alt="FlexiCare" />
          </div>
        </div>

        <nav className="fc-nav" role="navigation">
          {navItems.map(({ key, label, hint, Icon, path }) => (
            <div
              key={key}
              className={`fc-nav-item ${active === key ? "active" : ""}`}
              onClick={() => navigate(path)}
              role="button"
              tabIndex={0}
              aria-label={hint}
              title={hint}
            >
              <span className="fc-icon-wrap" aria-hidden>
                <Icon size={18} className="fc-icon" />
              </span>
              <div className="fc-label">{label}</div>
            </div>
          ))}
        </nav>
      </div>

      <div className="fc-sidebar-bottom">
        <div className="fc-avatar-wrap">
          <button
            className="fc-avatar"
            onClick={() => setMenuOpen((v) => !v)}
            ref={avatarRef}
            aria-haspopup="true"
            aria-expanded={menuOpen}
            title={username}
          >
            {initials}
          </button>

          <div
            className={`fc-menu ${menuOpen ? "open" : ""}`}
            ref={menuRef}
            role="menu"
          >
            <div className="fc-menu-card">
              <div className="fc-menu-head">
                <div className="fc-menu-user">{username}</div>
                <div className="fc-menu-divider" aria-hidden />
              </div>
              <div className="fc-menu-label">ACCOUNT SETTINGS</div>
              <div className="fc-menu-section">
                <button className="fc-menu-item">
                  <KeyRound size={16} /> <span>Change Password</span>
                </button>
              </div>
              <div className="fc-menu-section">
                <button className="fc-menu-item logout" onClick={handleLogout}>
                  <LogOut size={16} /> <span>Log Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
