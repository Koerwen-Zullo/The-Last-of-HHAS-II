import { useEffect, useState } from "react";
import { Loader, RollerCoaster } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../static/CSS/LoginPage.css";
import logo from "../static/images/green_logo.png";
import whiteLogo from "../static/images/whitelogo.png";
import { Link } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [messageConfirmation, setMessageConfirmation] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.backgroundColor = "#27645f"; // changes background color when going to the route
  });

  const loginUser = async (e) => {
    e.preventDefault(); //prevents the browser from refreshing
    setIsLoading(true);
    setEmailErrorMessage("");
    setPasswordErrorMessage("");
    setMessageConfirmation("");

    if (!email && !password) {
      setEmailErrorMessage("Email Field is Empty");
      setPasswordErrorMessage("Password Field is Empty");
      setIsLoading(false);
      return;
    }

    if (!email.includes("@gmail.com")) {
      setEmailErrorMessage("Email is invalid");
      setIsLoading(false);
      return;
    }
    if (!password) {
      setPasswordErrorMessage("Password is invalid");
      setIsLoading(false);
    }

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/login`,
        {
          // fetch data from the backend
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setEmail("");
        setPassword("");
        setMessageConfirmation(data.message);
        if (data.role === "patient") {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user_id", data.user_id);
          navigate("/patient-dashboard");
        } else if (data.role === "admin") {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user_id", data.user_id);
          navigate("/admin-dashboard");
        } else if (data.role === "doctor") {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user_id", data.user_id);
          navigate("/doctor-dashboard");
        }
      } else {
        setMessageConfirmation(data.message);
      }
    } catch (error) {
      setEmail("");
      setPassword("");
      setEmailErrorMessage("");
      setPasswordErrorMessage("");
      setMessageConfirmation("Something went wrong. Please Try Again.");
      console.error(error);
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

        <form noValidate onSubmit={loginUser}>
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
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {passwordErrorMessage}
          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? <Loader /> : "Login"}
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
