
const form = document.querySelector("form");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const strengthText = document.getElementById("strength-text");
const matchMsg = document.getElementById("match-msg");
const togglePass = document.getElementById("togglePass");

let passwordStrength = "weak";

/* 👁 Show / Hide Password */
togglePass.addEventListener("change", () => {
  const type = togglePass.checked ? "text" : "password";
  password.type = type;
  confirmPassword.type = type;
});

/* 🔐 Password Strength Checker */
password.addEventListener("input", () => {
  const value = password.value;
  let strength = 0;

  if (value.length >= 8) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[@$!%*?&]/.test(value)) strength++;

  if (strength <= 1) {
    strengthText.textContent = "Weak password";
    strengthText.className = "weak";
    passwordStrength = "weak";
  } 
  else if (strength <= 3) {
    strengthText.textContent = "Medium password";
    strengthText.className = "medium";
    passwordStrength = "medium";
  } 
  else {
    strengthText.textContent = "Strong password";
    strengthText.className = "strong";
    passwordStrength = "strong";
  }
});

/* ❌ Password Match Checker */
confirmPassword.addEventListener("input", () => {
  if (password.value !== confirmPassword.value) {
    matchMsg.textContent = "Passwords do not match";
    matchMsg.style.color = "red";
  } else {
    matchMsg.textContent = "Passwords match";
    matchMsg.style.color = "green";
  }
});

/* 💾 Save User + 🔒 Prevent Weak Password */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (passwordStrength === "weak") {
    alert("Password is too weak!");
    return;
  }

  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match!");
    return;
  }

  const user = {
    password: password.value
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Signup successful!");
  form.reset();
});
