import { useState } from "react";
import "../../static/CSS/DoctorInformation.css";
import { data, useNavigate } from "react-router-dom";

const DoctorInformation = () => {
  const [formData, setFormData] = useState({
    user_id: localStorage.getItem("user_id"),
    first_name: "",
    middle_name: "",
    last_name: "",
    gender: "",
    date_of_birth: "",
    contact_number: "",
    license_number: "",
    specialization: "",
    department: "",
    years_of_experience: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessageConfirmation("");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/admin/doctor-information`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );
      const data = await response.json();

      if (response.ok) {
        setMessageConfirmation(
          data.message || "Doctor information submitted successfully.",
        );
        setFormData({
          user_id: "",
          first_name: "",
          middle_name: "",
          last_name: "",
          gender: "",
          date_of_birth: "",
          contact_number: "",
          license_number: "",
          specialization: "",
          department: "",
          years_of_experience: "",
        });
        navigate("/admin-dashboard");
      } else {
        setMessageConfirmation(
          data.message || "Unable to save doctor information.",
        );
        setFormData({
          user_id: "",
          first_name: "",
          middle_name: "",
          last_name: "",
          gender: "",
          date_of_birth: "",
          contact_number: "",
          license_number: "",
          specialization: "",
          department: "",
          years_of_experience: "",
        });
      }
    } catch (error) {
      setMessageConfirmation(
        data.message || "Unable to save doctor information.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      className="doctor-information-container"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="header">
        <h1>Doctor Information</h1>
        <p>Use the fields below to register a doctor profile.</p>
      </div>
      <div class="divider"></div>
      <div className="section-block">
        <h2>Personal Details</h2>
        <div className="content-grid">
          <div>
            <label htmlFor="first_name">First Name</label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder="First Name"
              required
            />
          </div>

          <div>
            <label htmlFor="middle_name">Middle Name</label>
            <input
              type="text"
              id="middle_name"
              name="middle_name"
              value={formData.middle_name}
              onChange={handleChange}
              placeholder="Middle Name"
            />
          </div>

          <div>
            <label htmlFor="last_name">Last Name</label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder="Last Name"
              required
            />
          </div>

          <div>
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="date_of_birth">Date of Birth</label>
            <input
              type="date"
              id="date_of_birth"
              name="date_of_birth"
              value={formData.date_of_birth}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="contact_number">Contact Number</label>
            <input
              type="tel"
              id="contact_number"
              name="contact_number"
              value={formData.contact_number}
              onChange={handleChange}
              placeholder="Mobile or Landline Number"
              required
            />
          </div>
        </div>
      </div>

      <div className="section-block">
        <h2>Professional Details</h2>
        <div className="content-grid">
          <div>
            <label htmlFor="license_number">License Number</label>
            <input
              type="text"
              id="license_number"
              name="license_number"
              value={formData.license_number}
              onChange={handleChange}
              placeholder="License Number"
              required
            />
          </div>

          <div>
            <label htmlFor="specialization">Specialization</label>
            <input
              type="text"
              id="specialization"
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              placeholder="e.g. Cardiology"
              required
            />
          </div>

          <div>
            <label htmlFor="department">Department</label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Department"
              required
            />
          </div>

          <div>
            <label htmlFor="years_of_experience">Years of Experience</label>
            <input
              type="number"
              id="years_of_experience"
              name="years_of_experience"
              value={formData.years_of_experience}
              onChange={handleChange}
              placeholder="Years of Experience"
              min="0"
              required
            />
          </div>
        </div>
      </div>

      <div className="submit-button">
        <button type="submit" disabled={isLoading}>
          {isLoading
            ? "Saving doctor information..."
            : "Save Doctor Information"}
        </button>
      </div>

      {messageConfirmation && (
        <p className="form-message">{messageConfirmation}</p>
      )}
    </form>
  );
};

export default DoctorInformation;
