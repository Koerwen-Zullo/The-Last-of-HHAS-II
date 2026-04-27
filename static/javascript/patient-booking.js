/* ============================================================
   FlexiCare – Patient Booking JS
   ============================================================ */

(function () {
  'use strict';

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'];
  const TIME_SLOTS = [
    '08:00 AM', '09:00 AM',
    '10:00 AM', '11:00 AM',
    '12:30 PM', '01:30 PM',
    '02:30 PM', '03:00 PM',
    '04:00 AM', '05:00 AM'
  ];
  const BOOKED_SLOTS = [1, 4];

  const now = new Date();
  const todayString = formatDate(now);
  const todayLabel = formatReadableDate(now);

  let currentYear = now.getFullYear();
  let currentMonth = now.getMonth();
  let selectedDate = todayString;
  let selectedTime = null;

  const sidebar = document.getElementById('sidebar');
  const layout = document.getElementById('layout');
  const collapseBtn = document.getElementById('collapseBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const overlay = document.getElementById('sidebarOverlay');
  const avatarWrap = document.getElementById('avatarWrap');
  const accountDropdown = document.getElementById('accountDropdown');
  const calDays = document.getElementById('calDays');
  const monthSelect = document.getElementById('monthSelect');
  const yearSelect = document.getElementById('yearSelect');
  const prevMonthBtn = document.getElementById('prevMonth');
  const nextMonthBtn = document.getElementById('nextMonth');
  const timeGrid = document.getElementById('timeGrid');
  const selectedDateLabel = document.getElementById('selectedDateLabel');
  const bookingForm = document.getElementById('bookingForm');
  const resetBtn = document.getElementById('resetBtn');
  const modal = document.getElementById('confirmationModal');
  const modalOkBtn = document.getElementById('modalOkBtn');
  const toast = document.getElementById('toast');
  const formStatus = document.getElementById('formStatus');

  const fields = {
    fullName: document.getElementById('fullName'),
    dob: document.getElementById('dob'),
    contactNumber: document.getElementById('contactNumber'),
    doctorSelect: document.getElementById('doctorSelect'),
    appointmentType: document.getElementById('appointmentType'),
    reason: document.getElementById('reason')
  };

  const errorNodes = {
    fullName: document.getElementById('fullNameError'),
    dob: document.getElementById('dobError'),
    contactNumber: document.getElementById('contactNumberError'),
    doctorSelect: document.getElementById('doctorSelectError'),
    appointmentType: document.getElementById('appointmentTypeError'),
    selectedDate: document.getElementById('selectedDateError'),
    selectedTime: document.getElementById('selectedTimeError')
  };

  if (fields.dob) fields.dob.max = todayString;
  if (fields.fullName && !fields.fullName.value.trim()) fields.fullName.value = 'Juan Dela Cruz';

  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      layout.classList.toggle('collapsed');
      localStorage.setItem('sidebar-collapsed', sidebar.classList.contains('collapsed'));
    });
  }
  if (localStorage.getItem('sidebar-collapsed') === 'true') {
    sidebar.classList.add('collapsed');
    layout.classList.add('collapsed');
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.add('mobile-open');
      overlay.classList.add('active');
    });
  }
  if (overlay) overlay.addEventListener('click', closeMobileSidebar);

  if (avatarWrap) {
    avatarWrap.setAttribute('tabindex', '0');
    avatarWrap.addEventListener('click', toggleAccountDropdown);
    avatarWrap.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleAccountDropdown(event);
      }
    });
  }

  document.addEventListener('click', (event) => {
    if (accountDropdown && avatarWrap && !accountDropdown.contains(event.target) && !avatarWrap.contains(event.target)) {
      closeAccountDropdown();
    }
  });

  MONTHS.forEach((month, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = month;
    if (index === currentMonth) option.selected = true;
    monthSelect.appendChild(option);
  });

  for (let year = now.getFullYear(); year <= now.getFullYear() + 3; year++) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    if (year === currentYear) option.selected = true;
    yearSelect.appendChild(option);
  }

  monthSelect.addEventListener('change', () => {
    currentMonth = Number(monthSelect.value);
    clearDateSelection();
    renderCalendar();
    renderTimeSlots();
  });

  yearSelect.addEventListener('change', () => {
    currentYear = Number(yearSelect.value);
    clearDateSelection();
    renderCalendar();
    renderTimeSlots();
  });

  prevMonthBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    syncSelects();
    clearDateSelection();
    renderCalendar();
    renderTimeSlots();
  });

  nextMonthBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    syncSelects();
    clearDateSelection();
    renderCalendar();
    renderTimeSlots();
  });

  if (bookingForm) bookingForm.addEventListener('submit', handleSubmit);
  if (resetBtn) resetBtn.addEventListener('click', resetForm);
  if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileSidebar();
      closeAccountDropdown();
      closeModal();
    }
  });

  calDays.addEventListener('keydown', handleCalendarKeydown);
  timeGrid.addEventListener('keydown', handleTimeGridKeydown);

  renderCalendar();
  renderTimeSlots();
  updateSelectedDateLabel();

  function toggleAccountDropdown(event) {
    if (event) event.stopPropagation();
    const open = accountDropdown.classList.toggle('open');
    avatarWrap.classList.toggle('open', open);
  }

  function closeAccountDropdown() {
    if (accountDropdown) accountDropdown.classList.remove('open');
    if (avatarWrap) avatarWrap.classList.remove('open');
  }

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (overlay) overlay.classList.remove('active');
  }

  function syncSelects() {
    monthSelect.value = currentMonth;
    yearSelect.value = currentYear;
  }

  function clearDateSelection() {
    selectedDate = null;
    selectedTime = null;
    selectedDateLabel.textContent = '—';
    clearFieldError('selectedDate');
    clearFieldError('selectedTime');
    clearErrors();
  }

  function renderCalendar() {
    calDays.innerHTML = '';

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    for (let index = 0; index < firstDay; index++) {
      const empty = document.createElement('button');
      empty.className = 'cal-day empty';
      empty.type = 'button';
      empty.disabled = true;
      empty.setAttribute('aria-hidden', 'true');
      calDays.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cal-day';
      button.textContent = day;

      const date = new Date(currentYear, currentMonth, day);
      const dateString = formatDate(date);
      const isPast = date < todayMidnight;
      const isToday = dateString === todayString;
      const isSelected = dateString === selectedDate;

      button.dataset.date = dateString;
      button.setAttribute('aria-label', `${formatReadableDate(date)}${isPast ? ', unavailable' : ''}`);
      button.setAttribute('aria-pressed', String(isSelected));

      if (isPast) {
        button.classList.add('past');
        button.disabled = true;
      }
      if (isToday) button.classList.add('today');
      if (isSelected) button.classList.add('selected');

      button.addEventListener('click', () => selectDate(dateString, button));
      calDays.appendChild(button);
    }
  }

  function selectDate(dateString, button) {
    selectedDate = dateString;
    selectedTime = null;
    clearFieldError('selectedDate');

    calDays.querySelectorAll('.cal-day.selected').forEach((node) => {
      node.classList.remove('selected');
      node.setAttribute('aria-pressed', 'false');
    });

    button.classList.add('selected');
    button.setAttribute('aria-pressed', 'true');
    updateSelectedDateLabel();
    renderTimeSlots();
  }

  function renderTimeSlots() {
    timeGrid.innerHTML = '';

    TIME_SLOTS.forEach((time, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'time-slot';
      button.textContent = time;
      button.dataset.time = time;
      button.setAttribute('aria-label', `${time}${BOOKED_SLOTS.includes(index) ? ', unavailable' : ''}`);

      if (BOOKED_SLOTS.includes(index)) {
        button.classList.add('booked');
        button.disabled = true;
        button.title = 'Unavailable: already booked';
      }

      if (selectedDate && selectedTime === time) button.classList.add('selected');

      button.addEventListener('click', () => {
        if (button.disabled) return;
        timeGrid.querySelectorAll('.time-slot.selected').forEach((node) => node.classList.remove('selected'));
        button.classList.add('selected');
        selectedTime = time;
        clearFieldError('selectedTime');
      });

      timeGrid.appendChild(button);
    });
  }

  function updateSelectedDateLabel() {
    if (!selectedDate) {
      selectedDateLabel.textContent = '—';
      return;
    }

    const [year, month, day] = selectedDate.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    selectedDateLabel.textContent = formatReadableDate(date);
  }

  function handleCalendarKeydown(event) {
    const activeButton = document.activeElement;
    if (!activeButton || !activeButton.classList.contains('cal-day') || activeButton.disabled) return;

    const activeDays = Array.from(calDays.querySelectorAll('.cal-day:not(.empty):not([disabled])'));
    const currentIndex = activeDays.indexOf(activeButton);
    if (currentIndex === -1) return;

    let nextIndex = null;
    if (event.key === 'ArrowLeft') nextIndex = currentIndex - 1;
    if (event.key === 'ArrowRight') nextIndex = currentIndex + 1;
    if (event.key === 'ArrowUp') nextIndex = currentIndex - 7;
    if (event.key === 'ArrowDown') nextIndex = currentIndex + 7;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextButton = activeDays[nextIndex];
      if (nextButton) nextButton.focus();
    }
  }

  function handleTimeGridKeydown(event) {
    const activeButton = document.activeElement;
    if (!activeButton || !activeButton.classList.contains('time-slot') || activeButton.disabled) return;

    const activeSlots = Array.from(timeGrid.querySelectorAll('.time-slot:not([disabled])'));
    const currentIndex = activeSlots.indexOf(activeButton);
    if (currentIndex === -1) return;

    let nextIndex = null;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = currentIndex - 1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = currentIndex + 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextButton = activeSlots[nextIndex];
      if (nextButton) nextButton.focus();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearErrors();

    const validation = validateForm();
    if (!validation.valid) {
      if (validation.firstInvalid && typeof validation.firstInvalid.focus === 'function') {
        validation.firstInvalid.focus();
      }
      if (formStatus) formStatus.textContent = 'Please correct the highlighted fields before submitting.';
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Booking…';

    const summary = buildSummary();

    window.setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.textContent = 'SUBMIT';
      openModal(summary);
      showToast();
      if (formStatus) formStatus.textContent = 'Appointment booked successfully.';
    }, 900);
  }

  function validateForm() {
    let valid = true;
    let firstInvalid = null;

    if (!fields.fullName.value.trim()) {
      setFieldError('fullName', 'Full name is required.');
      firstInvalid = firstInvalid || fields.fullName;
      valid = false;
    }

    if (!fields.dob.value) {
      setFieldError('dob', 'Date of birth is required.');
      firstInvalid = firstInvalid || fields.dob;
      valid = false;
    }

    const digits = fields.contactNumber.value.replace(/\D/g, '');
    if (!fields.contactNumber.value.trim()) {
      setFieldError('contactNumber', 'Contact number is required.');
      firstInvalid = firstInvalid || fields.contactNumber;
      valid = false;
    } else if (digits.length < 10 || digits.length > 13) {
      setFieldError('contactNumber', 'Enter a valid contact number, e.g. 09 1234 5678.');
      firstInvalid = firstInvalid || fields.contactNumber;
      valid = false;
    }

    if (!fields.doctorSelect.value) {
      setFieldError('doctorSelect', 'Please select a doctor.');
      firstInvalid = firstInvalid || fields.doctorSelect;
      valid = false;
    }

    if (!fields.appointmentType.value) {
      setFieldError('appointmentType', 'Please choose an appointment type.');
      firstInvalid = firstInvalid || fields.appointmentType;
      valid = false;
    }

    if (!selectedDate) {
      setFieldError('selectedDate', 'Select an appointment date.');
      valid = false;
      if (!firstInvalid) {
        firstInvalid = calDays.querySelector('.cal-day:not(.empty):not([disabled])');
      }
    }

    if (!selectedTime) {
      setFieldError('selectedTime', 'Select an available time slot.');
      valid = false;
      if (!firstInvalid) {
        firstInvalid = timeGrid.querySelector('.time-slot:not([disabled])');
      }
    }

    return { valid, firstInvalid };
  }

  function setFieldError(fieldName, message) {
    const node = errorNodes[fieldName];
    const field = fields[fieldName];
    if (node) node.textContent = message;
    if (field) field.classList.add('invalid');
  }

  function clearFieldError(fieldName) {
    const node = errorNodes[fieldName];
    const field = fields[fieldName];
    if (node) node.textContent = '';
    if (field) field.classList.remove('invalid');
  }

  function clearErrors() {
    Object.keys(errorNodes).forEach(clearFieldError);
    if (formStatus) formStatus.textContent = '';
  }

  function resetForm() {
    bookingForm.reset();
    fields.fullName.value = 'Juan Dela Cruz';
    fields.dob.value = '';
    fields.contactNumber.value = '';
    fields.doctorSelect.value = '';
    fields.appointmentType.value = '';
    fields.reason.value = '';

    currentMonth = now.getMonth();
    currentYear = now.getFullYear();
    selectedDate = todayString;
    selectedTime = null;

    syncSelects();
    clearErrors();
    renderCalendar();
    renderTimeSlots();
    updateSelectedDateLabel();
    fields.fullName.focus();
  }

  function buildSummary() {
    return `${fields.fullName.value.trim()} • ${fields.doctorSelect.value} • ${fields.appointmentType.value} • ${selectedDateLabel.textContent} at ${selectedTime}`;
  }

  function openModal(summary) {
    if (!modal) return;
    const message = modal.querySelector('#confirmationMessage');
    if (message) message.textContent = `Your appointment is booked successfully. ${summary}`;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    if (modalOkBtn) modalOkBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function formatDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function formatReadableDate(date) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return `${dayNames[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);
})();
