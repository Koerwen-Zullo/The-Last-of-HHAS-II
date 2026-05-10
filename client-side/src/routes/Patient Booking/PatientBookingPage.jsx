import { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
import SideBarPage from "../SideBarPage";
import {
  BookingContext,
  InitialBooking,
} from "../../context/PatientBookingContext";
import PatientBookingStepper from "./PatientBookingStepper";
import PatientBookingStep2 from "./PatientBookingPageStep2";
import PatientBookingStep3 from "./PatientBookingPageStep3";
import PatientBookingStep4 from "./PatientBookingPageStep4";
import "../../static/CSS/PatientBooking.css";
import PatientBookingStep1 from "./PatientBookingPageStep1";
export default function PatientBooking() {
  const location = useLocation();
  const stepMap = {
    "step-1": 1,
    "step-2": 2,
    "step-3": 3,
    "step-4": 4,
  };
  const stepKey = location.pathname.split("/").pop();
  const step = stepMap[stepKey] || 1;
  const navigate = useNavigate();
  const goToStep = (nextStep) => {
    navigate(`/patient-booking/step-${nextStep}`);
  };

  const { booking, setBooking, step_headers, submitAppointment, doctors } =
    useContext(BookingContext);

  const handleReset = () => {
    setBooking(booking); // or your initial booking shape if you have one
    goToStep(1);
  };

  return (
    <div className="pb-layout">
      <main className="pb-main">
        {/* HEADER (unchanged) */}
        <div className="pb-page-header">
          <div>
            <h1>{step_headers[step - 1].title}</h1>
            <p>{step_headers[step - 1].sub}</p>
          </div>

          {step < 4 && <PatientBookingStepper step={step} />}
        </div>

        {/* STEP ROUTES (replacing step === logic) */}
        {step === 1 && <PatientBookingStep1 onNext={() => goToStep(2)} />}

        {step === 2 && (
          <PatientBookingStep2
            onNext={() => goToStep(3)}
            onBack={() => goToStep(1)}
          />
        )}

        {step === 3 && (
          <PatientBookingStep3
            onConfirm={async () => {
              const success = await submitAppointment(booking);
              if (success) goToStep(4);
            }}
            onBack={() => goToStep(2)}
            onEdit={() => goToStep(2)}
          />
        )}

        {step === 4 && (
          <PatientBookingStep4
            onReset={() => {
              setBooking(InitialBooking);
              navigate("/patient-dashboard");
            }}
          />
        )}
      </main>
    </div>
  );
}
