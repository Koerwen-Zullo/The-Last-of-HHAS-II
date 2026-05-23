import DoctorSideBar from "./DoctorSideBar";
import { useState, useEffect } from "react";
import PatientAppointments from "./PatientAppointments";
import CreatePatientRecord from "./CreatePatientRecord";
import ViewQueuePage from "./ViewQueuePage";
import ViewPatientRecord from "./ViewPatientRecord";

const pages = {
  create: <CreatePatientRecord />,
  appointments: <PatientAppointments />,
  queue: <ViewQueuePage />,
  records: <ViewPatientRecord />,
};

export default function PatientDashboard() {
  const [currentPage, setCurrentPage] = useState("appointments");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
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
