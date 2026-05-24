import { useContext } from "react";
import { BookingContext } from "../../context/PatientBookingContext";
import {
  CalendarCheck,
  Calendar,
  Clock,
  User,
  Stethoscope,
  Info,
  ArrowRight,
} from "lucide-react";
import "../../static/CSS/PatientBooking.css";
import { noSelectedDate } from "./PatientBookingPageStep1";
export default function PbAppointmentSummary({
  onContinue,
  showButton = true,
}) {
  const { booking, doctors } = useContext(BookingContext);
  const doctor =
    booking.doctors?.find((d) => d.id === Number(booking.doctorId)) || null;

  const noSelectedDate = () => {
    if (
      booking.selectedDay === null ||
      booking.selectedMonth === null ||
      booking.selectedYear === null ||
      booking.time === ""
    )
      return false;
    return true;
  };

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
        <button
          className="pb-btn-continue"
          onClick={() => {
            if (noSelectedDate() === false) {
              window.alert("Please select a date and time.");
              return;
            }
            onContinue();
          }}
        >
          Continue <ArrowRight size={18} />
        </button>
      )}
    </aside>
  );
}
