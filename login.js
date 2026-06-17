const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser =
        JSON.parse(localStorage.getItem("user"));

    if (
        storedUser &&
        email === storedUser.email &&
        password === storedUser.password
    ) {

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password!");

    }
});