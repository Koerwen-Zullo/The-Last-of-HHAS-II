import {
  Activity,
  CalendarDays,
  Clock3,
  ClipboardList,
  Phone,
  Stethoscope,
  UserRound,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../static/CSS/ViewPatientRecord.css";
import { checkAuth } from "../../context/AuthContext";
const patientRecords = [
  {
    id: 1,
    full_name: "Jane Doe Smith",
    appointment_date: "2026-05-02",
    appointment_time: "09:30 AM",
    contact_number: "+63 912 345 6789",
    doctor_of_choice: "Dr. Maria Santos",
    appointment_type: "Consultation",
    reason_for_visit: "Routine check-up and follow-up on previous lab results.",
    status: "Ready for review",
  },
  {
    id: 2,
    full_name: "Amina Reyes",
    appointment_date: "2026-05-03",
    appointment_time: "01:00 PM",
    contact_number: "+63 908 765 4321",
    doctor_of_choice: "Dr. Maria Santos",
    appointment_type: "Follow-up",
    reason_for_visit:
      "Medication review and symptom follow-up after recent lab changes.",
    status: "Scheduled",
  },
  {
    id: 3,
    full_name: "Leo Cruz",
    appointment_date: "2026-05-04",
    appointment_time: "11:15 AM",
    contact_number: "+63 917 890 1234",
    doctor_of_choice: "Dr. Carlo Flores",
    appointment_type: "Check-up",
    reason_for_visit:
      "Preventive care and vaccine screening for the upcoming season.",
    status: "In review",
  },
  {
    id: 4,
    full_name: "Nia Chen",
    appointment_date: "2026-05-05",
    appointment_time: "08:45 AM",
    contact_number: "+63 999 112 3344",
    doctor_of_choice: "Dr. Maria Santos",
    appointment_type: "Consultation",
    reason_for_visit:
      "Respiratory concern and review of prior laboratory results.",
    status: "Pending",
  },
];

const patientRecord = patientRecords[0];

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const overviewStats = [
  {
    label: "Total patient records",
    value: patientRecords.length,
    note: "Across the current doctor review list",
    Icon: Users,
  },
  {
    label: "Consultation visits",
    value: patientRecords.filter(
      (record) => record.appointment_type === "Consultation",
    ).length,
    note: "Medical consultations scheduled this week",
    Icon: Stethoscope,
  },
  {
    label: "Pending follow-ups",
    value: patientRecords.filter((record) => record.status === "Pending")
      .length,
    note: "Records that need action before the next clinic day",
    Icon: Activity,
  },
  {
    label: "Next review date",
    value: formatDate(patientRecords[1].appointment_date),
    note: "Earliest upcoming consultation in the current lineup",
    Icon: CalendarDays,
  },
];

export default function ViewPatientRecord() {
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
    <div className="view-patient-record">
      <div className="view-patient-record__content">
        <section className="view-patient-record__overview-card">
          <div className="view-patient-record__overview-intro">
            <div>
              <p className="view-patient-record__eyebrow">
                Patient record overview
              </p>
              <h1 className="view-patient-record__title">
                Everything you need to review patient records at a glance
              </h1>
              <p className="view-patient-record__subtitle">
                A high-level snapshot of the current patient records, including
                upcoming appointments, follow-up needs, and the key details
                doctors review before consultation.
              </p>
            </div>

            <div className="view-patient-record__patient-card">
              <div className="view-patient-record__patient-meta">
                <ShieldCheck size={18} />
                <span>Current focus</span>
              </div>
              <div className="view-patient-record__patient-name">
                {patientRecord.full_name}
              </div>
              <div className="view-patient-record__patient-count">
                {patientRecord.status}
              </div>
            </div>
          </div>

          <div className="view-patient-record__summary-grid">
            {overviewStats.map(({ label, value, note, Icon }) => (
              <article
                key={label}
                className="view-patient-record__summary-card"
              >
                <div className="view-patient-record__summary-icon">
                  <Icon size={18} color="#1f7a73" />
                </div>
                <p className="view-patient-record__summary-label">{label}</p>
                <p className="view-patient-record__summary-value">{value}</p>
                <p className="view-patient-record__summary-note">{note}</p>
              </article>
            ))}
          </div>

          <div className="view-patient-record__overview-lists">
            <div className="view-patient-record__list-card">
              <div className="view-patient-record__list-header">
                <ClipboardList size={18} color="#1f7a73" />
                <h2>All patient records</h2>
              </div>

              {patientRecords.map((record) => (
                <article
                  key={record.id}
                  className="view-patient-record__record-item"
                >
                  <div>
                    <p className="view-patient-record__record-name">
                      {record.full_name}
                    </p>
                    <p className="view-patient-record__record-meta">
                      {record.appointment_type} • {record.doctor_of_choice}
                    </p>
                  </div>

                  <div className="view-patient-record__record-meta-column">
                    <p className="view-patient-record__record-date">
                      {formatDate(record.appointment_date)}
                    </p>
                    <span className="view-patient-record__record-badge">
                      {record.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="view-patient-record__list-card view-patient-record__list-card--focus">
              <div className="view-patient-record__list-header">
                <Clock3 size={18} color="#1f7a73" />
                <h2>Key highlights</h2>
              </div>

              <div className="view-patient-record__focus-panel">
                <p className="view-patient-record__focus-title">
                  Most recent review
                </p>
                <p className="view-patient-record__focus-text">
                  {patientRecord.full_name} has a{" "}
                  {patientRecord.appointment_type.toLowerCase()} on{" "}
                  {formatDate(patientRecord.appointment_date)} at{" "}
                  {patientRecord.appointment_time}.
                </p>
              </div>

              <div className="view-patient-record__focus-panel">
                <p className="view-patient-record__focus-title">
                  Important note
                </p>
                <p className="view-patient-record__focus-text">
                  {patientRecord.reason_for_visit}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="view-patient-record__card">
          <div className="view-patient-record__intro">
            <div>
              <p className="view-patient-record__eyebrow">Patient Record</p>
              <h1 className="view-patient-record__title">
                Appointment details for {patientRecord.full_name}
              </h1>
              <p className="view-patient-record__subtitle">
                A doctor-facing overview of the scheduled appointment and the
                notes you need before the visit.
              </p>
            </div>

            <div className="view-patient-record__patient-card">
              <div className="view-patient-record__patient-meta">
                <ShieldCheck size={18} />
                <span>Appointment type</span>
              </div>
              <div className="view-patient-record__patient-name">
                {patientRecord.appointment_type}
              </div>
              <div className="view-patient-record__patient-count">
                {patientRecord.status}
              </div>
            </div>
          </div>
        </section>

        <section className="view-patient-record__card view-patient-record__profile-section">
          <div className="view-patient-record__profile-header">
            <div>
              <p className="view-patient-record__eyebrow">Visit details</p>
              <h2 className="view-patient-record__section-title">
                Patient appointment summary
              </h2>
              <p className="view-patient-record__section-subtitle">
                Key information for the consultation arranged in the same style
                as the patient history page.
              </p>
            </div>
          </div>

          <div className="view-patient-record__details-grid">
            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">Full name</p>
              <div className="view-patient-record__detail-value">
                <UserRound size={16} color="#1f7a73" />
                <span>{patientRecord.full_name}</span>
              </div>
            </article>

            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">
                Appointment date
              </p>
              <div className="view-patient-record__detail-value">
                <CalendarDays size={16} color="#1f7a73" />
                <span>{formatDate(patientRecord.appointment_date)}</span>
              </div>
            </article>

            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">
                Appointment time
              </p>
              <div className="view-patient-record__detail-value">
                <Clock3 size={16} color="#1f7a73" />
                <span>{patientRecord.appointment_time}</span>
              </div>
            </article>

            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">
                Contact number
              </p>
              <div className="view-patient-record__detail-value">
                <Phone size={16} color="#1f7a73" />
                <span>{patientRecord.contact_number}</span>
              </div>
            </article>

            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">
                Doctor of choice
              </p>
              <div className="view-patient-record__detail-value">
                <Stethoscope size={16} color="#1f7a73" />
                <span>{patientRecord.doctor_of_choice}</span>
              </div>
            </article>

            <article className="view-patient-record__item-card">
              <p className="view-patient-record__detail-label">
                Appointment type
              </p>
              <div className="view-patient-record__detail-value">
                <span>{patientRecord.appointment_type}</span>
              </div>
            </article>
          </div>

          <div className="view-patient-record__notes-card">
            <div className="view-patient-record__notes-header">
              <ClipboardList size={18} color="#1f7a73" />
              <h2>Additional notes</h2>
            </div>

            <div className="view-patient-record__notes-body">
              <p className="view-patient-record__detail-label">
                Reason for visit
              </p>
              <div className="view-patient-record__reason">
                <div className="view-patient-record__detail-value view-patient-record__detail-value--reason">
                  <ClipboardList size={16} color="#1f7a73" />
                  <span>{patientRecord.reason_for_visit}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
