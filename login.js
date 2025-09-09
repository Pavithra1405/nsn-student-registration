// Predefined correct username and staff ID
const correctUsername = "staff@nsncollege.com";
const correctStaffId = "123456";

document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission

    // Get input values
    const username = document.getElementById("username").value.trim();
    const staffId = document.getElementById("staffId").value.trim();
    const errorMessage = document.getElementById("errorMessage");

    // Check credentials
    if (username === correctUsername && staffId === correctStaffId) {
        alert("Login Successful!");
        errorMessage.textContent = ""; // Clear error message
        // Redirect to another page if needed
        window.location.href = "Restart.html";
    } else {
        errorMessage.textContent = "Incorrect Username or Staff ID.";
    }
});