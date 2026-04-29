import { useEffect, useState } from "react";
import "../static/CSS/LoginPage.css";
import logo from "../static/images/green_logo.png";
import whiteLogo from "../static/images/whitelogo.png";
import { Link } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");

  useEffect(() => {
    document.body.style.backgroundColor = "#27645f";
  });
  const loginUser = async (e) => {
    e.preventDefault(); //prevents the browser from refreshing
    setIsLoading(true);
    setMessageConfirmation("");

    if (!email || !password) {
      setMessageConfirmation("All fields must be filled");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/api/login", {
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
        console.log("Login successful:", data);
        setMessageConfirmation(data.message);
      } else {
        setMessageConfirmation(data.message);
      }
    } catch (error) {
      console.error(error);
      setMessageConfirmation("Something went wrong. Please Try Again.");
    } finally {
      setIsLoading(false);
    }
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

        <form onSubmit={loginUser}>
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
          {messageConfirmation && <p className="msg">{messageConfirmation}</p>}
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
          {messageConfirmation && <p className="msg">{messageConfirmation}</p>}
          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        {messageConfirmation && <p className="msg">{messageConfirmation}</p>}

        <p className="footer-text">
          Don't have an Account?{" "}
          <Link to="/register">
            <strong>Register</strong>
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

export default Login;
