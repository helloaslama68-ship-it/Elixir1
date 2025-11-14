document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Reset error messages
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    let valid = true;

    // Name validation
    if (nameInput.value.trim() === "") {
      nameError.textContent = "Please enter your name.";
      valid = false;
    }else if (nameInput.value.trim().length < 4) {
  nameError.textContent = "Name must be at least 4 characters long.";
  valid = false;
}

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      emailError.textContent = "Please enter your email.";
      valid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    // Subject validation
    if (subjectInput.value.trim() === "") {
      subjectError.textContent = "Please enter a subject.";
      valid = false;
    }

    // Message validation
    if (messageInput.value.trim() === "") {
      messageError.textContent = "Please enter your message.";
      valid = false;
    }

    // If valid
    if (valid) {
      alert("✅ Message sent successfully!");
      form.reset();
    }
  });
});
