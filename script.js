
let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");
let showRegister = document.getElementById("showRegister");
let registerText = document.getElementById("registerText");
let message = document.getElementById("message");

// Show Register Form
showRegister.addEventListener("click", function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
    registerText.classList.add("hidden");

    message.textContent = "";
});

// Login
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let user = users.find(function(u) {
        return u.email.toLowerCase() === email &&
               u.password === password;
    });

    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));

        window.location.href = "dashboard.html";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid Email or Password";
    }
});

// Register
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("regEmail").value.trim().toLowerCase();
    let password = document.getElementById("regPassword").value;

    if (name === "" || email === "" || password.length < 6) {
        message.style.color = "red";
        message.textContent = "Please enter valid information";
        return;
    }

    let exists = users.find(function(u) {
        return u.email.toLowerCase() === email;
    });

    if (exists) {
        message.style.color = "red";
        message.textContent = "Email Already Exists";
        return;
    }

    let newUser = {
        name: name,
        email: email,
        password: password,
        role: "user"
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "green";
    message.textContent = "Registration Successful! You Can Login Now.";

    registerForm.reset();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
    registerText.classList.remove("hidden");
});
