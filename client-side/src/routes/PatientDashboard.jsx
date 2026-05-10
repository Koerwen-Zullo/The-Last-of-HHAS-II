import { useState } from "react";
import SideBarPage from "./SideBarPage";
import PatientBooking from "./Patient Booking/PatientBookingPage";
import QueuePage from "./QueuePage";
import HistoryPage from "./HistoryPage";
import HomePage from "./HomePage";
const pages = {
  home: <HomePage />,
  book: <PatientBooking />,
  queue: <QueuePage />,
  history: <HistoryPage />,
};

export default function PatientDashboard() {
  const [currentPage, setCurrentPage] = useState("book");

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <SideBarPage active={currentPage} onNavigate={setCurrentPage} />
      <main style={{ flex: 1, overflow: "auto" }}>{pages[currentPage]}</main>
    </div>
  );
}
