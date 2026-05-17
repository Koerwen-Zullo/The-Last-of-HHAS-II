import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function CreatePatientRecord() {
  const [formData, setFormData] = useState({
    appointment_date: "",
    full_name: "",
    status: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/approve-appointment/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setFormData({
          appointment_date: data.appointment_date,
          full_name: data.full_name,
          status: data.status,
        });
      })
      .catch((err) => console.error(err));
  }, [id]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <h1>Appointment Record for Patient </h1>

      <label htmlFor="appointment_date">Date of Birth</label>
      <input
        type="date"
        id="appointment_date"
        name="appointment_date"
        value={formData.appointment_date}
        onChange={handleChange}
        required
      />
      <label htmlFor="full_name">Date of Birth</label>
      <input
        type="text"
        id="full_name"
        name="full_name"
        value={formData.full_name}
        onChange={handleChange}
        required
      />
      <label htmlFor="status">Date of Birth</label>
      <input
        type="text"
        id="status"
        name="status"
        value={formData.status}
        onChange={handleChange}
        required
      />
      <button
        onClick={() => {
          navigate("/doctor-dashboard");
        }}
      >
        Back
      </button>
    </div>
  );
}
