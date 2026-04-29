(function () {
  'use strict';

  const body = document.body;
  const flow = document.getElementById('forgotFlow');
  const stage = flow;
  const steps = Array.from(document.querySelectorAll('.step'));
  const backButton = document.querySelector('[data-back]');
  const loginButton = document.querySelector('[data-login]');
  const resendLink = document.getElementById('resendLink');
  const emailInput = document.getElementById('emailInput');
  const otpBoxes = Array.from(document.querySelectorAll('.otp-box'));
  const passwordInput = document.getElementById('passwordInput');
  const togglePassword = document.getElementById('togglePassword');

  let activeStep = 1;
  let countdown = 40;
  let timerId = null;

  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function setStageHeight(stepNumber) {
    const activePanel = steps.find((step) => Number(step.dataset.step) === stepNumber);
    if (!stage || !activePanel) {
      return;
    }

    stage.style.height = `${activePanel.scrollHeight}px`;
  }

  function showStep(stepNumber) {
    activeStep = stepNumber;

    steps.forEach((step) => {
      const isActive = Number(step.dataset.step) === stepNumber;
      step.classList.toggle('is-active', isActive);
      step.setAttribute('aria-hidden', String(!isActive));
    });

    setStageHeight(stepNumber);

    if (stepNumber === 2) {
      startCountdown();
      window.setTimeout(() => {
        setStageHeight(stepNumber);
        otpBoxes[0]?.focus();
      }, 0);
    }

    if (stepNumber === 3) {
      window.setTimeout(() => {
        setStageHeight(stepNumber);
        passwordInput?.focus();
      }, 0);
    }

    if (stepNumber === 4) {
      stopCountdown();
    }

    renderIcons();
  }

  function stopCountdown() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startCountdown() {
    stopCountdown();
    countdown = 40;
    updateResendControl();

    timerId = window.setInterval(() => {
      countdown -= 1;
      if (countdown <= 0) {
        countdown = 0;
        stopCountdown();
      }
      updateResendControl();
    }, 1000);
  }

  function updateResendControl() {
    if (!resendLink) {
      return;
    }

    if (countdown > 0) {
      resendLink.classList.remove('is-ready');
      resendLink.disabled = true;
      resendLink.innerHTML = `Resend after ${countdown} seconds`;
    } else {
      resendLink.disabled = false;
      resendLink.classList.add('is-ready');
      resendLink.innerHTML = '<i data-lucide="rotate-ccw"></i><span>Resend code</span>';
      renderIcons();
    }
  }

  function updatePasswordToggle() {
    if (!togglePassword) {
      return;
    }

    const isHidden = passwordInput.type === 'password';
    togglePassword.setAttribute('aria-label', isHidden ? 'Show password' : 'Hide password');
    togglePassword.innerHTML = isHidden
      ? '<i data-lucide="eye"></i>'
      : '<i data-lucide="eye-off"></i>';
    renderIcons();
  }

  function handleOtpInput(event, index) {
    const box = event.currentTarget;
    box.value = box.value.replace(/\D/g, '').slice(-1);
    if (box.value && index < otpBoxes.length - 1) {
      otpBoxes[index + 1].focus();
    }
  }

  function handleOtpKeyDown(event, index) {
    const box = event.currentTarget;
    if (event.key === 'Backspace' && !box.value && index > 0) {
      otpBoxes[index - 1].focus();
    }
  }

  flow?.addEventListener('submit', (event) => {
    event.preventDefault();

    if (activeStep === 1) {
      showStep(2);
      return;
    }

    if (activeStep === 2) {
      showStep(3);
      return;
    }

    if (activeStep === 3) {
      showStep(4);
      return;
    }
  });

  backButton?.addEventListener('click', () => {
    if (activeStep === 1) {
      window.location.href = 'login.html';
      return;
    }

    showStep(activeStep - 1);
  });

  loginButton?.addEventListener('click', () => {
    window.location.href = 'login.html';
  });

  resendLink?.addEventListener('click', (event) => {
    event.preventDefault();
    if (countdown === 0) {
      startCountdown();
    }
  });

  otpBoxes.forEach((box, index) => {
    box.addEventListener('input', (event) => handleOtpInput(event, index));
    box.addEventListener('keydown', (event) => handleOtpKeyDown(event, index));
  });

  togglePassword?.addEventListener('click', () => {
    passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
    updatePasswordToggle();
  });

  window.addEventListener('resize', () => setStageHeight(activeStep));

  document.addEventListener('DOMContentLoaded', () => {
    body.classList.add('js-ready');
    renderIcons();
    updatePasswordToggle();
    updateResendControl();
    showStep(1);
    window.setTimeout(() => setStageHeight(1), 0);
  });
})();
