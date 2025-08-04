
function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value;

  if (!username || !password) {
    showMessage("Fill all fields!", "red");
    return;
  }

  if (localStorage.getItem(username)) {
    showMessage("User already exists!", "red");
  } else {
    localStorage.setItem(username, password);
    showMessage("Registered successfully!", "green");
  }
}

function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  const storedPassword = localStorage.getItem(username);

  if (!storedPassword) {
    showMessage("User not found!", "red");
  } else if (storedPassword === password) {
    showMessage("Login successful!", "green");
  } else {
    showMessage("Wrong password!", "red");
  }
}

function showMessage(msg, color) {
  const message = document.getElementById("message");
  message.textContent = msg;
  message.style.color = color;
}
