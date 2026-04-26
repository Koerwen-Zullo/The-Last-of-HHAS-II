import { useState } from "react";
import "../static/CSS/LoginPage.css";
import logo from "../static/images/flexicare.png";
import whiteLogo from "../static/images/white flexicare.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");

  return (
    <div className="login">
      <div className="form-container">
        <div className="icon-wrapper">
          <img src={logo} alt="FlexiCare Logo" className="icon" />
          <span className="logo">
            Flexi<span>Care</span>
          </span>
        </div>

        <div className="header">
          <h2>Welcome Back!</h2>
          <p className="subtitle">Sign in to your account</p>
        </div>

        <form>
          <label className="email-address">Email Address</label>
          <div className="email-wrapper">
            <input type="email" placeholder="flexicare@email.com" />
          </div>

          <label className="password-address">Password</label>
          <div className="password-wrapper">
            <input type="password" placeholder="Enter your Password" />
            <span className="toggle-password"></span>
          </div>

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="footer-text">
          Don't have an Account?{" "}
          <a href="/register">
            <strong>Register</strong>
          </a>
        </p>
      </div>

      <div className="brand-content">
        <div className="brand-center">
          <div className="react-logo">
            <img src={whiteLogo} alt="flexicare-right-logo" />
          </div>
          <div className="text-container">
            <h1 className="fade-text">Time is health too.</h1>
            <h1 className="fade-text delay">
              Never miss an appointment again.
            </h1>
            <h1 className="fade-text delay-long">
              Healthcare made simple for you.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
