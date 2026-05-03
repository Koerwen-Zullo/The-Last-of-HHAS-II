import { Routes, Route } from "react-router-dom";
import { BookingProvider } from "./context/PatientBookingContext";
import LoginPage from "./routes/LoginPage";
import RegisterPage from "./routes/RegisterPage";
import LandingPage from "./routes/LandingPage";
import NavBarPage from "./routes/NavBarPage";
import SideBarPage from "./routes/SideBarPage";
import ForgotPasswordPage from "./routes/ForgotPasswordPage";
import PatientInformation from "./routes/PatientInformation";
import PatientBooking from "./routes/PatientBookingPage";
import PatientBookingStep1 from "./routes/PatientBookingPageStep1";
import PatientBookingStep2 from "./routes/PatientBookingPageStep2";
import PatientBookingStep3 from "./routes/PatientBookingPageStep3";
import PatientBookingStep4 from "./routes/PatientBookingPageStep4";

function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavBarPage />
              <LandingPage />
            </>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route
          path="/patient-booking/step-1"
          element={
            <>
              <SideBarPage />
              <PatientBookingStep1 />
            </>
          }
        />
        <Route
          path="/patient-booking/step-2"
          element={
            <>
              <PatientBookingStep2 />
            </>
          }
        />
        <Route
          path="/patient-booking/step-3"
          element={
            <>
              <PatientBookingStep3 />
            </>
          }
        />
        <Route
          path="/patient-booking/step-4"
          element={
            <>
              <PatientBookingStep4 />
            </>
          }
        />

        <Route
          path="/register/patient-information"
          element={<PatientInformation />}
        />
      </Routes>
    </BookingProvider>
  );
}
export default App;
