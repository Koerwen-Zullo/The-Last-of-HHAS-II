import { useEffect, useState } from "react";
import '../static/CSS/PatientInformation.css';

const PatientInformation = () => {
  return (
    <div className="information-container">
      <div className="header">
        <h1>Patient Information</h1>
        <p>Complete your personal details</p>
      </div>
      <div className="content">
        <h2>
          <strong>Basic Information</strong>
        </h2>
        <div className="content-left">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="First Name"
            required
          />
          <label htmlFor="middleName">Middle Name</label>
          <input
            type="text"
            id="middleName"
            name="middleName"
            placeholder="Middle Name"
          />
          <label htmlFor="date-of-birth">Date of Birth</label>
          <input type="date" id="date-of-birth" name="date-of-birth" required />
          <label htmlFor="sex">Sex</label>
          <select id="Sex" name="Sex" required>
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
            placeholder="Nationality"
            required
          />
        </div>
        <div className="content-right">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="Last Name"
            required
          />
          <label htmlFor="suffix">Suffix</label>
          <input type="text" id="suffix" name="suffix" placeholder="Suffix" />
          <label htmlFor="age">Age</label>
          <input type="number" id="age" name="age" placeholder="Age" required />
          <label htmlFor="civil-status">Civil Status</label>
          <select id="civil-status" name="civil-status" required>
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
            placeholder="Religion"
          />
        </div>
      </div>
      <div className="contact-details">
        <h2>
          <strong>Contact Details</strong>
        </h2>
        <div className="contact-fields">
          <label htmlFor="contact-number">Contact Number</label>
          <input
            type="tel"
            id="contact-number"
            name="contact-number"
            placeholder="Contact Number"
          />
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email Address"
          />
          <label htmlFor="address">Address</label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="Address"
          />
        </div>
      </div>
      <div className="medical-information">
        <h2>
          <strong>Medical Information</strong>
        </h2>
        <div className="medical-fields">
          <label htmlFor="blood-type">Blood Type</label>
          <select id="blood-type" name="blood-type">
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
          <label htmlFor="height">Height</label>
          <input
            type="number"
            id="height"
            name="height"
            placeholder="e.g. 165cm"
          />
          <label htmlFor="weight">Weight</label>
          <input
            type="number"
            id="weight"
            name="weight"
            placeholder="e.g. 60kg"
          />
          <label htmlFor="pwd-senior">PWD/Senior Citizen</label>
          <select id="pwd-senior" name="pwd-senior">
            <option value="">Select Status</option>
            <option value="PWD">PWD</option>
            <option value="Senior Citizen">Senior Citizen</option>
          </select>
          <label htmlFor="allergies">Known Allergies</label>
          <input
            type="text"
            id="allergies"
            name="allergies"
            placeholder="e.g. Penicillin, Shellfish (Leave blank if none)"
          />
          <label htmlFor="existing-conditions">
            Existing Medical Conditions
          </label>
          <input
            type="text"
            id="existing-conditions"
            name="existing-conditions"
            placeholder="e.g. Diabetes, Hypertension (Leave blank if none)"
          />
          <label htmlFor="current-medications">Current Medications</label>
          <input
            type="text"
            id="current-medications"
            name="current-medications"
            placeholder="e.g. Metformin 500mg, Lisinopril 10mg (Leave blank if none)"
          />
        </div>
        <div className="emergency-contact">
          <h2>
            <strong>Emergency Contact</strong>
          </h2>
          <label htmlFor="emergency-contact-name">Contact Name</label>
          <input
            type="text"
            id="emergency-contact-name"
            name="emergency-contact-name"
            placeholder="Full Name"
          />
          <label htmlFor="emergency-contact-relation">Relationship</label>
          <select
            id="emergency-contact-relation"
            name="emergency-contact-relation"
          >
            <option value="">Select Relationship</option>
            <option value="Parent">Parent</option>
            <option value="Sibling">Sibling</option>
            <option value="Spouse">Spouse</option>
            <option value="Friend">Friend</option>
            <option value="Other">Other</option>
          </select>
          <label htmlFor="emergency-contact-number">Contact Number</label>
          <input
            type="tel"
            id="emergency-contact-number"
            name="emergency-contact-number"
            placeholder="09XX-XXX-XXXX"
          />
          <label htmlFor="landline-number">Landline Number</label>
          <input
            type="tel"
            id="landline-number"
            name="landline-number"
            placeholder="Optional"
          />
        </div>
        <div className="submit-button">
          <button type="submit">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default PatientInformation;
