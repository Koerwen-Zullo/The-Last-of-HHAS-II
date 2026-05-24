import {
  BellRing,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Stethoscope,
  Users,
} from "lucide-react";
import "../../static/CSS/ViewQueuePage.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { checkAuth } from "../../context/AuthContext";
const metrics = [
  {
    label: "Patients waiting",
    value: "12",
    detail: "Across today’s scheduled appointments",
    Icon: Users,
  },
  {
    label: "Currently serving",
    value: "03",
    detail: "Patient numbers being handled right now",
    Icon: Stethoscope,
  },
  {
    label: "Avg. wait",
    value: "18 min",
    detail: "Estimated time before the next turn",
    Icon: Clock3,
  },
  {
    label: "Completed today",
    value: "08",
    detail: "Appointments completed so far this shift",
    Icon: CheckCircle2,
  },
];

const queueEntries = [
  {
    number: 14,
    patient: "Juan Dela Cruz",
    priority: "Routine",
    status: "Waiting",
    checkIn: "09:15 AM",
    reason: "General checkup",
  },
  {
    number: 15,
    patient: "Mia Santos",
    priority: "Urgent",
    status: "Serving",
    checkIn: "09:24 AM",
    reason: "Follow-up exam",
  },
  {
    number: 16,
    patient: "Leo Navarro",
    priority: "High",
    status: "Waiting",
    checkIn: "09:27 AM",
    reason: "Blood pressure review",
  },
  {
    number: 13,
    patient: "Ana Villanueva",
    priority: "Routine",
    status: "Completed",
    checkIn: "08:55 AM",
    reason: "Vaccination",
  },
];

export default function ViewQueuePage() {
  const navigate = useNavigate();
  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();
  });
  return (
    <div className="doctor-queue-page">
      <section className="doctor-queue-card">
        <div className="doctor-queue-header">
          <div>
            <p className="page-kicker">Doctor Queue Overview</p>
            <h1>Live queue status</h1>
            <p className="doctor-queue-subtitle">
              Monitor your current workload, track patients waiting, and keep
              your consultation flow organized with a clean queue overview.
            </p>
          </div>
          <div className="doctor-queue-pill">
            <BellRing size={16} />
            <span>Updated live</span>
          </div>
        </div>

        <div className="doctor-queue-metrics">
          {metrics.map(({ label, value, detail, Icon }) => (
            <div className="metric-card" key={label}>
              <span className="metric-label">{label}</span>
              <strong>{value}</strong>
              <span>{detail}</span>
              <Icon size={20} style={{ marginTop: 12, color: "#1f7a73" }} />
            </div>
          ))}
        </div>

        <div className="doctor-queue-layout">
          <div className="queue-board">
            <div className="section-heading">
              <div>
                <h2>Queue board</h2>
                <p>Patients in the current consultation flow.</p>
              </div>
            </div>

            <div className="queue-table-wrap">
              <table className="queue-table">
                <thead>
                  <tr>
                    <th>Queue #</th>
                    <th>Patient</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Check-in</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {queueEntries.map((entry) => (
                    <tr key={entry.number}>
                      <td className="queue-number">#{entry.number}</td>
                      <td>{entry.patient}</td>
                      <td>
                        <span className="priority-tag">{entry.priority}</span>
                      </td>
                      <td>
                        <span className={`queue-status ${entry.status}`}>
                          {entry.status}
                        </span>
                      </td>
                      <td>{entry.checkIn}</td>
                      <td>{entry.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="queue-side-panel">
            <div className="current-call-card">
              <h3>Current call</h3>
              <p>Patient currently being attended in the examination room.</p>
              <span className="current-number">#15</span>
              <p style={{ marginTop: 8 }}>Mia Santos • Follow-up exam</p>
            </div>

            <div className="next-up-card">
              <h3>Next up</h3>
              <p>Patients who should be prepared for the next consult round.</p>
              <ul className="next-up-list">
                <li>#14 Juan Dela Cruz</li>
                <li>#16 Leo Navarro</li>
              </ul>
            </div>

            <div className="note-card">
              <h3>Quick reminders</h3>
              <ul>
                <li>
                  Confirm room availability before calling the next patient.
                </li>
                <li>Use the queue board to keep patient flow predictable.</li>
                <li>
                  Update patient status when consultation starts and ends.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
