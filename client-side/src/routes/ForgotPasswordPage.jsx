import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Eye, EyeClosed, KeyRound } from "lucide-react";
import "../static/CSS/ForgotPasswordPage.css";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 40;

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const otpRefs = useRef([]);

  useEffect(() => {
    document.body.style.backgroundColor = "#1f7a73";
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  useEffect(() => {
    if (step !== 2) {
      return;
    }

    setCountdown(RESEND_SECONDS);
    const timer = window.setInterval(() => {
      setCountdown((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return value - 1;
      });
    }, 1000);

    window.setTimeout(() => otpRefs.current[0]?.focus(), 0);
    return () => window.clearInterval(timer);
  }, [step]);

  const title = useMemo(() => {
    if (step === 1) return "Forget Password?";
    if (step === 2) return "Enter verification code";
    return "Set New Password?";
  }, [step]);

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleStepOneSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/get-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );
      const data = await response.json();
      if (response.ok) {
        setStep(2);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to backend. Check venv/network!");
    }
  };

  const handleStepTwoSubmit = async (event) => {
    event.preventDefault();
    const otpString = otp.join("");
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/verify-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp: otpString }),
        },
      );
      const data = await response.json();
      if (response.ok) {
        setStep(3);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to backend. Check venv/network!");
    }
  };

  const handleStepThreeSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/change-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );
      const data = await response.json();
      if (response.ok) {
        setSuccessOpen(true);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to backend. Check venv/network!");
    }
  };

  return (
    <main className="forgot-password-page">
      <section className="forgot-card">
        <button
          type="button"
          className="back-link"
          onClick={() => navigate("/login")}
        >
          <ChevronLeft className="back-link-icon" aria-hidden="true" />
          <span>Back</span>
        </button>

        <div className="icon-wrap" aria-hidden="true">
          <KeyRound className="key-round-icon" />
        </div>

        <div className={`step-panel step-${step}`}>
          {step === 1 && (
            <form className="flow-form" onSubmit={handleStepOneSubmit}>
              <div className="copy-block">
                <h1>{title}</h1>
                <p>
                  Enter the email associated with your account and we will email
                  you a verification code to reset your password.
                </p>
              </div>

              <div className="field-group">
                <label htmlFor="emailInput">Email</label>
                <input
                  id="emailInput"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <button type="submit" className="primary-btn">
                Reset Password
              </button>
            </form>
          )}

          {step === 2 && (
            <form className="flow-form" onSubmit={handleStepTwoSubmit}>
              <div className="copy-block">
                <h1>{title}</h1>
                <p>
                  The verification code has been sent to email jane@example.com
                </p>
              </div>

              <div className="otp-wrap" aria-label="Verification code input">
                <div className="otp-group">
                  {otp.slice(0, 3).map((value, index) => (
                    <input
                      key={`otp-a-${index}`}
                      ref={(element) => {
                        otpRefs.current[index] = element;
                      }}
                      className="otp-box"
                      inputMode="numeric"
                      maxLength="1"
                      value={value}
                      onChange={(event) =>
                        handleOtpChange(index, event.target.value)
                      }
                      onKeyDown={(event) => handleOtpKeyDown(index, event)}
                      aria-label={`Digit ${index + 1}`}
                    />
                  ))}
                </div>
                <span className="dash" aria-hidden="true">
                  —
                </span>
                <div className="otp-group">
                  {otp.slice(3, 6).map((value, index) => (
                    <input
                      key={`otp-b-${index}`}
                      ref={(element) => {
                        otpRefs.current[index + 3] = element;
                      }}
                      className="otp-box"
                      inputMode="numeric"
                      maxLength="1"
                      value={value}
                      onChange={(event) =>
                        handleOtpChange(index + 3, event.target.value)
                      }
                      onKeyDown={(event) => handleOtpKeyDown(index + 3, event)}
                      aria-label={`Digit ${index + 4}`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="resend-link"
                disabled={countdown > 0}
                onClick={() => setCountdown(RESEND_SECONDS)}
              >
                {countdown > 0
                  ? `Resend after ${countdown} seconds`
                  : "Resend code"}
              </button>

              <button type="submit" className="primary-btn">
                Submit
              </button>
            </form>
          )}

          {step === 3 && (
            <form className="flow-form" onSubmit={handleStepThreeSubmit}>
              <div className="copy-block">
                <h1>{title}</h1>
                <p>
                  Password requires a minimum of 8 characters and contains a
                  capital letter, numbers and symbols.
                </p>
              </div>

              <div className="field-group">
                <label htmlFor="passwordInput">Password</label>
                <div className="password-wrap">
                  <input
                    id="passwordInput"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="toggle-btn"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeClosed
                        className="eye-toggle-icon"
                        aria-hidden="true"
                      />
                    ) : (
                      <Eye className="eye-toggle-icon" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="primary-btn">
                Continue
              </button>
            </form>
          )}
        </div>

        {successOpen && (
          <div className="success-modal-backdrop" role="presentation">
            <div
              className="success-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="successTitle"
            >
              <div className="success-modal-header">
                <div className="success-badge" aria-hidden="true">
                  <span>✓</span>
                </div>
                <h2 id="successTitle">Success</h2>
              </div>
              <p>Password updated successfully.</p>
              <button
                type="button"
                className="success-modal-btn"
                onClick={() => {
                  setSuccessOpen(false);
                  navigate("/login");
                }}
              >
                OK
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default ForgotPasswordPage;
