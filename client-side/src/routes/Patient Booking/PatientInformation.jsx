import { useEffect, useState } from "react";
import "../../static/CSS/PatientInformation.css";
import SideBarPage from "../SideBarPage";
import { Navigate, useNavigate } from "react-router-dom";

export default function PatientInformation() {
  const [formData, setFormData] = useState({
    user_id: localStorage.getItem("user_id") || "",
    first_name: "",
    middle_name: "N/A",
    last_name: "",
    suffix: "N/A",
    date_of_birth: "",
    age: "",
    sex: "",
    civil_status: "",
    nationality: "",
    religion: "",
    mobile_number: "",
    email_address: "",
    address: "",
    blood_type: "",
    height: "",
    weight: "",
    pwd_or_senior_citizen: "N/A",
    known_allergies: "None",
    medical_conditions: "None",
    emergency_contact_name: "None",
    emergency_contact_relationship: "None",
    emergency_contact_number: "None",
    emergency_contact_landline_number: "None",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.backgroundColor = "#27645f";

    const fetchPatientInfo = async () => {
      try {
        const userId = localStorage.getItem("user_id");

        if (!userId) return;

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/api/profile/patient/${userId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await response.json();

        if (response.ok) {
          setFormData((prev) => ({
            ...prev,

            user_id: data.profile.user_id || "",

            first_name: data.profile.first_name || "",
            middle_name: data.profile.middle_name || "N/A",
            last_name: data.profile.last_name || "",
            suffix: data.profile.suffix || "N/A",

            date_of_birth: data.profile.date_of_birth || "",
            age: data.profile.age || "",

            sex: data.profile.sex || "",
            civil_status: data.profile.civil_status || "",
            nationality: data.profile.nationality || "",
            religion: data.profile.religion || "",

            mobile_number: data.profile.mobile_number || "",
            email_address: data.profile.email_address || "",
            address: data.profile.address || "",

            blood_type: data.profile.blood_type || "",

            height: data.profile.height || "",
            weight: data.profile.weight || "",

            pwd_or_senior_citizen: data.profile.pwd_or_senior_citizen || "N/A",

            known_allergies: data.profile.known_allergies || "None",

            medical_conditions: data.profile.medical_conditions || "None",

            emergency_contact_name:
              data.profile.emergency_contact_name || "None",

            emergency_contact_relationship:
              data.profile.emergency_contact_relationship || "None",

            emergency_contact_number:
              data.profile.emergency_contact_number || "None",

            emergency_contact_landline_number:
              data.profile.emergency_contact_landline_number || "None",
          }));
        }
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      }
    };

    fetchPatientInfo();

    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Stop page refresh
    setIsLoading(true);

    console.log(formData.user_id);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/patient-information`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (response.ok) {
        alert("Success: " + data.message);
        if (data.is_profile_completed) {
        }
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to backend. Check venv/network!");
    } finally {
      setIsLoading(false);
      setIsEditing(false);
    }
  };
  return (
    <div className="patient-information-page">
      <div className="decor-image decor-left" />
      <div className="decor-image decor-right" />
      <form
        className="information-container"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="header">
          <h1>Patient Information</h1>
          <p>Complete your personal details.</p>
        </div>
        <div className="divider"></div>
        {/* BASIC INFORMATION */}
        <div className="content">
          <h2>Basic Information</h2>
          <div className="content-left">
            <label htmlFor="first_name">First Name</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="First Name"
              disabled={!isEditing}
              required
            />

            <label htmlFor="middle_name">Middle Name</label>
            <input
              type="text"
              id="middle_name"
              name="middle_name"
              value={formData.middle_name}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Middle Name"
            />

            <label htmlFor="date_of_birth">Date of Birth</label>
            <input
              type="date"
              id="date_of_birth"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              disabled={!isEditing}
              required
            />

            <label htmlFor="sex">Sex</label>
            <select
              id="sex"
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              disabled={!isEditing}
              required
            >
              <option value="">Select Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <label htmlFor="nationality">Nationality</label>
            <input
              type="text"
              id="nationality"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
              placeholder="Nationality"
              disabled={!isEditing}
              required
            />
          </div>

          <div className="content-right">
            <label htmlFor="last_name">Last Name</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Last Name"
              disabled={!isEditing}
              required
            />

            <label htmlFor="suffix">Suffix</label>
            <input
              type="text"
              id="suffix"
              name="suffix"
              value={formData.suffix}
              onChange={handleChange}
              placeholder="e.g. Jr., III"
              disabled={!isEditing}
            />

            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Age"
              disabled={!isEditing}
              required
            />

            <label htmlFor="civil_status">Civil Status</label>
            <select
              id="civil_status"
              name="civil_status"
              value={formData.civil_status}
              onChange={handleChange}
              disabled={!isEditing}
              required
            >
              <option value="">Select Civil Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>

            <label htmlFor="religion">Religion</label>
            <input
              type="text"
              id="religion"
              name="religion"
              value={formData.religion}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Religion"
            />
          </div>
        </div>

        {/* CONTACT DETAILS */}
        <div className="contact-details">
          <h2>Contact Details</h2>
          <div className="contact-fields">
            <label htmlFor="mobile_number">Contact Number</label>
            <input
              type="tel"
              id="mobile_number"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleChange}
              placeholder="09XX-XXX-XXXX"
              disabled={!isEditing}
              required
            />

            <label htmlFor="email_address">Email Address</label>
            <input
              type="email"
              id="email_address"
              name="email_address"
              value={formData.email_address}
              onChange={handleChange}
              placeholder="Email Address"
              disabled={!isEditing}
              required
            />

            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Full Address"
              disabled={!isEditing}
              required
            />
          </div>
        </div>

        {/* MEDICAL INFORMATION */}
        <div className="medical-information">
          <h2>Medical Information</h2>
          <div className="medical-fields">
            <label htmlFor="blood_type">Blood Type</label>
            <select
              id="blood_type"
              name="blood_type"
              value={formData.blood_type}
              disabled={!isEditing}
              onChange={handleChange}
            >
              <option value="">Select Blood Type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>

            <label htmlFor="height">Height (cm)</label>
            <input
              type="number"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="e.g. 165"
            />

            <label htmlFor="weight">Weight (kg)</label>
            <input
              type="number"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="e.g. 60"
            />

            <label htmlFor="pwd_or_senior_citizen">
              PWD/Senior Citizen Status
            </label>
            <select
              id="pwd_or_senior_citizen"
              name="pwd_or_senior_citizen"
              value={formData.pwd_or_senior_citizen}
              disabled={!isEditing}
              onChange={handleChange}
            >
              <option value={"N/A"}>None</option>
              <option value="PWD">PWD</option>
              <option value="Senior Citizen">Senior Citizen</option>
            </select>

            <label htmlFor="known_allergies">Known Allergies</label>
            <input
              type="text"
              id="known_allergies"
              name="known_allergies"
              value={formData.known_allergies}
              onChange={handleChange}
              placeholder="Leave blank if none"
              disabled={!isEditing}
            />

            <label htmlFor="medical_conditions">Medical Conditions</label>
            <input
              type="text"
              id="medical_conditions"
              name="medical_conditions"
              value={formData.medical_conditions}
              onChange={handleChange}
              placeholder="e.g. Diabetes"
              disabled={!isEditing}
            />
          </div>

          {/* EMERGENCY CONTACT */}
          <div className="emergency-contact">
            <h2>Emergency Contact</h2>
            <label htmlFor="emergency_contact_name">Contact Name</label>
            <input
              type="text"
              id="emergency_contact_name"
              name="emergency_contact_name"
              value={formData.emergency_contact_name}
              onChange={handleChange}
              placeholder="Full Name"
              disabled={!isEditing}
            />

            <label htmlFor="emergency_contact_relationship">Relationship</label>
            <input
              type="text"
              id="emergency_contact_relationship"
              name="emergency_contact_relationship"
              value={formData.emergency_contact_relationship}
              onChange={handleChange}
              placeholder="e.g. Parent"
              disabled={!isEditing}
            />

            <label htmlFor="emergency_contact_number">Contact Number</label>
            <input
              type="tel"
              id="emergency_contact_number"
              name="emergency_contact_number"
              value={formData.emergency_contact_number}
              onChange={handleChange}
              placeholder="09XX-XXX-XXXX"
              disabled={!isEditing}
            />

            <label htmlFor="emergency_contact_landline_number">
              Landline Number
            </label>
            <input
              type="tel"
              id="emergency_contact_landline_number"
              name="emergency_contact_landline_number"
              value={formData.emergency_contact_landline_number}
              onChange={handleChange}
              placeholder="Optional"
              disabled={!isEditing}
            />
          </div>

          <div className="submit-button">
            <button
              type="button"
              className="secondary-button back-button"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>
            <button
              type="button"
              className="secondary-button edit-button"
              onClick={() => setIsEditing((prev) => !prev)}
            >
              {isEditing ? "Cancel Edit" : "Edit"}
            </button>
            {isEditing ? (
              <button type="submit" disabled={isLoading}>
                {isLoading ? "Saving..." : "Save Changes"}
              </button>
            ) : null}
          </div>
        </div>
      </form>
    </div>
  );
}
