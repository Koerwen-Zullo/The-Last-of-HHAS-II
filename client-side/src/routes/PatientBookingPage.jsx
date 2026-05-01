import { useState, useEffect } from "react";
import {
  Check,
  Calendar,
  Clock,
  User,
  Phone,
  Stethoscope,
  ClipboardList,
  Info,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pencil,
  FileText,
  CalendarCheck,
} from "lucide-react";
import "../static/CSS/PatientBooking.css";
import SideBarPage from "./SideBarPage";

// ─── Calendar Logic ───────────────────────────────────────────────────────────

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();
  const days = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    days.push({ day: daysInPrev - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ day: d, current: true });
  }
  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    days.push({ day: d, current: false });
  }
  return days;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const TIME_SLOTS = [
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
];

const APPT_TYPES = ["Consultation", "Follow-up", "Check-up", "Procedure"];

// ─── Stepper ──────────────────────────────────────────────────────────────────

function PbStepper({ step }) {
  const steps = ["Schedule", "Details", "Confirm", "Success"];
  return (
    <div className="pb-stepper">
      {steps.map((label, i) => {
        const num = i + 1;
        const isCompleted = step > num;
        const isActive = step === num;
        return (
          <div key={label} style={{ display: "flex", alignItems: "center" }}>
            <div className="pb-stepper__step">
              <div
                className={`pb-stepper__circle${isActive ? " pb-stepper__circle--active" : ""}${isCompleted ? " pb-stepper__circle--completed" : ""}`}
              >
                {isCompleted ? <Check size={16} strokeWidth={2.5} /> : num}
              </div>
              <span
                className={`pb-stepper__label${isActive ? " pb-stepper__label--active" : ""}${isCompleted ? " pb-stepper__label--completed" : ""}`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`pb-stepper__line${isCompleted ? " pb-stepper__line--completed" : ""}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Appointment Summary Sidebar ──────────────────────────────────────────────

function PbAppointmentSummary({
  booking,
  onContinue,
  showButton = true,
  data,
}) {
  const doctor = data?.find((d) => d.id === Number(booking.doctorId)) || null;

  return (
    <aside className="pb-summary">
      <div className="pb-summary__header">
        <CalendarCheck size={20} />
        <h3>Appointment Summary</h3>
      </div>

      <div className="pb-summary__row">
        <div className="pb-summary__row-left">
          <Calendar size={16} />
          <span>Date</span>
        </div>
        <div className="pb-summary__row-value">
          {booking.dateLabel || <span>No date selected</span>}
        </div>
      </div>

      <div className="pb-summary__row">
        <div className="pb-summary__row-left">
          <Clock size={16} />
          <span>Time</span>
        </div>
        <div className="pb-summary__row-value">
          {booking.time || <span>No time selected</span>}
        </div>
      </div>

      <div className="pb-summary__row">
        <div className="pb-summary__row-left">
          <User size={16} />
          <span>Doctor</span>
        </div>

        <div className="pb-summary__row-value pb-summary__row-value--doctor">
          {booking.doctor ? (
            <>
              {booking.doctor.name}
              <span className="pb-summary__doctor-spec">
                {booking.doctor.specialization}
              </span>
            </>
          ) : (
            <span>No doctor selected</span>
          )}
        </div>
      </div>

      <div className="pb-summary__row">
        <div className="pb-summary__row-left">
          <Stethoscope size={16} />
          <span>Type</span>
        </div>

        <div className="pb-summary__row-value">
          {booking.appointmentType || "Not selected"}
        </div>
      </div>

      <div className="pb-summary__info-box">
        <Info size={15} />
        <p>
          Please arrive 10 minutes early for your appointment. Bring a valid ID
          and any previous medical records.
        </p>
      </div>

      {showButton && (
        <button className="pb-btn-continue" onClick={onContinue}>
          Continue <ArrowRight size={18} />
        </button>
      )}
    </aside>
  );
}

// ─── Step 1: Schedule ─────────────────────────────────────────────────────────

function PbStepSchedule({ booking, setBooking, onNext, data }) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const days = buildCalendarDays(calYear, calMonth);

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else setCalMonth((m) => m - 1);
  };
  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else setCalMonth((m) => m + 1);
  };

  const handleDayClick = (d) => {
    if (!d.current) return;

    const date = new Date(calYear, calMonth, d.day);

    const dateLabel = date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    const dateFull = date.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "numeric",
      year: "numeric",
    });

    setBooking((prev) => ({
      ...prev,
      selectedDay: d.day,
      selectedMonth: calMonth,
      selectedYear: calYear,
      dateLabel,
      dateFull,
      time: prev.time,
    }));
  };

  const isSelected = (d) =>
    d.current &&
    d.day === booking.selectedDay &&
    calMonth === booking.selectedMonth &&
    calYear === booking.selectedYear;

  const isToday = (d) =>
    d.current &&
    d.day === today.getDate() &&
    calMonth === today.getMonth() &&
    calYear === today.getFullYear();

  return (
    <div className="pb-body pb-body--has-sidebar">
      <div className="pb-card">
        <h2>Select Date &amp; Time</h2>
        <p>Choose your preferred date and time for the appointment.</p>

        <div className="pb-schedule-grid">
          {/* Calendar */}
          <div className="pb-calendar">
            <div className="pb-calendar__nav">
              <button
                className="pb-calendar__nav-btn"
                onClick={handlePrevMonth}
              >
                <ChevronLeft size={16} />
              </button>
              <select
                className="pb-calendar__month-select"
                value={calMonth}
                onChange={(e) => setCalMonth(Number(e.target.value))}
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i}>
                    {m} {calYear}
                  </option>
                ))}
              </select>
              <button
                className="pb-calendar__nav-btn"
                onClick={handleNextMonth}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="pb-calendar__grid">
              <div className="pb-calendar__weekdays">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="pb-calendar__weekday">
                    {w}
                  </div>
                ))}
              </div>
              <div className="pb-calendar__days">
                {days.map((d, i) => (
                  <button
                    key={i}
                    className={[
                      "pb-calendar__day",
                      !d.current ? "pb-calendar__day--other" : "",
                      isSelected(d) ? "pb-calendar__day--selected" : "",
                      isToday(d) && !isSelected(d)
                        ? "pb-calendar__day--today"
                        : "",
                    ].join(" ")}
                    onClick={() => handleDayClick(d)}
                  >
                    {d.day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Time Slots */}
          <div className="pb-timeslots">
            <div className="pb-timeslots__date">
              <Calendar size={18} />
              {booking.dateFull || "Select a date"}
            </div>
            <div className="pb-timeslots__label">Available time slots</div>
            <div className="pb-timeslots__grid">
              {TIME_SLOTS.map((t) => (
                <button
                  key={t}
                  className={`pb-timeslots__btn${booking.time === t ? " pb-timeslots__btn--selected" : ""}`}
                  onClick={() => setBooking((prev) => ({ ...prev, time: t }))}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="pb-timeslots__note">
              <Info size={14} />
              Times are shown in your local time zone.
            </div>
          </div>
        </div>
      </div>

      <PbAppointmentSummary booking={booking} onContinue={onNext} data={data} />
    </div>
  );
}

// ─── Step 2: Patient Details ──────────────────────────────────────────────────

function PbStepDetails({ booking, setBooking, onNext, onBack, data }) {
  const [notes, setNotes] = useState(booking.notes || "");

  const update = (field) => (e) =>
    setBooking((prev) => ({ ...prev, [field]: e.target.value }));

  const handleNotesChange = (e) => {
    const val = e.target.value.slice(0, 500);
    setNotes(val);
    setBooking((prev) => ({ ...prev, notes: val }));
  };

  return (
    <div className="pb-body pb-body--has-sidebar">
      <div>
        <div className="pb-card">
          <h2>Patient Details</h2>
          <p>Please provide your information to continue.</p>

          <div className="pb-form__section-title">Basic Information</div>

          <div className="pb-form__group">
            <label className="pb-form__label">
              Full Name <span className="pb-form__required">*</span>
            </label>
            <div className="pb-form__input-wrap">
              <span className="pb-form__input-icon">
                <User size={16} />
              </span>
              <input
                type="text"
                className="pb-form__input pb-form__input--icon"
                placeholder="Juan Dela Cruz"
                value={booking.fullName || ""}
                onChange={update("fullName")}
              />
            </div>
          </div>

          <div className="pb-form__row">
            <div className="pb-form__group">
              <label className="pb-form__label">
                Date of Birth <span className="pb-form__required">*</span>
              </label>
              <div className="pb-form__input-wrap">
                <span className="pb-form__input-icon">
                  <Calendar size={16} />
                </span>
                <input
                  type="date"
                  className="pb-form__input pb-form__input--icon"
                  value={booking.dob || ""}
                  onChange={update("dob")}
                />
              </div>
            </div>

            <div className="pb-form__group">
              <label className="pb-form__label">
                Contact Number <span className="pb-form__required">*</span>
              </label>
              <div className="pb-form__input-wrap">
                <span className="pb-form__input-icon">
                  <Phone size={16} />
                </span>
                <input
                  type="tel"
                  className="pb-form__input pb-form__input--icon"
                  placeholder="0912 345 6789"
                  value={booking.contact || ""}
                  onChange={update("contact")}
                />
              </div>
            </div>
          </div>

          <hr className="pb-form__divider" />
          <div className="pb-form__section-title">Appointment Information</div>

          <div className="pb-form__row">
            <div className="pb-form__group">
              <label className="pb-form__label">
                Select Doctor <span className="pb-form__required">*</span>
              </label>
              <div className="pb-form__select-wrap">
                <span className="pb-form__select-icon">
                  <User size={16} />
                </span>
                <select
                  className="pb-form__select"
                  value={booking.doctorId || ""}
                  onChange={(e) => {
                    const selected = data.find(
                      (d) => d.id === Number(e.target.value),
                    );

                    setBooking((prev) => ({
                      ...prev,
                      doctorId: e.target.value,
                      doctor: selected || null,
                    }));
                  }}
                >
                  <option value="">Select a doctor</option>

                  {data.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pb-form__group">
              <label className="pb-form__label">
                Appointment Type <span className="pb-form__required">*</span>
              </label>
              <div className="pb-form__select-wrap">
                <span className="pb-form__select-icon">
                  <Stethoscope size={16} />
                </span>
                <select
                  className="pb-form__select"
                  value={booking.appointmentType || ""}
                  onChange={update("appointmentType")}
                >
                  <option value="">Select type</option>
                  {APPT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <hr className="pb-form__divider" />
          <div className="pb-form__section-title">Additional Notes</div>

          <div className="pb-form__group">
            <label className="pb-form__label">
              Reason for Visit{" "}
              <span className="pb-form__optional">(Optional)</span>
            </label>
            <div className="pb-form__textarea-wrap">
              <span className="pb-form__textarea-icon">
                <FileText size={16} />
              </span>
              <textarea
                className="pb-form__textarea"
                placeholder="Please describe the reason for your visit..."
                value={notes}
                onChange={handleNotesChange}
                rows={4}
              />
            </div>
            <div className="pb-form__char-count">{notes.length} / 500</div>
          </div>

          <div className="pb-footer">
            <button className="pb-btn-back" onClick={onBack}>
              <ArrowLeft size={16} /> Back
            </button>
            <button className="pb-btn-primary" onClick={onNext}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="pb-security-notice">
          <Lock size={18} />
          <p>
            <strong>Your information is secure and encrypted.</strong>
            We respect your privacy and do not share your information.
          </p>
        </div>
      </div>

      <PbAppointmentSummary
        booking={booking}
        showButton={false}
        onContinue={onNext}
      />
    </div>
  );
}

// ─── Step 3: Confirm ──────────────────────────────────────────────────────────

function PbStepConfirm({ booking, onConfirm, onBack, onEdit, data }) {
  const doctor = data.find((d) => d.id === Number(booking.doctorId)) || null;

  const dobFormatted = booking.dob
    ? new Date(booking.dob + "T00:00:00").toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      })
    : "—";

  return (
    <div className="pb-body pb-body--confirm">
      <div className="pb-card">
        <h2>Confirm Your Appointment</h2>
        <p>
          Please review all information below and confirm to complete your
          booking.
        </p>

        <div className="pb-confirm__sections">
          {/* Appointment Details */}
          <div className="pb-confirm__section-card">
            <div className="pb-confirm__section-header">
              <div className="pb-confirm__section-title">
                <Calendar size={18} /> Appointment Details
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <Calendar size={15} />
                Date
              </div>
              <div className="pb-confirm__row-value">
                {booking.dateLabel || "—"}
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <Clock size={15} />
                Time
              </div>
              <div className="pb-confirm__row-value">{booking.time || "—"}</div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <User size={15} />
                Doctor
              </div>
              <div className="pb-confirm__row-value">
                {doctor.name}
                <span className="pb-confirm__row-sub">{doctor.spec}</span>
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <Stethoscope size={15} />
                Type
              </div>
              <div className="pb-confirm__row-value">
                {booking.appointmentType || "—"}
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <ClipboardList size={15} />
                Reason for Visit
              </div>
              <div className="pb-confirm__row-value">
                {booking.notes || "No additional notes"}
              </div>
            </div>
          </div>

          {/* Patient Information */}
          <div className="pb-confirm__section-card">
            <div className="pb-confirm__section-header">
              <div className="pb-confirm__section-title">
                <User size={18} /> Patient Information
              </div>
              <button className="pb-confirm__edit-btn" onClick={onEdit}>
                <Pencil size={13} /> Edit
              </button>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <User size={15} />
                Full Name
              </div>
              <div className="pb-confirm__row-value">
                {booking.fullName || "—"}
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <Calendar size={15} />
                Date of Birth
              </div>
              <div className="pb-confirm__row-value">{dobFormatted}</div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <Phone size={15} />
                Contact Number
              </div>
              <div className="pb-confirm__row-value">
                {booking.contact || "—"}
              </div>
            </div>
            <div className="pb-confirm__row">
              <div className="pb-confirm__row-left">
                <FileText size={15} />
                Additional Notes
              </div>
              <div className="pb-confirm__row-value">
                {booking.notes || "No additional notes"}
              </div>
            </div>
          </div>
        </div>

        <div className="pb-footer">
          <button className="pb-btn-back" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </button>
          <button className="pb-btn-primary" onClick={onConfirm}>
            Confirm Appointment <Check size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Security card */}
      <div className="pb-security-card">
        <div className="pb-security-card__icon-circle">
          <Lock size={36} />
        </div>
        <p>
          Your information is secure and will only be used for your appointment.
        </p>
      </div>
    </div>
  );
}

const submitAppointment = async (booking) => {
  const payload = {
    user_id: 1,

    full_name: booking.fullName,

    appointment_date: new Date(
      booking.selectedYear,
      booking.selectedMonth,
      booking.selectedDay,
    )
      .toISOString()
      .split("T")[0],

    date_of_birth: booking.dob,

    doctor_id: Number(booking.doctorId),

    appointment_type: booking.appointmentType,

    reason_for_visit: booking.notes,
  };

  const res = await fetch("http://127.0.0.1:5000/api/patient/patient-booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error("FAILED:", data);
    return false;
  }

  console.log("SUCCESS:", data);
  return true;
};

// ─── Step 4: Success ──────────────────────────────────────────────────────────

function PbStepSuccess({ booking, onReset, data }) {
  const doctor = data.find((d) => d.id === Number(booking.doctorId));
  return (
    <div className="pb-success">
      <div className="pb-card pb-success__card">
        <div className="pb-success__icon">
          <Check size={40} strokeWidth={2.5} color="#fff" />
        </div>
        <h2>Appointment Confirmed!</h2>
        <p className="pb-success__sub">
          Your appointment has been successfully booked. A confirmation has been
          sent to your contact number.
        </p>
        <div className="pb-success__summary">
          {[
            { label: "Date", value: booking.dateLabel },
            { label: "Time", value: booking.time },
            { label: "Doctor", value: doctor?.name || "—" },
          ].map(({ label, value }, idx, arr) => (
            <div
              key={label}
              className={`pb-success__summary-row${idx < arr.length - 1 ? " pb-success__summary-row--border" : ""}`}
            >
              <span className="pb-success__summary-label">{label}</span>
              <span className="pb-success__summary-value">{value}</span>
            </div>
          ))}
        </div>
        <button
          className="pb-btn-primary pb-btn-primary--full"
          onClick={onReset}
        >
          Book Another Appointment
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const new_booking = {
  selectedDay: null,
  selectedMonth: null,
  selectedYear: null,
  dateLabel: "",
  dateFull: "",
  time: "",
  fullName: "",
  dob: "",
  contact: "",
  doctorId: "",
  appointmentType: "",
  notes: "",
};

const STEP_HEADERS = [
  { title: "Book Appointment", sub: "Schedule an appointment for a visit" },
  { title: "Book Appointment", sub: "Schedule an appointment for a visit" },
  { title: "Book Appointment", sub: "Review your details before confirming" },
  { title: "Booking Complete", sub: "Your appointment has been confirmed" },
];

export default function PatientBooking() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState(new_booking);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    // This function runs once when the component "mounts"
    fetch("http://127.0.0.1:5000/api/get-doctors") // Your Flask URL
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data); // Put the DB data into state
      })
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  const handleReset = () => {
    setStep(1);
    setBooking(new_booking);
  };

  return (
    <div className="pb-layout">
      <main className="pb-main">
        <div className="pb-page-header">
          <div>
            <h1>{STEP_HEADERS[step - 1].title}</h1>
            <p>{STEP_HEADERS[step - 1].sub}</p>
          </div>
          {step < 4 && <PbStepper step={step} />}
        </div>

        {step === 1 && (
          <PbStepSchedule
            booking={booking}
            setBooking={setBooking}
            onNext={() => setStep(2)}
            data={doctors}
          />
        )}
        {step === 2 && (
          <PbStepDetails
            booking={booking}
            setBooking={setBooking}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
            data={doctors}
          />
        )}
        {step === 3 && (
          <>
            <PbStepConfirm
              booking={booking}
              onConfirm={async () => {
                const success = await submitAppointment(booking);

                if (success) {
                  setStep(4);
                }
              }}
              onBack={() => setStep(2)}
              onEdit={() => setStep(2)}
              data={doctors}
            />
          </>
        )}
        {step === 4 && (
          <PbStepSuccess
            booking={booking}
            onReset={handleReset}
            data={doctors}
          />
        )}
      </main>
    </div>
  );
}
