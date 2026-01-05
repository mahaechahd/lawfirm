// active page
document.addEventListener("DOMContentLoaded", function () {
    const currentPage = window.location.pathname.split("/").pop(); // Get current page name
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        if (link.getAttribute("href").includes(currentPage)) {
            link.classList.add("active");
        }
    });
});


// contact.js
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form from submitting

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (name && email && subject && message) {
        // Display a thank you message (Simulating form submission)
        document.getElementById('response-message').innerHTML = `<div class="alert alert-success" role="alert">
            Thank you for contacting us, ${name}! We will get back to you soon.
        </div>`;

        // Reset form
        document.getElementById('contact-form').reset();
    } else {
        // Display an error message if any field is empty
        document.getElementById('response-message').innerHTML = `<div class="alert alert-danger" role="alert">
            Please fill out all fields.
        </div>`;
    }
});
