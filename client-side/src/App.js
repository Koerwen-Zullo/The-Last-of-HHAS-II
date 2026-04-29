import LoginPage from "./routes/LoginPage";
import RegisterPage from "./routes/RegisterPage";
import LandingPage from "./routes/LandingPage";
import NavBarPage from "./routes/NavBarPage";
import ForgotPasswordPage from "./routes/ForgotPasswordPage";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <NavBarPage />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </>
  );
}

export default App;
