import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  ClipboardList,
  Pencil,
  Phone,
  FileText,
  ArrowLeft,
  Check,
  Lock,
} from "lucide-react";
import { useContext, useEffect } from "react";
import { BookingContext } from "../../context/PatientBookingContext";
import { checkAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
export default function PatientBookingStep3({
  onConfirm,
  onBack,
  onEdit,
  data,
}) {
  const { booking, setBooking, doctors } = useContext(BookingContext);
  const doctor = doctors.find((d) => d.id === Number(booking.doctorId)) || null;

  const dobFormatted = booking.dob
    ? new Date(booking.dob + "T00:00:00").toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      })
    : "—";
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
