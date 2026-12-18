let users = [
    {
        name: "Admin",
        email: "admin@test.com",
        password: "123456",
        role: "admin"
    },
    {
        name: "Test User",
        email: "user@test.com",
        password: "123456",
        role: "user"
    }
];


let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");
let showRegister = document.getElementById("showRegister");

showRegister.onclick = function(event) {
    event.preventDefault();

    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
};


loginForm.onsubmit = function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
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
};



registerForm.onsubmit = function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let exists = users.find(function(u) {
        return u.email === email;
    });

    if (exists) {
        alert("Email already exists");
    } else {
        users.push({
            name: name,
            email: email,
            password: password,
            role: "user"
        });

        alert("Registration Successful");

        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
    }
};
