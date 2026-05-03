import { useContext, useState } from "react";
import {
  User,
  Calendar,
  Phone,
  Stethoscope,
  FileText,
  ArrowLeft,
  ArrowRight,
  Lock,
} from "lucide-react";
import PbAppointmentSummary from "./PatientBookingSummary";
import { BookingContext } from "../context/PatientBookingContext";
import "../static/CSS/PatientBooking.css";
export default function PatientBookingStep2({
  booking,
  setBooking,
  onNext,
  onBack,
  data,
}) {
  const { appointment_types } = useContext(BookingContext);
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
                  {appointment_types.map((t) => (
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
