<div align="center">

<!-- Animated Neon Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:090d16,50:6a00f4,100:00f5d4&height=200&section=header&text=THE%20LAST%20OF%20HHAS%20II&fontSize=44&fontColor=00f5d4&fontAlignY=38&desc=Healthcare%20Booking%20System&descAlignY=58&descColor=ff007f" width="100%" />

<!-- Neon Typing Tagline -->
<a href="https://github.com/Koerwen-Zullo/The-Last-of-HHAS-II">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=00F5D4&center=true&vCenter=true&width=600&lines=Full-Stack+Healthcare+Booking;React+19+%2B+Flask+REST+API;Patient%2C+Doctor+%26+Admin+Portals" alt="Typing SVG" />
</a>

<br/>

<!-- Neon Shields.io Badges -->
![React](https://img.shields.io/badge/FRONTEND-REACT%2019-090d16?style=for-the-badge&logo=react&logoColor=00f5d4&labelColor=141b2d&color=00f5d4)
![Flask](https://img.shields.io/badge/BACKEND-FLASK%20%2B%20JWT-090d16?style=for-the-badge&logo=python&logoColor=ff007f&labelColor=141b2d&color=ff007f)
![SQLAlchemy](https://img.shields.io/badge/ORM-SQLALCHEMY-090d16?style=for-the-badge&logo=postgresql&logoColor=9b5de5&labelColor=141b2d&color=9b5de5)
![Deploy](https://img.shields.io/badge/HOST-VERCEL%20%2B%20RENDER-090d16?style=for-the-badge&logo=render&logoColor=00bbf9&labelColor=141b2d&color=00bbf9)

</div>

---

## `⚡` Overview

**The Last of HHAS II** is a web-based **Healthcare Appointment Booking System** designed to eliminate physical walk-ins and reduce heavy phone call volumes during busy clinic hours. Patients can register remotely, browse available doctors by specialization, and book appointments instantly through a multi-step wizard, while doctors, clinic staff, and administrators manage queues, verify requests, and maintain medical records from dedicated portals.

> [!NOTE]
> **Group Course Project & Database Seeding:** Developed collaboratively for university course evaluation. On startup inside `create_app()`, `database.create_all()` initializes the schema tables and automatically populates initial sample records via `samples.populate_database()` when `User.query.first()` is empty.

---

## `✦` Key Features & Role Portals

| Portal / Module | Key Files & Routes | Capabilities |
| :--- | :--- | :--- |
| **`🔐` Patient Registration & Auth** | `LandingPage.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `ForgotPasswordPage.jsx`, `auth.py` | Secure account creation, JWT authentication, password recovery, and `AuthContext` state handling (`/api` blueprint). |
| **`🩺` Fast Remote Booking** | `PatientBookingPage.jsx`, `Step1–Step4`, `PatientBookingContext.js`, `HistoryPage.jsx`, `PatientInformation.jsx` | Multi-step appointment wizard, doctor directory filtering by specialization and availability, booking history, and patient health profiles. |
| **`👨‍⚕️` Doctor & Verification Portal** | `DoctorDashboard.jsx`, `ViewQueuePage.jsx`, `PatientAppointments.jsx`, `CreatePatientRecord.jsx`, `ViewPatientRecord.jsx` | Staff/doctor dashboard to review pending requests, retrieve patient phone numbers for verification calls, update statuses, and manage patient records. |
| **`🛡️` Admin Console** | `AdminDashboard.jsx`, `AdminPage.jsx`, `AdminRegister.jsx`, `DoctorRegister.jsx`, `ViewAdmins.jsx`, `ViewDoctors.jsx` | Admin and doctor account registration, directory management, and clinic system administration. |

---

## `🧬` System Architecture

```mermaid
flowchart LR
    Client([React 19 Client<br/>client-side/src]) -->|REST / JSON<br/>/api/*| Server[Flask App Factory<br/>server-side/app]
    Server --> Auth[Flask-JWT-Extended<br/>& Flask-Bcrypt]
    Server --> Mail[Flask-Mail<br/>SMTP]
    Server --> ORM[SQLAlchemy Models<br/>User / Patient / Doctor / Admin]
    ORM --> DB[(Relational DB<br/>via SQLALCHEMY_DATABASE_URI)]
```

---

## `📂` Directory Structure

```text
The-Last-of-HHAS-II/
├── client-side/
│   ├── package.json                          # React 19, Router 7, & Lucide React dependencies
│   ├── public/                               # Static index.html, manifest, & icons
│   └── src/
│       ├── App.js                            # Application routes & BookingProvider wrapper
│       ├── api.js                            # Backend API base URL config
│       ├── context/                          # AuthContext & PatientBookingContext
│       ├── routes/                           # Auth, Patient Booking, Doctor, & Admin views
│       └── static/                           # Page CSS stylesheets & medical/logo images
└── server-side/
    ├── main.py                               # Flask entry point & PORT runner
    ├── Procfile                              # Gunicorn process command (web: gunicorn main:app)
    ├── requirements.txt                      # Python backend & database dependencies
    └── app/
        ├── __init__.py                       # App factory, CORS, JWT, Mail, & DB seed hook
        ├── databasesamples/samples.py        # Initial sample database populator
        ├── routes/auth.py                    # Authentication & API route handlers
        └── schema/models.py                  # User, Patient, Doctor, Admin, Appointment, & Record models
```

---

## `💻` Local Setup Instructions

Follow these steps to set up and run the project locally on your machine.

### Prerequisites
Make sure you have these installed:
* [Git](https://git-scm.com)
* [Python 3.x](https://python.org)
* [Node.js & npm](https://nodejs.org)

### 1. Clone the Project
Open your VS Code terminal and clone the repository:

```bash
git clone https://github.com/Koerwen-Zullo/The-Last-of-HHAS-II.git
cd The-Last-of-HHAS-II
```

### 2. Backend Setup (`server-side`)
Navigate into `server-side` to set up your Python virtual environment and start the Flask API:

```bash
# Move to backend directory
cd server-side

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install backend dependencies
pip install -r requirements.txt

# Start the Flask development server
python main.py
```

> *The Flask API will run on `[http://127.0.0.1:5000](http://127.0.0.1:5000)`. Configure your `.env` file with `SQLALCHEMY_DATABASE_URI`, `JWT_SECRET_KEY`, `FRONTEND_URL`, `MAIL_USERNAME`, and `MAIL_PASSWORD` before starting.*

### 3. Frontend Setup (`client-side`)
Open a **new terminal window** in VS Code to run your frontend client simultaneously:

```bash
# Move to frontend directory
cd client-side

# Install frontend dependencies
npm install

# Start the React development server
npm start
```

> *The React app will open at `http://localhost:3000`.*
---

## `👾` Developers

<div align="center">

| Developer | Role | GitHub |
| :--- | :--- | :--- |
| **Your Name** | Full-Stack Lead & Backend Architecture | [![GitHub](https://img.shields.io/badge/GITHUB-@Koerwen--Zullo-090d16?style=for-the-badge&logo=github&logoColor=00f5d4&labelColor=141b2d&color=00f5d4)](https://github.com/Koerwen-Zullo) |
| **Member 2 Name** | Frontend & UI/UX Development | [![GitHub](https://img.shields.io/badge/GITHUB-@username2-090d16?style=for-the-badge&logo=github&logoColor=ff007f&labelColor=141b2d&color=ff007f)](https://github.com/username2) |
| **Member 3 Name** | Database & API Integration | [![GitHub](https://img.shields.io/badge/GITHUB-@username3-090d16?style=for-the-badge&logo=github&logoColor=9b5de5&labelColor=141b2d&color=9b5de5)](https://github.com/username3) |
| **Member 4 Name** | Documentation & QA Testing | [![GitHub](https://img.shields.io/badge/GITHUB-@username4-090d16?style=for-the-badge&logo=github&logoColor=00bbf9&labelColor=141b2d&color=00bbf9)](https://github.com/username4) |

</div>
