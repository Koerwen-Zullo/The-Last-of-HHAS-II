import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  UserRound,
  Shield,
  ClipboardList,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import AdminSidebar from "./AdminSidebar";

// Admin dashboard overview showing summary stats and recent activity.
export default function AdminPage() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard-summary")
      .then((response) => response.json())
      .then((data) => {
        setDashboardData(data);
      })
      .catch((error) => {
        console.warn("Unable to load admin dashboard summary", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const stats = dashboardData?.stats || {
    totalDoctors: 0,
    totalAdmins: 0,
    appointmentsThisWeek: 0,
    activeUsers: 0,
  };

  // hardcoded trends for demo purposes - replace with real data if available
  const cards = [
    {
      label: "Total Doctors",
      value: stats.totalDoctors,
      trend: "2 new this week",
      icon: UserRound,
      tone: "mint",
    },
    {
      label: "Total Admins",
      value: stats.totalAdmins,
      trend: "1 new this week",
      icon: Shield,
      tone: "blue",
    },
    {
      label: "Appointments (This Week)",
      value: stats.appointmentsThisWeek,
      trend: "12% vs last week",
      icon: Calendar,
      tone: "violet",
    },
    {
      label: "Active Users",
      value: stats.activeUsers,
      trend: "8% vs last week",
      icon: ClipboardList,
      tone: "amber",
    },
  ];

  const recentDoctors = dashboardData?.recentDoctors || [];
  const recentAdmins = dashboardData?.recentAdmins || [];

  const chartPoints = useMemo(() => {
    const registrations = dashboardData?.registrations || [];

    if (!registrations.length) {
      return {
        doctors: "20,180 540,180",
        admins: "20,190 540,190",
      };
    }

    const maxY = Math.max(
      ...registrations.map((row) =>
        Math.max(row.doctors || 0, row.admins || 0),
      ),
      1,
    );

    const stepX =
      registrations.length > 1 ? 520 / (registrations.length - 1) : 0;

    const doctors = registrations
      .map((row, index) => {
        const x = 20 + index * stepX;
        const y = 190 - ((row.doctors || 0) / maxY) * 140;
        return `${x},${y}`;
      })
      .join(" ");

    const admins = registrations
      .map((row, index) => {
        const x = 20 + index * stepX;
        const y = 190 - ((row.admins || 0) / maxY) * 140;
        return `${x},${y}`;
      })
      .join(" ");

    return { doctors, admins };
  }, [dashboardData]);

  return (
    <div className="admin-root">
      <AdminSidebar active="overview" />

      <main className="admin-content">
        <div className="admin-title-row">
          <div>
            <h1 className="admin-title">Admin Overview</h1>
            <p className="admin-subtitle">
              Welcome back! Here's what's happening in the system today.
            </p>
          </div>
          <button className="admin-date-btn">
            <Calendar size={14} />
            <span>May 22 - May 28, 2025</span>
          </button>
        </div>

        <section className="admin-cards">
          {loading && <div className="admin-muted">Loading dashboard...</div>}
          {cards.map((card) => (
            <article
              className="admin-stat-card"
              key={card.label}
              data-tone={card.tone}
            >
              <div className="admin-stat-top">
                <div className="admin-stat-icon">
                  <card.icon size={18} />
                </div>
                <div className="admin-stat-label">{card.label}</div>
              </div>
              <div className="admin-stat-value">{card.value}</div>
              <div className="admin-stat-foot">
                <div className="admin-stat-trend">
                  <ArrowUpRight size={13} />
                  {card.trend}
                </div>
                <Activity size={28} className="admin-spark" />
              </div>
            </article>
          ))}
        </section>

        <section className="admin-panels">
          <article className="admin-panel">
            <div className="admin-panel-head">
              <h2 className="admin-panel-title">Doctors Overview</h2>
              <button className="admin-chip">This Month</button>
            </div>
            <div className="admin-donut-wrap">
              <div
                className="admin-donut"
                aria-label="Doctors distribution chart"
              />
              <ul className="admin-legend">
                <li>
                  <span className="dot active" />
                  Active <em>9 (75%)</em>
                </li>
                <li>
                  <span className="dot inactive" />
                  Inactive <em>2 (16.7%)</em>
                </li>
                <li>
                  <span className="dot pending" />
                  Pending <em>1 (8.3%)</em>
                </li>
              </ul>
            </div>
          </article>

          <article className="admin-panel">
            <div className="admin-panel-head">
              <h2 className="admin-panel-title">New Registrations</h2>
              <button className="admin-chip">This Month</button>
            </div>
            <div className="admin-chart-box">
              <div className="admin-chart-grid" />
              <svg
                viewBox="0 0 560 220"
                className="admin-chart-svg"
                aria-label="Registrations chart"
              >
                <polyline
                  points={chartPoints.doctors}
                  className="line doctors"
                />
                <polyline points={chartPoints.admins} className="line admins" />
              </svg>
            </div>
          </article>
        </section>

        <section className="admin-panels">
          <article className="admin-panel">
            <div className="admin-panel-head">
              <h2 className="admin-panel-title">Recent Doctors</h2>
              <button
                className="admin-link-btn"
                onClick={() => navigate("/admin-view-doctors")}
              >
                View All
              </button>
            </div>
            <table className="admin-table">
              <tbody>
                {recentDoctors.map((doctor) => (
                  <tr key={doctor.id || doctor.email}>
                    <td>
                      <div className="admin-user-row">
                        <div className="admin-mini-avatar">
                          {doctor.name?.split(" ")[1]?.[0] || "D"}
                        </div>
                        <div>
                          <strong>{doctor.name || "-"}</strong>
                          <small>{doctor.specialty || "-"}</small>
                        </div>
                      </div>
                    </td>
                    <td>{doctor.email || "-"}</td>
                    <td>{doctor.date || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>

          <article className="admin-panel">
            <div className="admin-panel-head">
              <h2 className="admin-panel-title">Recent Admins</h2>
              <button
                className="admin-link-btn"
                onClick={() => navigate("/admin-view-admins")}
              >
                View All
              </button>
            </div>
            <table className="admin-table">
              <tbody>
                {recentAdmins.map((admin) => (
                  <tr key={admin.id || admin.email}>
                    <td>
                      <div className="admin-user-row">
                        <div className="admin-mini-avatar admin">
                          {admin.name?.split(" ")[1]?.[0] || "A"}
                        </div>
                        <strong>{admin.name || "-"}</strong>
                      </div>
                    </td>
                    <td>{admin.email || "-"}</td>
                    <td>{admin.date || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </section>
      </main>
    </div>
  );
}
