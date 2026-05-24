import { Routes, Route } from "react-router-dom";
import { BookingProvider } from "./context/PatientBookingContext";
import LoginPage from "./routes/LoginPage";
import RegisterPage from "./routes/RegisterPage";
import LandingPage from "./routes/LandingPage";
import NavBarPage from "./routes/NavBarPage";
import SideBarPage from "./routes/SideBarPage";
import ForgotPasswordPage from "./routes/ForgotPasswordPage";
import PatientInformation from "./routes/Patient Booking/PatientInformation";
import PatientBooking from "./routes/Patient Booking/PatientBookingPage";
import PatientBookingStep1 from "./routes/Patient Booking/PatientBookingPageStep1";
import PatientBookingStep2 from "./routes/Patient Booking/PatientBookingPageStep2";
import PatientBookingStep3 from "./routes/Patient Booking/PatientBookingPageStep3";
import PatientBookingStep4 from "./routes/Patient Booking/PatientBookingPageStep4";
import PatientDashboard from "./routes/Patient Booking/PatientDashboard";
import AdminDashboard from "./routes/Admin Routes/AdminDashboard";
import DoctorDashboard from "./routes/Doctor Routes/DoctorDashboard";
import DoctorInformation from "./routes/Doctor Routes/DoctorInformation";
import PatientAppointment from "./routes/Doctor Routes/PatientAppointment";
import CreatePatientRecord from "./routes/Doctor Routes/CreatePatientRecord";
import ViewPatientRecord from "./routes/Doctor Routes/ViewPatientRecord";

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
        <Route
          path="/login"
          element={
            <>
              <NavBarPage />
              <LoginPage />
            </>
          }
        />
        <Route
          path="/register"
          element={
            <>
              <NavBarPage />
              <RegisterPage />
            </>
          }
        />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/patient-dashboard"
          element={
            <>
              <PatientDashboard />
            </>
          }
        />
        <Route
          path="/patient-booking"
          element={
            <>
              {<SideBarPage />}
              {<PatientBooking />}
            </>
          }
        />
        <Route
          path="/patient-booking/step-1"
          element={
            <>
              {<SideBarPage />}
              {<PatientBooking />}
            </>
          }
        />
        <Route
          path="/patient-booking/step-2"
          element={
            <>
              {<SideBarPage />}
              {<PatientBooking />}
            </>
          }
        />
        <Route
          path="/patient-booking/step-3"
          element={
            <>
              {<SideBarPage />}
              {<PatientBooking />}
            </>
          }
        />
        <Route
          path="/patient-booking/step-4"
          element={
            <>
              {<SideBarPage />}
              {<PatientBooking />}
            </>
          }
        />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/profile/patient/:id" element={<PatientInformation />} />
        <Route
          path="/doctor-dashboard/patient-appointment/:id"
          element={<PatientAppointment />}
        />

        <Route
          path="/doctor-dashboard/approve-appointment/:id"
          element={<CreatePatientRecord />}
        />

        <Route path="/doctor-information" element={<DoctorInformation />} />
      </Routes>
    </BookingProvider>
  );
}
export default App;
