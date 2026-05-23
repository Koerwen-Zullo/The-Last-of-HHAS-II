import { useContext } from "react";
import {
  Activity,
  CalendarDays,
  Clock3,
  ClipboardList,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";
import { BookingContext } from "../../context/PatientBookingContext";
import "../../static/CSS/HistoryPage.css";

const patientHistory = [
  {
    id: 1,
    full_name: "Emily Carter",
    appointment_date: "2026-05-02",
    appointment_type: "Consultation",
    reason_for_visit: "Routine blood pressure and wellness check",
    created_at: "2026-05-02T08:20:00",
  },
  {
    id: 2,
    full_name: "Emily Carter",
    appointment_date: "2026-04-15",
    appointment_type: "Follow-up",
    reason_for_visit: "Medication review and symptom follow-up",
    created_at: "2026-04-15T09:45:00",
  },
  {
    id: 3,
    full_name: "Emily Carter",
    appointment_date: "2026-03-28",
    appointment_type: "Check-up",
    reason_for_visit: "Seasonal allergy consult and general wellness",
    created_at: "2026-03-28T11:10:00",
  },
];

const doctorOverview = [
  {
    id: 1,
    patient_name: "Mia Santos",
    appointment_date: "2026-05-03",
    appointment_type: "Follow-up",
    reason_for_visit: "Medication review and symptom follow-up",
    created_at: "2026-05-03T10:15:00",
    status: "Scheduled",
  },
  {
    id: 2,
    patient_name: "Leo Navarro",
    appointment_date: "2026-05-04",
    appointment_type: "Check-up",
    reason_for_visit: "Preventive care and vaccine screening",
    created_at: "2026-05-04T13:40:00",
    status: "Ready",
  },
  {
    id: 3,
    patient_name: "Jasmine Rivera",
    appointment_date: "2026-05-05",
    appointment_type: "Consultation",
    reason_for_visit: "Respiratory concern and review of prior labs",
    created_at: "2026-05-05T08:05:00",
    status: "In review",
  },
];

const overviewStats = [
  {
    label: "Patient visits",
    value: patientHistory.length,
    note: "Recent patient records",
    Icon: Users,
  },
  {
    label: "Doctor queue",
    value: doctorOverview.length,
    note: "Appointments in focus",
    Icon: Stethoscope,
  },
  {
    label: "Pending follow-ups",
    value: 2,
    note: "Needs attention",
    Icon: Activity,
  },
  {
    label: "Next review",
    value: "May 2, 2026",
    note: "Upcoming patient session",
    Icon: CalendarDays,
  },
];

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const formatCreatedAt = (value) =>
  new Date(value).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export default function HistoryPage() {
  const { booking } = useContext(BookingContext);

  const patientName = booking?.fullName?.trim() || patientHistory[0].full_name;

  const visits = patientHistory.map((visit) => ({
    ...visit,
    full_name: patientName,
  }));

  return (
    <div className="history-page">
      <div className="history-page__content">
        <section className="history-page__card">
          <div className="history-page__intro">
            <div>
              <p className="history-page__eyebrow">Overview</p>
              <h1 className="history-page__title">
                Combined appointment overview for patients and doctors
              </h1>
              <p className="history-page__subtitle">
                A shared snapshot of recent patient activity and the doctor-facing
                appointments that need attention.
              </p>
            </div>

            <div className="history-page__patient-card">
              <div className="history-page__patient-meta">
                <UserRound size={18} />
                <span>Active patient</span>
              </div>
              <div className="history-page__patient-name">{patientName}</div>
              <div className="history-page__patient-count">
                {visits.length} patient records in view
              </div>
            </div>
          </div>
        </section>

        <section className="history-page__summary-grid">
          {overviewStats.map(({ label, value, note, Icon }) => (
            <article key={label} className="history-page__summary-card">
              <div className="history-page__summary-icon">
                <Icon size={18} color="#1f7a73" />
              </div>
              <p className="history-page__summary-label">{label}</p>
              <p className="history-page__summary-value">{value}</p>
              <p className="history-page__summary-note">{note}</p>
            </article>
          ))}
        </section>

        <section className="history-page__card history-page__profile-section">
          <div className="history-page__profile-header">
            <div>
              <p className="history-page__eyebrow">Patient overview</p>
              <h2 className="history-page__section-title">Patient history</h2>
              <p className="history-page__section-subtitle">
                Recent visits and the details most useful for patient follow-up.
              </p>
            </div>
          </div>

          <div className="history-page__timeline">
            <div className="history-page__timeline-line" />

            {visits.map((visit, index) => (
              <article
                key={visit.id}
                className="history-page__item"
                style={{ marginBottom: index === visits.length - 1 ? 0 : "22px" }}
              >
                <span className="history-page__marker" />

                <div className="history-page__item-card">
                  <div className="history-page__item-header">
                    <div>
                      <p className="history-page__visit-badge">Visit #{visit.id}</p>
                      <h3 className="history-page__visit-title">
                        {visit.appointment_type}
                      </h3>
                    </div>

                    <div className="history-page__created">
                      <Clock3 size={16} />
                      <span>Created at {formatCreatedAt(visit.created_at)}</span>
                    </div>
                  </div>

                  <div className="history-page__details">
                    <div>
                      <p className="history-page__detail-label">Full name</p>
                      <div className="history-page__detail-value">
                        <UserRound size={16} color="#1f7a73" />
                        {visit.full_name}
                      </div>
                    </div>

                    <div>
                      <p className="history-page__detail-label">Appointment date</p>
                      <div className="history-page__detail-value">
                        <CalendarDays size={16} color="#1f7a73" />
                        {formatDate(visit.appointment_date)}
                      </div>
                    </div>

                    <div>
                      <p className="history-page__detail-label">Type of visit</p>
                      <div className="history-page__detail-value">
                        {visit.appointment_type}
                      </div>
                    </div>
                  </div>

                  <div className="history-page__reason">
                    <p className="history-page__detail-label">Reason</p>
                    <div className="history-page__reason-text">
                      <ClipboardList
                        size={16}
                        color="#1f7a73"
                        style={{ marginTop: "3px" }}
                      />
                      <span>{visit.reason_for_visit}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="history-page__card">
          <div className="history-page__profile-header">
            <div>
              <p className="history-page__eyebrow">Doctor overview</p>
              <h2 className="history-page__section-title">Doctor workload</h2>
              <p className="history-page__section-subtitle">
                A concise doctor-side snapshot of appointments that are scheduled,
                ready, or under review.
              </p>
            </div>
          </div>

          <div className="history-page__doctor-list">
            {doctorOverview.map((entry) => (
              <article key={entry.id} className="history-page__doctor-item">
                <div className="history-page__doctor-row">
                  <div>
                    <p className="history-page__doctor-name">{entry.patient_name}</p>
                    <p className="history-page__doctor-subtitle">
                      {entry.appointment_type}
                    </p>
                  </div>
                  <span className="history-page__status-pill">{entry.status}</span>
                </div>

                <div className="history-page__doctor-meta">
                  <div>
                    <p className="history-page__detail-label">Appointment date</p>
                    <div className="history-page__detail-value">
                      <CalendarDays size={16} color="#1f7a73" />
                      {formatDate(entry.appointment_date)}
                    </div>
                  </div>

                  <div>
                    <p className="history-page__detail-label">Created at</p>
                    <div className="history-page__detail-value">
                      <Clock3 size={16} color="#1f7a73" />
                      {formatCreatedAt(entry.created_at)}
                    </div>
                  </div>

                  <div>
                    <p className="history-page__detail-label">Reason</p>
                    <div className="history-page__detail-value history-page__detail-value--reason">
                      <ClipboardList size={16} color="#1f7a73" />
                      <span>{entry.reason_for_visit}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
