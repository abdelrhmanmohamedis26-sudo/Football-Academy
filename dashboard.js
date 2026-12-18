
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Check Login
if (!currentUser) {
    window.location.href = "index.html";
} else {

    let adminSection = document.getElementById("adminSection");
    let playersTable = document.getElementById("playersTable");
    let welcome = document.getElementById("welcome");

    let playerName = document.getElementById("playerName");
    let playerAge = document.getElementById("playerAge");
    let playerPosition = document.getElementById("playerPosition");

    let addPlayer = document.getElementById("addPlayer");

    let players = JSON.parse(localStorage.getItem("players")) || [];

    welcome.textContent = "Welcome, " + currentUser.name;

    // Show Admin Section
    if (currentUser.role === "admin") {
        adminSection.classList.remove("hidden");
    }

    // Display Players
    function displayPlayers() {
        playersTable.innerHTML = "";

        if (players.length === 0) {
            let row = document.createElement("tr");
            let cell = document.createElement("td");

            cell.colSpan = 4;
            cell.textContent = "No Players Found";

            row.appendChild(cell);
            playersTable.appendChild(row);
            return;
        }

        players.forEach(function(player, index) {

            let row = document.createElement("tr");

            let nameCell = document.createElement("td");
            let ageCell = document.createElement("td");
            let positionCell = document.createElement("td");
            let actionsCell = document.createElement("td");

            nameCell.textContent = player.name;
            ageCell.textContent = player.age;
            positionCell.textContent = player.position;

            if (currentUser.role === "admin") {

                let editButton = document.createElement("button");
                editButton.textContent = "Edit";

                editButton.onclick = function() {
                    editPlayer(index);
                };

                let deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";

                deleteButton.onclick = function() {
                    deletePlayer(index);
                };

                actionsCell.appendChild(editButton);
                actionsCell.appendChild(deleteButton);

            } else {
                actionsCell.textContent = "View Only";
            }

            row.appendChild(nameCell);
            row.appendChild(ageCell);
            row.appendChild(positionCell);
            row.appendChild(actionsCell);

            playersTable.appendChild(row);
        });
    }

    // Add Player
    addPlayer.onclick = function() {

        if (currentUser.role !== "admin") return;

        let name = playerName.value.trim();
        let age = Number(playerAge.value);
        let position = playerPosition.value.trim();

        if (!name || age <= 0 || !position) {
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

        if (newName === null) return;

        let newAge = prompt("Enter New Age:", players[index].age);

        if (newAge === null) return;

        let newPosition = prompt("Enter New Position:", players[index].position);

        if (newPosition === null) return;

        if (!newName.trim() || Number(newAge) <= 0 || !newPosition.trim()) {
            alert("Invalid Player Data");
            return;
        }

        players[index].name = newName.trim();
        players[index].age = Number(newAge);
        players[index].position = newPosition.trim();

        localStorage.setItem("players", JSON.stringify(players));

        displayPlayers();

        alert("Player Updated Successfully");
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

    displayPlayers();
}
