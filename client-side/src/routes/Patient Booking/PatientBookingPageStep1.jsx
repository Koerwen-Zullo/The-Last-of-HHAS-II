import { useContext, useState, useEffect } from "react";
import { BookingContext } from "../../context/PatientBookingContext.js";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Calendar, Info } from "lucide-react";
import { checkAuth } from "../../context/AuthContext";
import PbAppointmentSummary from "./PatientBookingSummary.jsx";
import "../../static/CSS/PatientBooking.css";

export default function PatientBookingStep1({ onNext }) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const {
    booking,
    setBooking,
    buildCalendarDays,
    months,
    weekdays,
    time_slots,
  } = useContext(BookingContext);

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
                {months.map((m, i) => (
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
                {weekdays.map((w) => (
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
              {time_slots.map((t) => (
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

      <PbAppointmentSummary onContinue={onNext} />
    </div>
  );
}
