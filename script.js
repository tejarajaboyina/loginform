function validateLogin() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");

  // Email format check
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    error.innerText = "Email is required";
  }
  else if (!email.match(emailPattern)) {
    error.innerText = "Enter valid email (example@gmail.com)";
  }
  else if (password === "") {
    error.innerText = "Password is required";
  }
  else if (password.length < 6) {
    error.innerText = "Password must be at least 6 characters";
  }
  else {
    error.innerText = "";
    alert("Login Successful");
  }
}