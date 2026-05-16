import React, { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import "../../static/CSS/SideBarPage.css";
import {
  CalendarCheck,
  FilePlus,
  FileSearch,
  ListChecks,
  History,
  UserRound,
  KeyRound,
  LogOut,
} from "lucide-react";
import whiteLogoImg from "../../static/images/whitelogo.png";

export default function DoctorSideBar({
  username = "JUAN DELA CRUZ",
  active = "create",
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
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };
  const initials = username
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const navItems = [
    {
      key: "create",
      label: "Create Patient Records",
      hint: "Create Patient Records",
      Icon: FilePlus,
    },
    {
      key: "appointments",
      label: "View Appt.",
      hint: "View Appointments",
      Icon: CalendarCheck,
    },
    {
      key: "queue",
      label: "View Queue",
      hint: "View Queue",
      Icon: ListChecks,
    },
    {
      key: "records",
      label: "View Patient Records",
      hint: "View Patient Records",
      Icon: FileSearch,
    },
  ];

  return (
    <aside className="fc-sidebar" aria-label="FlexiCare sidebar">
      <div className="fc-sidebar-top">
        <div className="fc-logo">
          <div className="fc-logo-mark">
            <img src={whiteLogoImg} alt="FlexiCare" />
          </div>
        </div>

        <nav className="fc-nav" role="navigation">
          {navItems.map(({ key, label, hint, Icon }) => (
            <div
              key={key}
              className={`fc-nav-item ${active === key ? "active" : ""}`}
              onClick={() => onNavigate(key)}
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
                <button className="fc-menu-item logout" onClick={handleLogout}>
                  <LogOut size={16} /> <span>Log Out</span>
                </button>
              </div>
              <div className="fc-menu-section">
                <button className="fc-menu-item">
                  <UserRound size={16} /> <span>Profile</span>
                </button>
                <button className="fc-menu-item">
                  <KeyRound size={16} /> <span>Change Password</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
