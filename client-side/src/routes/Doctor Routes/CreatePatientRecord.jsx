import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../static/CSS/CreatePatientRecord.css";

export default function CreatePatientRecord() {
  const [formData, setFormData] = useState({
    appointment_date: "",
    full_name: "",
    status: "",
    diagnosis: "",
    prescription: "",
    notes: "",
    created_at: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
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
          diagnosis: data.diagnosis || "",
          prescription: data.prescription || "",
          notes: data.notes || "",
          created_at: data.created_at || data.createdAt || "",
        });
      })
      .catch((err) => console.error(err));
  }, [id]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/api/approve-appointment/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            appointment_date: formData.appointment_date,
            diagnosis: formData.diagnosis,
            prescription: formData.prescription,
            notes: formData.notes,
            created_at: formData.created_at,
            status: formData.status || "Completed",
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setSaveMessage(data.message || "Record saved successfully.");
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

  return (
    <div className="create-record-page">
      <section className="create-record-card">
        <h1>Appointment Record for Patient</h1>
        <div className="create-record-form">
          <div className="record-field">
            <label htmlFor="appointment_date">Date of Visit</label>
            <input
              type="date"
              id="appointment_date"
              name="appointment_date"
              value={formData.appointment_date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="record-field">
            <label htmlFor="diagnosis">Diagnosis</label>
            <input
              type="text"
              id="diagnosis"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              required
            />
          </div>

          <div className="record-field">
            <label htmlFor="prescription">Prescription</label>
            <input
              type="text"
              id="prescription"
              name="prescription"
              value={formData.prescription}
              onChange={handleChange}
              required
            />
          </div>

          <div className="record-field">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>

          <div className="record-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                navigate("/doctor-dashboard");
              }}
            >
              Back
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
          {saveMessage && (
            <p className="form-message">{saveMessage}</p>
          )}
        </div>
      </section>
    </div>
  );
}
