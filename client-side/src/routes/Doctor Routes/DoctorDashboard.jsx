import DoctorSideBar from "./DoctorSideBar";
import { useState } from "react";
import PatientAppointments from "./PatientAppointments";
import CreatePatientRecord from "./CreatePatientRecord";
import ViewQueuePage from "./ViewQueuePage";

const pages = {
  create: <CreatePatientRecord />,
  appointments: <PatientAppointments />,
  queue: <ViewQueuePage />,
  records: <h1>record</h1>,
};

export default function PatientDashboard() {
  const [currentPage, setCurrentPage] = useState("appointments");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <DoctorSideBar active={currentPage} onNavigate={setCurrentPage} />
      <main
        style={{
          flex: 1,
          marginLeft: "80px",
          width: "calc(100% - 80px)",
          overflowX: "hidden",
          overflowY: "auto",
        }}
      >
        {pages[currentPage]}
      </main>
    </div>
  );
}
