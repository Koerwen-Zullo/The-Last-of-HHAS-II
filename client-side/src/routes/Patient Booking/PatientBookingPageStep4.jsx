import { Check } from "lucide-react";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookingContext } from "../../context/PatientBookingContext";
import { checkAuth } from "../../context/AuthContext";
export default function PatientBookingStep4({ onReset }) {
  const { doctors, booking } = useContext(BookingContext);
  const doctor = doctors.find((d) => d.id === Number(booking.doctorId));
  const navigate = useNavigate();
  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();
  }, []);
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
