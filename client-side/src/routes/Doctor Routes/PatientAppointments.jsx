import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../static/CSS/PatientAppointments.css";
import { checkAuth } from "../../context/AuthContext";

export default function PatientAppointments() {
  const [tableData, setTableData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();

    fetchTable();
  }, []);

  const fetchTable = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/load-patient-appointments`,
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
                <th>Full Name</th>
                <th>Appointment Date</th>
                <th>Type</th>
                <th>Reason</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {tableData.length === 0 ? (
                <tr>
                  <td colSpan={5}>No appointments found.</td>
                </tr>
              ) : (
                tableData.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.full_name}</td>
                    <td>{appointment.appointment_date}</td>
                    <td>{appointment.appointment_type}</td>
                    <td>{appointment.reason_for_visit}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="view-button"
                          onClick={() =>
                            navigate(
                              `/doctor-dashboard/patient-appointment/${appointment.id}`,
                            )
                          }
                        >
                          View
                        </button>

                        <button
                          className="view-button"
                          onClick={() =>
                            navigate(
                              `/doctor-dashboard/approve-appointment/${appointment.id}`,
                            )
                          }
                        >
                          Approve
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
