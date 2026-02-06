const emailInput = document.querySelector('.js-email-input');
const ctaForm = document.querySelector('.js-cta-form');

// VALIDATION
function checkEmail() {
  const email = emailInput.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(email) || email === null || email === '') {
    showError(emailInput, 'Please Enter a valid email address');
  } else {
    removeError(emailInput);
  }
}

// UTILITY FUNCTIONS
function showError(inputElement, message) {
  const formGroupDiv = inputElement.parentElement;
  const errorTag = formGroupDiv.querySelector('.js-error-message');
  formGroupDiv.classList.add('error');
  errorTag.innerText = message;
}

function removeError(inputElement) {
  const formGroupDiv = inputElement.parentElement;
  formGroupDiv.classList.remove('error');
}


ctaForm.addEventListener('submit', (e) => {
  e.preventDefault();
  checkEmail();

  if (document.querySelector('.error.form-group')) {
    return;
  } else {
    ctaForm.submit();
  }
});