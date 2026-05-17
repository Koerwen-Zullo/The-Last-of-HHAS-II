import React, { useEffect, useRef, useState } from "react";
import { Home, UserRound, Users, User, KeyRound, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../../static/CSS/SideBarPage.css";
import whiteLogoImg from "../../static/images/whitelogo.png";

export default function AdminSidebar({
  username = "ADMINISTRATOR",
  active = "home",
  onNavigate = () => {},
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const avatarRef = useRef(null);
  const navigate = useNavigate();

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
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // SAME PATTERN AS PATIENT SIDEBAR
  const navItems = [
    { key: "home", label: "Home", hint: "Home", Icon: Home },
    { key: "doctors", label: "Doctors", hint: "View Doctors", Icon: UserRound },
    { key: "admins", label: "Admins", hint: "View Admins", Icon: Users },
    {
      key: "registeradmins",
      label: "Register Admin",
      hint: "Register Admin",
      Icon: User,
    },
    {
      key: "registerdoctors",
      label: "Register Doctor",
      hint: "Register Doctor",
      Icon: User,
    },
  ];

  function handleLogout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <aside className="fc-sidebar" aria-label="Admin sidebar">
      {/* TOP */}
      <div className="fc-sidebar-top">
        {/* LOGO (same behavior style) */}
        <div className="fc-logo">
          <div className="fc-logo-mark">
            <img src={whiteLogoImg} alt="Logo" />
          </div>
        </div>

        {/* NAV */}
        <nav className="fc-nav" role="navigation">
          {navItems.map(({ key, label, hint, Icon }) => (
            <div
              key={key}
              className={`fc-nav-item ${active === key ? "active" : ""}`}
              onClick={() => {
                onNavigate(key);
              }}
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

      {/* BOTTOM (same pattern as patient sidebar) */}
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
                <div className="fc-menu-divider" />
              </div>

              <div className="fc-menu-label">ACCOUNT SETTINGS</div>

              <div className="fc-menu-section">
                <button className="fc-menu-item">
                  <KeyRound size={16} />
                  <span>Change Password</span>
                </button>
              </div>

              <div className="fc-menu-section">
                <button className="fc-menu-item logout" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
