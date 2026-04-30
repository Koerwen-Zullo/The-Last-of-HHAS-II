import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../static/CSS/RegisterPage.css";
import logo from "../static/images/green_logo.png";
import whiteLogo from "../static/images/whitelogo.png";
import { Loader } from "lucide-react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [messageConfirmation, setMessageConfirmation] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  useEffect(() => {
    document.body.style.backgroundColor = "#27645f";
  });

  const registerUser = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setEmailErrorMessage("");
    setPasswordErrorMessage("");
    setMessageConfirmation("");

    if (!email && !password) {
      setEmailErrorMessage("Email is Empty");
      setPasswordErrorMessage("Password is Empty");
    }

    if (!email.includes("@gmail.com")) {
      setEmailErrorMessage("Email is invalid");
      setIsLoading(false);
      return;
    }

    if (!password && password < 7) {
      setPasswordErrorMessage("Password is invalid");
      setIsLoading(false);
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setEmail("");
        setPassword("");
        setEmailErrorMessage("");
        setPasswordErrorMessage("");
        setMessageConfirmation(data.message);
        localStorage.setItem("current_user_id", data.user_id);
        console.log("Registration successful:", data);

        if (data.role === "patient") {
          navigate("/register/patient-information");
        }
      } else {
        setMessageConfirmation(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessageConfirmation("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register">
      <div className="form-container">
        <div className="icon-wrapper">
          <img src={logo} alt="FlexiCare Logo" className="icon" />
          <span className="logo">
            Flexi<span>Care</span>
          </span>
        </div>

        <div className="header">
          <h2>Create Account</h2>
          <p className="subtitle">Sign up to get started</p>
        </div>

        <form noValidate onSubmit={registerUser}>
          <label>Email Address</label>
          <div className="email-wrapper">
            <input
              type="email"
              placeholder="flexicare@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {emailErrorMessage}
          <label>Password</label>
          <div className="password-wrapper">
            <input
              type="password"
              placeholder="Create your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {passwordErrorMessage}

          <button type="submit" className="register-btn" disabled={isLoading}>
            {isLoading ? <Loader /> : "Register"}
          </button>
        </form>

        {messageConfirmation && <p className="msg">{messageConfirmation}</p>}

        <p className="footer-text">
          Already have an account?{" "}
          <Link to="/login">
            <strong>Login</strong>
          </Link>
        </p>
      </div>

      <div className="brand-content">
        <div className="react-logo">
          <img src={whiteLogo} alt="flexicare-right-logo" />
        </div>
        <div className="text-container">
          <h1 style={{ fontSize: "45px" }} className="fade-text">
            Time is health too.
          </h1>
          <h1 style={{ fontSize: "45px" }} className="fade-text delay">
            Never miss an appointment again.
          </h1>
          <h1 style={{ fontSize: "45px" }} className="fade-text delay-long">
            Healthcare made simple for you.
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Register;
