import LoginPage from "./routes/LoginPage";
import RegisterPage from "./routes/RegisterPage";
import LandingPage from "./routes/LandingPage";
import NavBarPage from "./routes/NavBarPage";
import SideBarPage from "./routes/SideBarPage";
import ForgotPasswordPage from "./routes/ForgotPasswordPage";
import PatientBookingPage from "./routes/PatientBookingPage";
import { Routes, Route } from "react-router-dom";
import PatientInformation from "./routes/PatientInformation";

function App() {
  return (
    <>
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
          path="/patient-booking"
          element={
            <>
              <SideBarPage />
              <PatientBookingPage />
            </>
          }
        />
        <Route
          path="/register/patient-information"
          element={<PatientInformation />}
        />
      </Routes>
    </>
  );
}
export default App;
