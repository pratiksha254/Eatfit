
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registerForm");
    const message = document.getElementById("formMessage");

    // Show / hide password
    document.querySelectorAll(".toggle-password").forEach(button => {
        button.addEventListener("click", () => {
            const input = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            const showPassword = input.type === "password";
            input.type = showPassword ? "text" : "password";

            icon.classList.toggle("fa-eye", !showPassword);
            icon.classList.toggle("fa-eye-slash", showPassword);
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        message.className = "form-message";

        if (!name || !email || !phone || !password || !confirmPassword) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showMessage("Please enter a valid 10-digit phone number.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage("Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match.", "error");
            return;
        }

        if (!terms) {
            showMessage("Please accept the Terms and Conditions.", "error");
            return;
        }

        showMessage(
            "Registration form validated successfully! Account creation is not connected to a backend yet.",
            "success"
        );

        form.reset();
    });

    function showMessage(text, type) {
        message.textContent = text;
        message.className = `form-message ${type}`;
    }

});