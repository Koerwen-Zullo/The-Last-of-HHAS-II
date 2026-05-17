import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../static/CSS/PatientAppointments.css";

export default function PatientAppointments() { 
  const [tableData, setTableData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    fetchTable();
  }, []);

  const fetchTable = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://127.0.0.1:5000/api/load-patient-appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        console.log("Error:", data.message || data.msg);
        setTableData([]);
        return;
      }

      setTableData(data.appointments || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      setTableData([]);
    }
  };

  if (tableData === null) {
    return (
      <div className="patient-appointments-page">
        <section className="patient-appointments-card">Loading...</section>
      </div>
    );
  }
 
  return (
    <div className="patient-appointments-page">
      <section className="patient-appointments-card">
        <div className="patient-appointments-header">
          <div>
            <h1>My Appointments</h1>
            <p className="subtitle">Your upcoming and past appointments</p>
          </div>
        </div>

        <div className="table-wrap">
          <table className="patient-appointments-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Appointment Date</th>
                <th>DOB</th>
                <th>Doctor ID</th>
                <th>Type</th>
                <th>Reason</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={8}>No appointments found.</td>
                </tr>
              ) : (
                tableData.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.id}</td>
                    <td>{appointment.full_name}</td>
                    <td>{appointment.appointment_date}</td>
                    <td>{appointment.date_of_birth}</td>
                    <td>{appointment.doctor_id}</td>
                    <td>{appointment.appointment_type}</td>
                    <td>{appointment.reason_for_visit}</td>
                    <td>
                      <button
                        className="view-button"
                        onClick={() =>
                          navigate(`/load-patient-appointment/${appointment.id}`)
                        }
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>Full Name</th>
            <th>Appointment Date</th>
            <th>Date of Birth</th>
            <th>Doctor ID</th>
            <th>Appointment Type</th>
            <th>Reason for Visit</th>
          </tr>
        </thead>

        <tbody>
          {tableData.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.id}</td>
              <td>{appointment.user_id}</td>
              <td>{appointment.full_name}</td>
              <td>{appointment.appointment_date}</td>
              <td>{appointment.date_of_birth}</td>
              <td>{appointment.doctor_id}</td>
              <td>{appointment.appointment_type}</td>
              <td>{appointment.reason_for_visit}</td>
              <td>
                <button
                  onClick={() =>
                    navigate(`/load-patient-appointment/${appointment.id}`)
                  }
                >
                  View
                </button>
                <button
                  onClick={() =>
                    navigate(
                      `/doctor-dashboard/approve-appointment/${appointment.id}`,
                    )
                  }
                >
                  Approve
                </button>
              </td>
            </tr>
          )) || <p>Loading...</p>}
        </tbody>
      </table>
    </div>
  );
}
