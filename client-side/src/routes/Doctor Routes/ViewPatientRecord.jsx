import {
  Activity,
  CalendarDays,
  Clock3,
  ClipboardList,
  Stethoscope,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../static/CSS/ViewPatientRecord.css";
import { checkAuth } from "../../context/AuthContext";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default function ViewPatientRecord() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);

        const user = await checkAuth(navigate);
        if (!user) return;

        const res = await fetch(
          `${process.env.REACT_APP_API_URL}/api/load-patient-appointments-approved`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await res.json();

        if (data.status === "success") {
          setAppointments(data.appointments || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [navigate]);

  const stats = [
    {
      label: "Total history records",
      value: appointments.length,
      Icon: Users,
    },
  ];

  if (loading) {
    return <div className="view-patient-record">Loading...</div>;
  }

  return (
    <div className="view-patient-record">
      <div className="view-patient-record__content">
        {/* HEADER */}
        <section className="view-patient-record__overview-card">
          <div>
            <h1 className="view-patient-record__title">Patient Appointments</h1>
            <p className="view-patient-record__subtitle">
              List of all patient appointments assigned to you.
            </p>
          </div>

          <div className="view-patient-record__summary-grid">
            {stats.map(({ label, value, Icon }) => (
              <article key={label}>
                <Icon size={18} />
                <p>{label}</p>
                <p>{value}</p>
              </article>
            ))}
          </div>
        </section>

        {/* LIST ONLY */}
        <section className="view-patient-record__card">
          <div className="view-patient-record__list-header">
            <ClipboardList size={18} />
            <h2>All Appointments</h2>
          </div>

          {appointments.length === 0 ? (
            <p>No appointments found</p>
          ) : (
            appointments.map((record) => (
              <article
                key={record.id}
                className="view-patient-record__record-item"
              >
                <div>
                  <p className="view-patient-record__record-name">
                    {record.full_name}
                  </p>

                  <p className="view-patient-record__record-meta">
                    {record.appointment_type}
                  </p>
                </div>

                <div>
                  <p className="view-patient-record__record-date">
                    <CalendarDays size={14} />{" "}
                    {formatDate(record.date_of_visit)}
                  </p>

                  <span className="view-patient-record__record-badge">
                    {record.appointment_status || "No status"}
                  </span>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
