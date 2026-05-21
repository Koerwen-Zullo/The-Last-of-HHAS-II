import DoctorSideBar from "./DoctorSideBar";
import { useState, useEffect } from "react";
import PatientAppointments from "./PatientAppointments";
import CreatePatientRecord from "./CreatePatientRecord";
const pages = {
  create: <CreatePatientRecord />,
  appointments: <PatientAppointments />,
  queue: <h1>queue</h1>,
  records: <h1>record</h1>,
};

export default function PatientDashboard() {
  const [currentPage, setCurrentPage] = useState("appointments");
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <DoctorSideBar active={currentPage} onNavigate={setCurrentPage} />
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
