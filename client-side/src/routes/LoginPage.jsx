import { useState } from "react";
import "../static/CSS/LoginPage.css";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");

  return (
    <div class="login">
      <div class="form-container">
        <div class="logo">
          Flexi<span>Care</span>
        </div>

        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to your account</p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="flexicare@email.com" />

          <label>Password</label>
          <div class="password-wrapper">
            <input type="password" placeholder="Enter your Password" />
            <span class="toggle-password"></span>
          </div>

          <div class="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" class="login-btn">
            Login
          </button>
        </form>

        <p class="footer-text">
          Don't have an Account?{" "}
          <a href="#">
            <strong>Register</strong>
          </a>
        </p>
      </div>

      <div class="brand-content">
        <div class="react-logo"></div>
        <h1>Time is health too.</h1>
      </div>
    </div>
  );
}

export default Login;
