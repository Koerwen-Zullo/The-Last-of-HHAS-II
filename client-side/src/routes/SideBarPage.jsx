import React, { useEffect, useRef, useState } from "react";
import { navigate, useNavigate, useParams } from "react-router-dom";
import "../static/CSS/SideBarPage.css";
import {
  Home,
  Calendar,
  List,
  History,
  UserRound,
  KeyRound,
  LogOut,
} from "lucide-react";
import whiteLogoImg from "../static/images/whitelogo.png";

export default function SideBarPage({
  active = "book",
  onNavigate = () => {},
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const avatarRef = useRef(null);
  const { id } = useParams();
  const [username, setUsername] = useState("");
  useEffect(() => {
    async function getFullName() {
      try {
        const id = localStorage.getItem("user_id");
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/api/profile/patient/${id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await response.json();

        if (data.status === "success") {
          setUsername(`${data.profile.first_name} ${data.profile.last_name}`);
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    }

    getFullName();
  }, [id]);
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

  const navigate = useNavigate();
  function handleLogout() {
    localStorage.clear();
    navigate("/");
  }
  const navItems = [
    { key: "book", label: "Book", hint: "Book Appointment", Icon: Calendar },
    {
      key: "history",
      label: "History",
      hint: "Appointment History",
      Icon: History,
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
                <button
                  className="fc-menu-item"
                  onClick={() => {
                    const userId = localStorage.getItem("user_id");
                    console.log(userId);
                    navigate(`/profile/patient/${userId}`);
                  }}
                >
                  <UserRound size={16} /> <span>Profile</span>
                </button>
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
