// Feature 1: Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// Feature 2: Contact form validation
const form = document.getElementById("contact-form");

if (form) {
  const success = document.getElementById("form-success");

  function showError(input, message) {
    input.parentElement.querySelector(".error").textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");

    showError(name, "");
    showError(email, "");
    showError(topic, "");
    showError(message, "");
    success.hidden = true;

    if (name.value.trim().length < 2) {
      showError(name, "Please enter your full name.");
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      showError(email, "Please enter a valid email address.");
      valid = false;
    }

    if (topic.value === "") {
      showError(topic, "Please choose a topic.");
      valid = false;
    }

    if (message.value.trim().length < 10) {
      showError(message, "Message must be at least 10 characters.");
      valid = false;
    }

    if (valid) {
      success.hidden = false;
      form.reset();
    }
  });
}