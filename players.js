
let defaultUsers = [
    {
        name: "Admin",
        email: "admin@gmail.com",
        password: "123456",
        role: "admin"
    },
    {
        name: "User",
        email: "user@gmail.com",
        password: "123456",
        role: "user"
    }
];

// Load Users
let savedUsers = localStorage.getItem("users");

let users = savedUsers
    ? JSON.parse(savedUsers)
    : defaultUsers;

if (!savedUsers) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Load Players
let players = JSON.parse(localStorage.getItem("players")) || [];
