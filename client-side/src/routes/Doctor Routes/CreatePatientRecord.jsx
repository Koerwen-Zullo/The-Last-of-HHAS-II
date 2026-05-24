import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { checkAuth } from "../../context/AuthContext";
import "../../static/CSS/CreatePatientRecord.css";

export default function CreatePatientRecord() {
  const [formData, setFormData] = useState({
    date_of_visit: "",
    appointment_status: "",
    blood_pressure: "",
    heart_rate: "",
    temperature: "",
    weight: "",
    height: "",
    diagnosis: "",
    prescription: "",
    follow_up_date: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const { id } = useParams();

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/approve-appointment/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            date_of_visit: formData.date_of_visit,
            blood_pressure: formData.blood_pressure,
            heart_rate: formData.heart_rate,
            temperature: formData.temperature,
            weight: formData.weight,
            height: formData.height,
            diagnosis: formData.diagnosis,
            prescription: formData.prescription,
            follow_up_date: formData.follow_up_date,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setSaveMessage(data.message || "Record saved successfully.");
        navigate("/doctor-dashboard");
      } else {
        setSaveMessage(data.message || "Unable to save record.");
      }
    } catch (error) {
      console.error(error);
      setSaveMessage("Unable to save record.");
    } finally {
      setIsSaving(false);
    }
  };
  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();
  }, []);
  return (
    <div className="create-record-page">
      <section className="create-record-card">
        <h1>Create Patient Record</h1>

        <div className="create-record-form">
          <div className="record-field">
            <label htmlFor="date_of_visit">Date of Visit</label>
            <input
              type="date"
              id="date_of_visit"
              name="date_of_visit"
              value={formData.date_of_visit}
              onChange={handleChange}
              required
            />
          </div>

          <div className="record-field">
            <label htmlFor="blood_pressure">Blood Pressure</label>
            <input
              type="text"
              id="blood_pressure"
              name="blood_pressure"
              value={formData.blood_pressure}
              onChange={handleChange}
              placeholder="120/80"
            />
          </div>

          <div className="record-field">
            <label htmlFor="heart_rate">Heart Rate</label>
            <input
              type="text"
              id="heart_rate"
              name="heart_rate"
              value={formData.heart_rate}
              onChange={handleChange}
              placeholder="72 bpm"
            />
          </div>

          <div className="record-field">
            <label htmlFor="temperature">Temperature</label>
            <input
              type="text"
              id="temperature"
              name="temperature"
              value={formData.temperature}
              onChange={handleChange}
              placeholder="36.5°C"
            />
          </div>

          <div className="record-field">
            <label htmlFor="weight">Weight</label>
            <input
              type="text"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="70 kg"
            />
          </div>

          <div className="record-field">
            <label htmlFor="height">Height</label>
            <input
              type="text"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="170 cm"
            />
          </div>

          <div className="record-field">
            <label htmlFor="diagnosis">Diagnosis</label>
            <textarea
              id="diagnosis"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="record-field">
            <label htmlFor="prescription">Prescription</label>
            <textarea
              id="prescription"
              name="prescription"
              value={formData.prescription}
              onChange={handleChange}
              rows={4}
            />
          </div>

          <div className="record-field">
            <label htmlFor="follow_up_date">Follow Up Date</label>
            <input
              type="date"
              id="follow_up_date"
              name="follow_up_date"
              value={formData.follow_up_date}
              onChange={handleChange}
            />
          </div>

          <div className="record-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/doctor-dashboard")}
            >
              Back
            </button>

            <button type="button" disabled={isSaving} onClick={handleSave}>
              {isSaving ? "Saving..." : "Save Record"}
            </button>
          </div>

          {saveMessage && <p className="form-message">{saveMessage}</p>}
        </div>
      </section>
    </div>
  );
}
