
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

let users = JSON.parse(localStorage.getItem("users")) || defaultUsers;

localStorage.setItem("users", JSON.stringify(users));
