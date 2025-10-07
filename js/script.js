const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');

const userError = document.getElementById('userError');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');

function validateUsername() {
  if (username.value.trim() === '') {
    userError.textContent = 'Username is required';
    return false;
  } else {
    userError.textContent = '';
    return true;
  }
}

function validateEmail() {
  // FIXED regex for email
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.value.trim())) {
    emailError.textContent = 'Enter a valid email';
    return false;
  } else {
    emailError.textContent = '';
    return true;
  }
}

function validatePassword() {
  if (password.value.length < 6) {
    passError.textContent = 'Password must be at least 6 characters';
    return false;
  } else {
    passError.textContent = '';
    return true;
  }
}

function validateForm() {
  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  const formValid = isUsernameValid && isEmailValid && isPasswordValid;
  submitBtn.disabled = !formValid;
  return formValid;
}

// Validate fields on input
username.addEventListener('input', validateForm);
email.addEventListener('input', validateForm);
password.addEventListener('input', validateForm);

// Form submission
document.getElementById('myForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (validateForm()) { // Ensure all fields are valid before submission
    alert('Form submitted successfully!');
    this.reset();
    submitBtn.disabled = true; // Disable button again
  }
});


