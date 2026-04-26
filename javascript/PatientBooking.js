const API = "http://127.0.0.1:5000/api";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const SLOTS = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:30 PM",
  "01:30 PM",
  "02:30 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];
const UNAVAILABLE = [6, 8];

let now = new Date();
let viewYear = now.getFullYear();
let viewMonth = now.getMonth();
let selDate = null;
let selSlot = null;

/* ── Selects init ── */
function initSelects() {
  const ms = document.getElementById("monthSel");
  const ys = document.getElementById("yearSel");

  MONTHS.forEach((m, i) => {
    const o = document.createElement("option");
    o.value = i;
    o.textContent = m;
    if (i === viewMonth) o.selected = true;
    ms.appendChild(o);
  });

  for (let y = now.getFullYear() - 3; y <= now.getFullYear() + 5; y++) {
    const o = document.createElement("option");
    o.value = y;
    o.textContent = y;
    if (y === viewYear) o.selected = true;
    ys.appendChild(o);
  }
}

function updateFromSelects() {
  viewMonth = parseInt(document.getElementById("monthSel").value);
  viewYear = parseInt(document.getElementById("yearSel").value);
  renderCalendar();
}

function changeMonth(dir) {
  viewMonth += dir;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear++;
  }
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear--;
  }
  document.getElementById("monthSel").value = viewMonth;
  document.getElementById("yearSel").value = viewYear;
  renderCalendar();
}

/* ── Calendar render ── */
function renderCalendar() {
  const grid = document.getElementById("calGrid");
  grid.innerHTML = "";

  DAYS.forEach((d) => {
    const el = document.createElement("div");
    el.className = "day-header";
    el.textContent = d;
    grid.appendChild(el);
  });

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevDays = new Date(viewYear, viewMonth, 0).getDate();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  for (let i = 0; i < firstDay; i++) {
    const el = document.createElement("div");
    el.className = "day other-month";
    el.textContent = prevDays - firstDay + 1 + i;
    grid.appendChild(el);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const el = document.createElement("div");
    const date = new Date(viewYear, viewMonth, d);
    let cls = "day";

    if (date < todayMid) cls += " past";
    if (
      d === now.getDate() &&
      viewMonth === now.getMonth() &&
      viewYear === now.getFullYear()
    )
      cls += " today";
    if (
      selDate &&
      d === selDate.getDate() &&
      viewMonth === selDate.getMonth() &&
      viewYear === selDate.getFullYear()
    )
      cls += " selected";

    el.className = cls;
    el.textContent = d;
    if (!cls.includes("past")) el.onclick = () => pickDay(d);
    grid.appendChild(el);
  }

  const total = firstDay + daysInMonth;
  const remaining = (7 - (total % 7)) % 7;
  for (let i = 1; i <= remaining; i++) {
    const el = document.createElement("div");
    el.className = "day other-month";
    el.textContent = i;
    grid.appendChild(el);
  }
}

/* ── Date selection ── */
function pickDay(d) {
  selDate = new Date(viewYear, viewMonth, d);
  selSlot = null;
  renderCalendar();
  updateDateLabel();
  renderTimeSlots();
}

function updateDateLabel() {
  const lbl = document.getElementById("dateLabel");
  if (!selDate) {
    lbl.textContent = "Select a date";
    return;
  }
  lbl.textContent = selDate.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* ── Time slots ── */
function renderTimeSlots() {
  const grid = document.getElementById("timeGrid");
  grid.innerHTML = "";

  SLOTS.forEach((slot, i) => {
    const btn = document.createElement("button");
    let cls = "time-btn";
    if (UNAVAILABLE.includes(i)) cls += " unavailable";
    if (slot === selSlot) cls += " selected";

    btn.className = cls;
    btn.textContent = slot;
    if (!UNAVAILABLE.includes(i)) {
      btn.onclick = () => {
        selSlot = slot;
        renderTimeSlots();
      };
    }
    grid.appendChild(btn);
  });
}

/* ── Sidebar active state ── */
function setActive(el) {
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  el.classList.add("active");
}

/* ── Form helpers ── */
function clearErr(id) {
  document.getElementById(id).textContent = "";
}

/* ── Format date to YYYY-MM-DD ── */
function formatDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/* ── SUBMIT FORM → POST to Flask backend ── */
async function submitForm() {
  let valid = true;

  const full_name = document.getElementById("fullName").value.trim();
  const date_of_birth = document.getElementById("dob").value;
  const contact_number = document
    .getElementById("contact")
    .value.replace(/\s/g, "");
  const doctor = document.getElementById("doctor").value;
  const appt_type = document.getElementById("apptType").value;
  const reason = document.getElementById("reason").value.trim();

  if (!full_name) {
    document.getElementById("errName").textContent = "Full name is required.";
    valid = false;
  }
  if (!date_of_birth) {
    document.getElementById("errDob").textContent =
      "Date of birth is required.";
    valid = false;
  }
  if (!contact_number || !/^0\d{9}$/.test(contact_number)) {
    document.getElementById("errContact").textContent =
      "Enter a valid PH number (09XXXXXXXXX).";
    valid = false;
  }
  if (!doctor) {
    document.getElementById("errDoctor").textContent =
      "Please select a doctor.";
    valid = false;
  }
  if (!appt_type) {
    document.getElementById("errType").textContent =
      "Please select an appointment type.";
    valid = false;
  }
  if (!selDate) {
    alert("Please select a date from the calendar.");
    return;
  }
  if (!selSlot) {
    alert("Please select a time slot.");
    return;
  }
  if (!valid) return;

  const payload = {
    full_name,
    date_of_birth,
    contact_number,
    doctor,
    appt_type,
    reason,
    appt_date: formatDate(selDate),
    appt_time: selSlot,
  };

  try {
    const res = await fetch(`${API}/appointments/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // sends session cookie
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Something went wrong. Please try again.");
      return;
    }

    const dateStr = selDate.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
    showToast("Appointment booked: " + dateStr + " at " + selSlot);

    // Reset form
    ["fullName", "dob", "contact", "reason"].forEach(
      (id) => (document.getElementById(id).value = ""),
    );
    ["doctor", "apptType"].forEach(
      (id) => (document.getElementById(id).value = ""),
    );
    selDate = null;
    selSlot = null;
    renderCalendar();
    updateDateLabel();
    renderTimeSlots();
  } catch (err) {
    console.error(err);
    alert("Could not connect to the server. Make sure Flask is running.");
  }
}

/* ── Toast notification ── */
function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<div class="toast-tick">&#10003;</div><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4000);
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("active");
}

/* ── Init ── */
initSelects();
renderCalendar();
renderTimeSlots();
