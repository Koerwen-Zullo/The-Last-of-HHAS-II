import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../static/CSS/PatientAppointment.css";
import { checkAuth } from "../../context/AuthContext";

export default function PatientAppointment() {
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();

    fetch(`http://127.0.0.1:5000/api/load-patient-appointment/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setCurrentAppointment(data.appointment))
      .catch((err) => console.error(err));
  }, [id]);

  if (!currentAppointment) return <p>Loading...</p>;

  return (
    <div className="patient-appointment-page">
      <section className="patient-appointment-card">
        <div className="patient-appointment-header">
          <div>
            <h1>Appointment Details</h1>
            <p>
              Review the booking information and return to the dashboard when
              finished.
            </p>
          </div>
        </div>

        <div className="patient-appointment-details">
          <div className="patient-appointment-detail">
            <span className="label">Patient Name</span>
            <span className="value">{currentAppointment.full_name}</span>
          </div>
          <div className="patient-appointment-detail">
            <span className="label">Appointment Date</span>
            <span className="value">{currentAppointment.appointment_date}</span>
          </div>
          <div className="patient-appointment-detail">
            <span className="label">Appointment Type</span>
            <span className="value">{currentAppointment.appointment_type}</span>
          </div>
          <div className="patient-appointment-detail">
            <span className="label">Reason for Visit</span>
            <span className="value">{currentAppointment.reason_for_visit}</span>
          </div>
        </div>

        <div className="patient-appointment-actions">
          <button
            className="patient-appointment-button"
            onClick={() => navigate("/doctor-dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}
