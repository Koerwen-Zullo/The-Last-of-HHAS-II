import { useState, useEffect, use } from "react";
import { useParams, useNavigate } from "react-router-dom";
export default function PatientAppointment() {
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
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
    <div>
      <h1>Appointment Details</h1>
      <p>Name: {currentAppointment.full_name}</p>
      <p>Date: {currentAppointment.appointment_date}</p>
      <p>Type: {currentAppointment.appointment_type}</p>
      <p>Reason For Visit: {currentAppointment.reason_for_visit}</p>
      <button onClick={() => navigate("/doctor-dashboard")}>Back</button>
    </div>
  );
}
