document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const layout = document.getElementById("layout");
  const collapseBtn = document.getElementById("collapseBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const overlay = document.getElementById("sidebarOverlay");
  const avatarWrap = document.getElementById("avatarWrap");
  const accountDropdown = document.getElementById("accountDropdown");
  const list = document.getElementById("appointment-history-list");

  if (!list) return;

  const appointments = [
    {
      date: "April 3, 2026",
      doctor: "Dr. Santos",
      type: "General Checkup",
      queue: "004",
      status: "Upcoming",
      statusClass: "patient-history-badge-upcoming",
      actionLabel: "Cancel",
      actionClass: "patient-history-action-primary",
      action: "cancel",
    },
    {
      date: "March 29, 2026",
      doctor: "Dr. Santiago",
      type: "Follow up",
      queue: "067",
      status: "Completed",
      statusClass: "patient-history-badge-completed",
      actionLabel: "Details",
      actionClass: "patient-history-action-secondary",
      action: "details",
    },
    {
      date: "February 17, 2026",
      doctor: "Dr. Santos",
      type: "Lab Results",
      queue: "033",
      status: "Cancelled",
      statusClass: "patient-history-badge-cancelled",
      actionLabel: "—",
      actionClass: "patient-history-action-muted",
      action: "none",
    },
  ];

  if (collapseBtn && sidebar && layout) {
    collapseBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      layout.classList.toggle("collapsed");
    });
  }

  if (mobileMenuBtn && sidebar && overlay) {
    mobileMenuBtn.addEventListener("click", () => {
      sidebar.classList.add("mobile-open");
      overlay.classList.add("active");
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("mobile-open");
      overlay.classList.remove("active");
    });
  }

  if (avatarWrap && accountDropdown) {
    avatarWrap.addEventListener("click", event => {
      event.stopPropagation();
      accountDropdown.classList.toggle("open");
      avatarWrap.classList.toggle("open");
    });
  }

  document.addEventListener("click", event => {
    if (accountDropdown && avatarWrap && !accountDropdown.contains(event.target) && !avatarWrap.contains(event.target)) {
      accountDropdown.classList.remove("open");
      avatarWrap.classList.remove("open");
    }
  });

  const renderRow = appointment => {
    const actionMarkup =
      appointment.action === "none"
        ? `<span class="history-action history-action--muted" aria-hidden="true">${appointment.actionLabel}</span>`
        : `<button type="button" class="history-action ${appointment.actionClass}" data-history-action="${appointment.action}" data-history-date="${appointment.date}" data-history-doctor="${appointment.doctor}" data-history-type="${appointment.type}" data-history-queue="${appointment.queue}">${appointment.actionLabel}</button>`;

    return `
      <article class="history-card">
        <div class="history-card__inner">
          <div class="history-field">
            <div class="history-label">Date</div>
            <div class="history-value">${appointment.date}</div>
          </div>
          <div class="history-field">
            <div class="history-label">Doctor</div>
            <div class="history-value">${appointment.doctor}</div>
          </div>
          <div class="history-field">
            <div class="history-label">Type</div>
            <div class="history-value">${appointment.type}</div>
          </div>
          <div class="history-field">
            <div class="history-label">Queue #</div>
            <div class="history-value">${appointment.queue}</div>
          </div>
          <div class="history-actions">
            <span class="history-badge ${appointment.statusClass}">${appointment.status}</span>
            ${actionMarkup}
          </div>
        </div>
      </article>
    `;
  };

  list.innerHTML = appointments.map(renderRow).join("");

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-history-action]");

    if (!button || !list.contains(button)) return;

    const action = button.dataset.historyAction;
    const summary = `${button.dataset.historyType} with ${button.dataset.historyDoctor} on ${button.dataset.historyDate} (Queue #${button.dataset.historyQueue})`;

    if (action === "details") {
      window.alert(`Appointment details:\n${summary}`);
      return;
    }

    if (action === "cancel") {
      const confirmed = window.confirm(`Cancel this appointment?\n${summary}`);

      if (!confirmed) return;

      const card = button.closest(".patient-history-card");
      const status = card?.querySelector(".history-badge");

      if (status) {
        status.textContent = "Cancelled";
        status.classList.remove("history-badge-upcoming");
        status.classList.add("history-badge-cancelled");
      }

      button.textContent = "—";
      button.className = "history-action history-action--muted";
      button.removeAttribute("data-history-action");
      button.disabled = true;
    }
  });
});