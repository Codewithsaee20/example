// Login Page Script

// Toggle Password Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling;

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}

// Handle Login Form Submission
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email && password) {
        // Simulate login (Frontend only)
        alert(`Login Successful! Welcome back, ${email}`);
        // Redirect to a dashboard or home would happen here
        window.location.href = 'index.html';
    } else {
        alert('Please fill in all fields.');
    }
}
