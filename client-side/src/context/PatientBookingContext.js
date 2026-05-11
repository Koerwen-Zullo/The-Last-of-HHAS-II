import { createContext, useState, useEffect } from "react";
const months = [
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

const weekdays = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];

const time_slots = [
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

const appointment_types = [
  "Consultation",
  "Follow-up",
  "Check-up",
  "Procedure",
];

const step_headers = [
  { title: "Book Appointment", sub: "Schedule an appointment for a visit" },
  { title: "Book Appointment", sub: "Schedule an appointment for a visit" },
  { title: "Book Appointment", sub: "Review your details before confirming" },
  { title: "Booking Complete", sub: "Your appointment has been confirmed" },
];
export const InitialBooking = {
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

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [booking, setBooking] = useState({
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
  });

  const [doctors, setDoctors] = useState([]);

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

    const res = await fetch(
      "http://127.0.0.1:5000/api/patient/patient-booking",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return false;
    }
    return true;
  };

  useEffect(() => {
    // Async function to fetch doctors
    const fetchDoctors = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/get-doctors");
        const data = await res.json();

        if (!res.ok) {
          setDoctors([]);
          return;
        }

        setDoctors(data.doctors);
      } catch (err) {
        console.error("Error fetching doctors:", err);
        setDoctors([]);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <BookingContext.Provider
      value={{
        booking,
        setBooking,
        doctors,
        months,
        weekdays,
        time_slots,
        appointment_types,
        step_headers,
        submitAppointment,
        buildCalendarDays,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
