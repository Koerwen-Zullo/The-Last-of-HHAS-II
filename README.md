# Healthcare Appointment Booking System

A web-based scheduling platform designed to eliminate physical walk-ins and reduce heavy phone call volumes during busy clinic hours. Patients can register remotely, view available doctors, and book appointments instantly. Doctors or clinic staff can then access a digital dashboard to review requests and call patients to verify bookings.

## 👥 Group Course Project
This repository hosts a collaborative project developed for our university course evaluation.

---

## 🛠️ Tech Stack

- **Frontend:** [React](https://react.dev) (JavaScript, Component-driven UI)
- **Backend:** [Flask](https://palletsprojects.com) (Python micro-framework)
- **API:** RESTful API exchanging JSON data

---

## 🚀 Key Features

- **Patient Registration:** Secure account creation to track user bookings and contact details.
- **Doctor Directory:** Browse and select doctors based on specialization and availability.
- **Fast Remote Booking:** Allows patients to secure an appointment slot from anywhere.
- **Verification Dashboard:** Staff portal to view pending requests, retrieve patient phone numbers, and update booking statuses post-call.

---

## 💻 Local Setup Instructions

Follow these steps to set up and run the project locally on your machine.

### Prerequisites
Make sure you have these installed:
- [Git](https://git-scm.com)
- [Python 3.x](https://python.org)
- [Node.js & npm](https://nodejs.org)

---

### 1. Clone the Project
Open your VS Code terminal and clone the repository:
```bash
git clone <your-github-repo-url>
cd <your-repo-folder-name>
```

### 2. Backend Setup (Flask)
Navigate into your backend folder to set up your Python environment:
```bash
# Move to backend directory
cd backend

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
python app.py
```
*The Flask API will run on `http://127.0.0.1:5000`.*

### 3. Frontend Setup (React)
Open a **new terminal window** in VS Code to run your frontend client simultaneously:
```bash
# Move to frontend directory
cd frontend

# Install Node modules
npm install

# Start the React development server
npm start
```
*The React application will open automatically in your browser at `http://localhost:3000`.*

---

## 🌐 Deployment Configuration

This project is fully deployed in production with split hosting architectures for optimal performance.

### 1. Frontend Deployment (Vercel)
The React user interface is securely hosted on [Vercel](https://vercel.com). 

- **Framework Preset:** `Create React App` (or Vite)
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `build` (or `dist`)
- **Environment Variables:** `REACT_APP_API_URL` links directly to the production Render endpoint.

### 2. Backend Deployment (Render)
The Flask core logic and data processing are hosted on [Render](https://render.com).

- **Service Type:** Web Service
- **Language:** `Python`
- **Root Directory:** `backend`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `gunicorn app:app`
- **Environment Variables:** Configured within the Render dashboard for secrets and environment status.

---

## 👥 Team Contributors
- Leynes, Miracle Esther
- Bellen, Shenna Mae
- Zullo, Koerwen
