// Tabs for the sample defect report in the hero
const tabs = document.querySelectorAll('.tabs [role="tab"]');

function selectTab(tab) {
  tabs.forEach((t) => {
    const selected = t === tab;
    t.setAttribute('aria-selected', selected);
    t.tabIndex = selected ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
  });
  tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length]);
  });
});

// Salesforce Web-to-Lead Form Validation
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('webToLeadForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const firstName = document.getElementById('first_name');
  const lastName = document.getElementById('last_name');
  const email = document.getElementById('email');
  const enquiryReason = document.getElementById('00NdL00002iWSI9');

  const firstNameError = document.getElementById('firstNameError');
  const lastNameError = document.getElementById('lastNameError');
  const emailError = document.getElementById('emailError');
  const reasonError = document.getElementById('reasonError');

  function showError(input, errorEl, show) {
    if (show) {
      input.classList.add('input-error');
      errorEl.style.display = 'block';
    } else {
      input.classList.remove('input-error');
      errorEl.style.display = 'none';
    }
  }

  function isValidEmail(emailStr) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  }

  form.addEventListener('submit', (e) => {
    let isValid = true;

    if (firstName.value.trim() === '') {
      showError(firstName, firstNameError, true);
      isValid = false;
    } else {
      showError(firstName, firstNameError, false);
    }

    if (lastName.value.trim() === '') {
      showError(lastName, lastNameError, true);
      isValid = false;
    } else {
      showError(lastName, lastNameError, false);
    }

    if (!isValidEmail(email.value.trim())) {
      showError(email, emailError, true);
      isValid = false;
    } else {
      showError(email, emailError, false);
    }

    if (enquiryReason.value.trim() === '') {
      showError(enquiryReason, reasonError, true);
      isValid = false;
    } else {
      showError(enquiryReason, reasonError, false);
    }

    if (!isValid) {
      e.preventDefault();
    } else {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
    }
  });

  // Clear error styling as the user types
  [firstName, lastName, email, enquiryReason].forEach((input) => {
    input.addEventListener('input', () => {
      input.classList.remove('input-error');
      const errorDiv = input.nextElementSibling;
      if (errorDiv && errorDiv.classList.contains('error-msg')) {
        errorDiv.style.display = 'none';
      }
    });
  });

  // Reset the button if the visitor comes back via the browser Back button
  window.addEventListener('pageshow', () => {
    submitBtn.textContent = 'Send Message';
    submitBtn.disabled = false;
  });
});
