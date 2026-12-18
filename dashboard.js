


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


if (currentUser && currentUser.role === "admin") {
    adminSection.classList.remove("hidden");
}



let players = JSON.parse(localStorage.getItem("players")) || [];



function displayPlayers() {
    playersTable.innerHTML = "";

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

// Update Player

function editPlayer(index) {

    let newName = prompt("Enter New Name:", players[index].name);

    let newAge = prompt("Enter New Age:", players[index].age);

    let newPosition = prompt("Enter New Position:", players[index].position);

    if (newName && newAge && newPosition) {

        players[index].name = newName;
        players[index].age = newAge;
        players[index].position = newPosition;
        localStorage.setItem("players", JSON.stringify(players));

        displayPlayers();

        alert("Player Updated Successfully");
    }
}





addPlayer.onclick = function() {

    let player = {
        name: playerName.value,
        age: playerAge.value,
        position: playerPosition.value
    };

    players.push(player);

    localStorage.setItem("players", JSON.stringify(players));

    displayPlayers();

    playerName.value = "";
    playerAge.value = "";
    playerPosition.value = "";
};



function deletePlayer(index) {
    players.splice(index, 1);
    localStorage.setItem("players", JSON.stringify(players));

    displayPlayers();
}



document.getElementById("logout").onclick = function() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
};
