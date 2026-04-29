import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBarPage from './NavBarPage';
import '../static/CSS/LandingPage.css';
import illustrationsHome from '../static/images/illustrations_home.png';
import illustrations2 from '../static/images/illustrations2.png';

const LandingPage = () => {

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── NAVBAR ───────────────────────────────── */}
      <NavBarPage />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="hero" id="home">
        <div className="hero-ring r1" />
        <div className="hero-ring r2" />
        <div className="hero-ring r3" />

        <div className="hero-content">
          <span className="hero-label">Online Hybrid Healthcare System</span>
          <h1 className="hero-title">
            Healthcare scheduling<br />in the Philippines
          </h1>
          <p className="hero-sub">
            Book appointments online, track your queue in real time, and manage
            your medical records — from any device
          </p>
          <Link to="/login" className="btn-primary">Get Started</Link>
        </div>

        <div className="hero-illus">
          <div className="illus-row">
            <img
              className="illus-img sm illus-left"
              src={illustrationsHome}
              alt="Healthcare illustration"
            />
            <img
              className="illus-img lg illus-center"
              src={illustrationsHome}
              alt="Patient care illustration"
            />
            <img
              className="illus-img sm illus-right"
              src={illustrationsHome}
              alt="Mobile QR illustration"
            />
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────── */}
      <section className="about" id="about">
        <div className="blob blob-tr" />
        <div className="blob blob-bl" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <span className="section-label reveal">About FlexiCare</span>
          <h2 className="about-title reveal d1">
            A place to manage your health,<br />
            where every appointment becomes effortless
          </h2>
          <p className="about-desc reveal d2">
            FlexiCare bridges the gap between patients and healthcare providers,
            reducing wait times and improving the quality of care in every facility.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────── */}
      <section className="how" id="how">
        <div className="container">
          <div className="how-left">
            <span className="section-label reveal">How It Works</span>
            <h2 className="how-title reveal d1">
              Everything you need,<br />in one place
            </h2>

            <div className="steps">
              <div className="step reveal d1">
                <div className="step-num">1</div>
                <div className="step-body">
                  <h5>Create Account</h5>
                  <p>Sign up with your basic details and complete your patient profile.</p>
                </div>
              </div>

              <div className="step reveal d2">
                <div className="step-num">2</div>
                <div className="step-body">
                  <h5>Book an appointment</h5>
                  <p>
                    Choose a date on the calendar, pick an available time slot,
                    select your doctor, and specify the type of appointment.
                  </p>
                </div>
              </div>

              <div className="step reveal d3">
                <div className="step-num">3</div>
                <div className="step-body">
                  <h5>Track your queue in real time</h5>
                  <p>
                    On the day of your visit, open Queue Status to see your assigned
                    number and how many patients are ahead. Updates live — no need to
                    refresh or call the clinic.
                  </p>
                </div>
              </div>

              <div className="step reveal d4">
                <div className="step-num">4</div>
                <div className="step-body">
                  <h5>Attend your consultation</h5>
                  <p>
                    Proceed to your designated room when your number is called. After
                    the visit, your appointment is logged as Completed, Upcoming, or
                    Cancelled.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="how-right reveal d2">
            <img
              className="how-illustration"
              src={illustrations2}
              alt="Appointment booking dashboard illustration"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="cta" id="cta">
        <div className="cta-ring cr1" />
        <div className="cta-ring cr2" />
        <div className="container">
          <span className="section-label reveal">Get Started Today</span>
          <h2 className="cta-title reveal d1">
            Book your appointment<br />at any time
          </h2>
          <div className="cta-btns reveal d2">
            <Link to="/register" className="btn-cta-solid">Create Account</Link>
            <a href="#how" className="btn-cta-outline">Learn More</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────── */}
      <footer className="footer">
        <div className="container">
          <span className="footer-copy">© 2026 FlexiCare.</span>
          <ul className="footer-links">
            <li><a href="/terms">Terms of Services</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/cookies">Cookies</a></li>
          </ul>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;