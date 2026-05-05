import { useState, useEffect, useContext } from "react";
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
import SideBarPage from "./SideBarPage";
import { BookingContext } from "../context/PatientBookingContext";
import PatientBookingStep1 from "./PatientBookingPageStep1";
import PatientBookingStepper from "./PatientBookingStepper";
import PatientBookingStep2 from "./PatientBookingPageStep2";
import PatientBookingStep3 from "./PatientBookingPageStep3";
import PatientBookingStep4 from "./PatientBookingPageStep4";

export default function PatientBooking() {
  const [step, setStep] = useState(1);
  // Get doctors from the BookingContext so the list loaded by the provider is used
  const { booking, setBooking, step_headers, submitAppointment, doctors } =
    useContext(BookingContext);

  const handleReset = () => {
    setStep(1);
    setBooking(booking);
  };

  return (
    <div className="pb-layout">
      <main className="pb-main">
        <div className="pb-page-header">
          <div>
            <h1>{step_headers[step - 1].title}</h1>
            <p>{step_headers[step - 1].sub}</p>
          </div>
          {step < 4 && <PatientBookingStepper step={step} />}
        </div>

        {step === 1 && (
          <PatientBookingStep1 onNext={() => setStep(2)} data={doctors} />
        )}
        {step === 2 && (
          <PatientBookingStep2
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
            data={doctors}
          />
        )}
        {step === 3 && (
          <>
            <PatientBookingStep3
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
          <PatientBookingStep4 onReset={handleReset} data={doctors} />
        )}
      </main>
    </div>
  );
}
