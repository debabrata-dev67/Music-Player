const registerBtn = document.getElementById("registerBtn");

registerBtn.addEventListener("click", () => {

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Empty field validation
    if (!username || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    // Password length validation
    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    const user = {
        username,
        email,
        password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "login.html";

});