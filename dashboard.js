
let adminSection = document.getElementById("adminSection");
let playersTable = document.getElementById("playersTable");

let playerName = document.getElementById("playerName");
let playerAge = document.getElementById("playerAge");
let playerPosition = document.getElementById("playerPosition");

let addPlayer = document.getElementById("addPlayer");

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Show Admin Section
if (currentUser && currentUser.role === "admin") {
    adminSection.classList.remove("hidden");
}

// Load Players
let players = JSON.parse(localStorage.getItem("players")) || [];

// Display Players
function displayPlayers() {
    playersTable.innerHTML = "";

    if (players.length === 0) {
        playersTable.innerHTML = `
            <tr>
                <td colspan="4">No Players Found</td>
            </tr>
        `;
        return;
    }

    players.forEach(function(player, index) {

        let actions = "";

        if (currentUser.role === "admin") {
            actions = `
                <button onclick="editPlayer(${index})">Edit</button>
                <button onclick="deletePlayer(${index})">Delete</button>
            `;
        } else {
            actions = "View Only";
        }

        let row = `
            <tr>
                <td>${player.name}</td>
                <td>${player.age}</td>
                <td>${player.position}</td>
                <td>${actions}</td>
            </tr>
        `;

        playersTable.innerHTML += row;
    });
}

// Add Player
addPlayer.onclick = function() {

    if (currentUser.role !== "admin") return;

    let name = playerName.value.trim();
    let age = playerAge.value;
    let position = playerPosition.value.trim();

    if (!name || !age || Number(age) <= 0 || !position) {
        alert("Please Enter Valid Player Data");
        return;
    }

    let player = {
        name: name,
        age: age,
        position: position
    };

    players.push(player);

    localStorage.setItem("players", JSON.stringify(players));

    displayPlayers();

    playerName.value = "";
    playerAge.value = "";
    playerPosition.value = "";

    alert("Player Added Successfully");
};

// Edit Player
function editPlayer(index) {

    if (currentUser.role !== "admin") return;

    let newName = prompt("Enter New Name:", players[index].name);
    let newAge = prompt("Enter New Age:", players[index].age);
    let newPosition = prompt("Enter New Position:", players[index].position);

    if (newName && newAge && Number(newAge) > 0 && newPosition) {

        players[index].name = newName;
        players[index].age = newAge;
        players[index].position = newPosition;

        localStorage.setItem("players", JSON.stringify(players));

        displayPlayers();

        alert("Player Updated Successfully");
    }
}

// Delete Player
function deletePlayer(index) {

    if (currentUser.role !== "admin") return;

    if (confirm("Are You Sure You Want To Delete This Player?")) {

        players.splice(index, 1);

        localStorage.setItem("players", JSON.stringify(players));

        displayPlayers();
    }
}

// Logout
document.getElementById("logout").onclick = function() {

    localStorage.removeItem("currentUser");

    window.location.href = "index.html";
};

// Initial Display
displayPlayers();
