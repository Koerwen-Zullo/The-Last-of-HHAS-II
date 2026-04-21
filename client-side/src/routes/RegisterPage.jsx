import { useState } from "react";
import "../static/CSS/RegisterPage.css";
function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const registerUser = async (e) => {};

  return (
    <div class="register">
      <div class="form-container">
        <div class="logo">
          Flexi<span>Care</span>
        </div>

        <h2>Welcome</h2>
        <p class="subtitle">Create an account</p>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="flexicare@email.com" />

          <label>Password</label>
          <div class="password-wrapper">
            <input type="password" placeholder="Create your Password" />
            <span class="toggle-password"></span>
          </div>

          <button type="submit" class="register-btn">
            Login
          </button>
        </form>

        <p class="footer-text">
          Have an account?{" "}
          <a href="#">
            <strong>Login</strong>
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
export default Register;
