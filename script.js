// Dummy existing users for client-side fallback when PHP server isn't running
const existingUsers = ['admin', 'sandeep', 'testuser'];
const existingEmails = ['admin@example.com', 'test@example.com'];

// Switch between Login and Register forms
function switchTab(mode) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginBtn = document.getElementById('loginTabBtn');
  const registerBtn = document.getElementById('registerTabBtn');
  const alertBox = document.getElementById('formAlert');

  alertBox.classList.add('d-none');

  if (mode === 'login') {
    loginForm.classList.remove('d-none');
    registerForm.classList.add('d-none');
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
  } else {
    loginForm.classList.add('d-none');
    registerForm.classList.remove('d-none');
    loginBtn.classList.remove('active');
    registerBtn.classList.add('active');
  }
}

// Show/Hide Password Toggle
document.querySelectorAll('.toggle-pass').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    const icon = btn.querySelector('i');

    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.replace('bi-eye', 'bi-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.replace('bi-eye-slash', 'bi-eye');
    }
  });
});

// Helper: Validate email format
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Helper: Show top form alert
function showAlert(message, type = 'success') {
  const alertBox = document.getElementById('formAlert');
  alertBox.className = `alert alert-${type} py-2 px-3 small`;
  alertBox.textContent = message;
  alertBox.classList.remove('d-none');
}

// AJAX Check for Username / Email (tries check_user.php, falls back to dummy check)
async function checkAvailability(field, value, statusEl) {
  if (!value.trim()) {
    statusEl.textContent = '';
    return true;
  }

  try {
    const response = await fetch(`check_user.php?${field}=${encodeURIComponent(value.trim())}`);
    if (!response.ok) throw new Error('No PHP backend');
    const data = await response.json();

    if (data.exists) {
      statusEl.textContent = `This ${field} is already taken.`;
      statusEl.className = 'small mt-1 text-danger';
      return false;
    } else {
      statusEl.textContent = `${field.charAt(0).toUpperCase() + field.slice(1)} is available!`;
      statusEl.className = 'small mt-1 text-success';
      return true;
    }
  } catch (err) {
    // Fallback for static hosting (e.g., GitHub Pages)
    const lower = value.trim().toLowerCase();
    const exists =
      field === 'username' ? existingUsers.includes(lower) : existingEmails.includes(lower);

    if (exists) {
      statusEl.textContent = `This ${field} is already taken.`;
      statusEl.className = 'small mt-1 text-danger';
      return false;
    } else {
      statusEl.textContent = `${field.charAt(0).toUpperCase() + field.slice(1)} is available!`;
      statusEl.className = 'small mt-1 text-success';
      return true;
    }
  }
}

document.getElementById('regUsername').addEventListener('blur', function () {
  if (this.value.trim().length >= 3) {
    checkAvailability('username', this.value, document.getElementById('usernameStatus'));
  }
});

document.getElementById('regEmail').addEventListener('blur', function () {
  if (isValidEmail(this.value.trim())) {
    checkAvailability('email', this.value, document.getElementById('emailStatus'));
  }
});

// Login Form Validation
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  document.getElementById('loginEmailError').textContent = '';
  document.getElementById('loginPasswordError').textContent = '';

  if (!isValidEmail(email)) {
    document.getElementById('loginEmailError').textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (password.length < 6) {
    document.getElementById('loginPasswordError').textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (valid) {
    showAlert('Login successful! (Frontend demo)', 'success');
    e.target.reset();
  }
});

// Register Form Validation
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;
  const agreed = document.getElementById('agreeTerms').checked;

  document.getElementById('regNameError').textContent = '';
  document.getElementById('regUsernameError').textContent = '';
  document.getElementById('regEmailError').textContent = '';
  document.getElementById('regPasswordError').textContent = '';
  document.getElementById('regConfirmPasswordError').textContent = '';
  document.getElementById('agreeTermsError').textContent = '';

  if (name.length < 2) {
    document.getElementById('regNameError').textContent = 'Please enter your full name.';
    valid = false;
  }

  if (username.length < 3) {
    document.getElementById('regUsernameError').textContent = 'Username must be at least 3 characters.';
    valid = false;
  }

  if (!isValidEmail(email)) {
    document.getElementById('regEmailError').textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (password.length < 6) {
    document.getElementById('regPasswordError').textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (password !== confirmPassword) {
    document.getElementById('regConfirmPasswordError').textContent = 'Passwords do not match.';
    valid = false;
  }

  if (!agreed) {
    document.getElementById('agreeTermsError').textContent = 'You must agree to the terms.';
    valid = false;
  }

  if (valid) {
    showAlert(`Account created for ${name}! (Frontend demo)`, 'success');
    e.target.reset();
    document.getElementById('usernameStatus').textContent = '';
    document.getElementById('emailStatus').textContent = '';
  }
});

// Forgot Password Modal Demo
function sendResetDemo() {
  const email = document.getElementById('resetEmail').value.trim();
  const msg = document.getElementById('resetMsg');
  if (!isValidEmail(email)) {
    msg.textContent = 'Please enter a valid email address.';
    msg.className = 'small text-danger';
    return;
  }
  msg.textContent = `Password reset link sent to ${email} (demo).`;
  msg.className = 'small text-success';
}
