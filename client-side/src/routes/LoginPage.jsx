import { useState } from "react";
import "../static/CSS/LoginPage.css";
import logo from "../static/images/flexicare.png";
import whiteLogo from "../static/images/white flexicare.png";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login
    setTimeout(() => {
      setMessageConfirmation("Login successful!");
      setIsLoading(false);
    }, 1000);
  };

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

        <form onSubmit={handleSubmit}>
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

          <label>Password</label>
          <div className="password-wrapper">
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        {messageConfirmation && (
          <p className="success-msg">{messageConfirmation}</p>
        )}

        <p className="footer-text">
          Don't have an Account?{" "}
          <a href="/register">
            <strong>Register</strong>
          </a>
        </p>
      </div>

      <div className="brand-content">
        <div className="react-logo">
          <img src={whiteLogo} alt="flexicare-right-logo" />
        </div>
        <div className="text-container">
          <h1 className="fade-text">Time is health too.</h1>
          <h1 className="fade-text delay">Never miss an appointment again.</h1>
          <h1 className="fade-text delay-long">
            Healthcare made simple for you.
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Login;
