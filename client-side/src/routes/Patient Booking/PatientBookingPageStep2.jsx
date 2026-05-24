import { useEffect, useContext, useState } from "react";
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
import { BookingContext } from "../../context/PatientBookingContext";
import { useNavigate } from "react-router-dom";
import { checkAuth } from "../../context/AuthContext";
export default function PatientBookingStep2({ onNext, onBack, data }) {
  const { appointment_types, booking, setBooking, doctors, fetchDoctors } =
    useContext(BookingContext);

  const [notes, setNotes] = useState(booking.notes || "");

  const [errors, setErrors] = useState({
    fullName: "",
    dob: "",
    contact: "",
    doctorId: "",
    appointmentType: "",
  });

  const navigate = useNavigate();
  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();
    fetchDoctors();
  }, []);
  const validateFullName = (fullName) => {
    if (!fullName) return "Full Name is required";

    const trimmed = fullName.trim();

    if (trimmed.length === 0) return "Full Name cannot be empty";

    if (trimmed.length < 2)
      return "Full Name must be at least 2 characters long";

    if (trimmed.length > 100) return "Full Name is too long";

    // Prevent numbers/symbols only
    const nameRegex = /^[a-zA-Z\s.'-]+$/;

    if (!nameRegex.test(trimmed)) {
      return "Full Name contains invalid characters";
    }

    return "";
  };

  const validateDOB = (dob) => {
    if (!dob) return "Date of Birth is required";

    const today = new Date();
    const birthDate = new Date(dob);

    // Invalid date
    if (isNaN(birthDate.getTime())) {
      return "Invalid Date of Birth";
    }

    // Future date
    if (birthDate > today) {
      return "Date of Birth cannot be in the future";
    }

    // Age check
    const age = today.getFullYear() - birthDate.getFullYear();

    if (age > 120) {
      return "Please enter a valid age";
    }

    return "";
  };

  const validateContact = (contact) => {
    if (!contact) return "Contact Number is required";

    const cleaned = contact.replace(/\s+/g, "");

    // PH mobile format
    const phoneRegex = /^(09\d{9}|\+639\d{9})$/;

    if (!phoneRegex.test(cleaned)) {
      return "Enter a valid Philippine mobile number";
    }

    return "";
  };

  const validateDoctor = (doctorId) => {
    if (!doctorId) return "Please select a doctor";

    const exists = doctors.some((d) => d.id === Number(doctorId));

    if (!exists) {
      return "Selected doctor is invalid";
    }

    return "";
  };

  const validateAppointmentType = (type) => {
    if (!type) return "Please select an appointment type";

    if (!appointment_types.includes(type)) {
      return "Invalid appointment type";
    }

    return "";
  };

  // =========================
  // FIELD UPDATE
  // =========================

  const update = (field) => (e) => {
    const value = e.target.value;

    setBooking((prev) => ({
      ...prev,
      [field]: value,
    }));

    validateField(field, value);
  };

  // =========================
  // FIELD VALIDATION
  // =========================

  const validateField = (field, value) => {
    let error = "";

    switch (field) {
      case "fullName":
        error = validateFullName(value);
        break;

      case "dob":
        error = validateDOB(value);
        break;

      case "contact":
        error = validateContact(value);
        break;

      case "doctorId":
        error = validateDoctor(value);
        break;

      case "appointmentType":
        error = validateAppointmentType(value);
        break;

      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));

    return error;
  };

  // =========================
  // NOTES
  // =========================

  const handleNotesChange = (e) => {
    const val = e.target.value.slice(0, 500);

    setNotes(val);

    setBooking((prev) => ({
      ...prev,
      notes: val,
    }));
  };

  // =========================
  // NEXT BUTTON VALIDATION
  // =========================

  const handleContinue = () => {
    const newErrors = {
      fullName: validateFullName(booking.fullName || ""),
      dob: validateDOB(booking.dob || ""),
      contact: validateContact(booking.contact || ""),
      doctorId: validateDoctor(booking.doctorId || ""),
      appointmentType: validateAppointmentType(booking.appointmentType || ""),
    };

    setErrors(newErrors);

    // Check if ANY error exists
    const hasErrors = Object.values(newErrors).some((err) => err !== "");

    if (hasErrors) {
      return;
    }

    onNext();
  };

  return (
    <div className="pb-body pb-body--has-sidebar">
      <div>
        <div className="pb-card">
          <h2>Patient Details</h2>
          <p>Please provide your information to continue.</p>

          <div className="pb-form__section-title">Basic Information</div>

          {/* FULL NAME */}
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
                onBlur={(e) => validateField("fullName", e.target.value)}
              />
            </div>

            {errors.fullName && (
              <p className="pb-form__error">{errors.fullName}</p>
            )}
          </div>

          <div className="pb-form__row">
            {/* DOB */}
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
                  onBlur={(e) => validateField("dob", e.target.value)}
                />
              </div>

              {errors.dob && <p className="pb-form__error">{errors.dob}</p>}
            </div>

            {/* CONTACT */}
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
                  placeholder="09123456789"
                  value={booking.contact || ""}
                  onChange={update("contact")}
                  onBlur={(e) => validateField("contact", e.target.value)}
                />
              </div>

              {errors.contact && (
                <p className="pb-form__error">{errors.contact}</p>
              )}
            </div>
          </div>

          <hr className="pb-form__divider" />

          <div className="pb-form__section-title">Appointment Information</div>

          <div className="pb-form__row">
            {/* DOCTOR */}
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
                    const selected = doctors.find(
                      (d) => d.id === Number(e.target.value),
                    );

                    setBooking((prev) => ({
                      ...prev,
                      doctorId: e.target.value,
                      doctor: selected || null,
                    }));

                    validateField("doctorId", e.target.value);
                  }}
                >
                  <option value="">Select a doctor</option>

                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialization}
                    </option>
                  ))}
                </select>
              </div>

              {errors.doctorId && (
                <p className="pb-form__error">{errors.doctorId}</p>
              )}
            </div>

            {/* APPOINTMENT TYPE */}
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

              {errors.appointmentType && (
                <p className="pb-form__error">{errors.appointmentType}</p>
              )}
            </div>
          </div>

          <hr className="pb-form__divider" />

          {/* NOTES */}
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

          {/* FOOTER */}
          <div className="pb-footer">
            <button className="pb-btn-back" onClick={onBack}>
              <ArrowLeft size={16} />
              Back
            </button>

            <button className="pb-btn-primary" onClick={handleContinue}>
              Continue
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="pb-security-notice">
          <Lock size={18} />

          <p>
            <strong>Your information is secure and encrypted.</strong> We
            respect your privacy and do not share your information.
          </p>
        </div>
      </div>

      <PbAppointmentSummary
        booking={booking}
        showButton={false}
        onContinue={handleContinue}
      />
    </div>
  );
}
