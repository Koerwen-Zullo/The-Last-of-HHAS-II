import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminPage from "./AdminPage";
import AdminRegister from "../AdminRegister";
import ViewDoctors from "../ViewDoctors";
import ViewAdmins from "../ViewAdmins";
import DoctorRegister from "../DoctorRegister";

const pages = {
  home: <AdminPage />,
  doctors: <ViewDoctors />,
  admins: <ViewAdmins />,
  registeradmins: <AdminRegister />,
  registerdoctors: <DoctorRegister />,
};

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPage = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const view = params.get("view") || "home";
    return pages[view] ? view : "home";
  }, [location.search]);

  function handleNavigate(key) {
    navigate(`${location.pathname}?view=${key}`);
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <AdminSidebar active={currentPage} onNavigate={handleNavigate} />
      <main
        style={{
          flex: 1,
          overflow: "auto",
          paddingLeft: "80px",
        }}
      >
        {pages[currentPage]}
      </main>
    </div>
  );
}
