// Simulated database (replace with an API call in real-world applications)
const database = {
    username: "partner",
    password: "123",
};

function validation() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const submitButton = document.getElementById("submit");


    submitButton.disabled = !(username && password);
}

document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault(); 

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("error-message");

    // Compare with the database credentials
    if (username === database.username && password === database.password) {
        errorMessage.style.display = "none"; 
        // Redirect to another page or perform desired actions
        window.location.href = "../main-partner/main.html"; 
    } else {
        // Show error message
        errorMessage.style.display = "block";
        errorMessage.textContent = "Invalid username or password. Please try again.";
    }
});
