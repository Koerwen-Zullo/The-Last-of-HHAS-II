import { useState } from "react";
import AdminSidebar from "../routes/AdminSidebar";
import AdminPage from "../routes/AdminPage";
import RegisterAdmin from "./RegisterAdmin";
import ViewDoctors from "./ViewDoctors";
import ViewAdmins from "./ViewAdmins";
import RegisterDoctors from "./RegisterDoctors";

const pages = {
  home: <AdminPage />,
  doctors: <ViewDoctors />,
  admins: <ViewAdmins />,
  registeradmins: <RegisterAdmin />,
  registerdoctors: <RegisterDoctors />,
};

export default function PatientDashboard() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <AdminSidebar active={currentPage} onNavigate={setCurrentPage} />
      <main
        style={{
          flex: 1,
          overflow: "auto",
          paddingLeft: "80px", // Matches your --fc-width
        }}
      >
        {pages[currentPage]}
      </main>
    </div>
  );
}
