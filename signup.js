document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("mainForm");
  const stat = document.getElementById("status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get values from form fields
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Create an object to store
    const formData = {
      name: name,
      email: email
    };

    // Save to localStorage as a string
    localStorage.setItem("signupData", JSON.stringify(formData));

    stat.textContent = "Signing Up... Data saved to localStorage.";
  });
});
