
let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");
let showRegister = document.getElementById("showRegister");

showRegister.addEventListener("click", function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
});

// Login
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let user = users.find(function(u) {
        return u.email === email && u.password === password;
    });

    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password");
    }
});

// Register
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("Please Fill All Fields");
        return;
    }

    let exists = users.find(function(u) {
        return u.email.toLowerCase() === email.toLowerCase();
    });

    if (exists) {
        alert("Email Already Exists");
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

    alert("Registration Successful");

    registerForm.reset();

    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
});
