// Loads saved fishing catches
let catches = JSON.parse(localStorage.getItem("catches")) || [];

// Adds new catch
function addCatch() {
    let location = document.getElementById("location").value;
    let fish = document.getElementById("fish").value;
    let number = Number(document.getElementById("number").value);

    if (location.trim() == "" || number <= 0 || !Number.isInteger(number)) {
        alert("Please enter a location and a valid number of fish.");
        return;
    }

    catches.push({
        location: location,
        fish: fish,
        number: number
    });

    showCatches();

    document.getElementById("location").value = "";
    document.getElementById("number").value = "";
}

// total fish
function getTotal() {
    let total = 0;

    for (let i = 0; i < catches.length; i++) {
        total = total + catches[i].number;
    }

    return total;
}

// Displays previous catches
function showCatches() {
    let list = document.getElementById("catches");
    list.innerHTML = "";

    for (let i = 0; i < catches.length; i++) {
        let entry = document.createElement("p");

        entry.textContent = catches[i].location + " - " +
            catches[i].fish + " - " + catches[i].number;

        let button = document.createElement("button");
        button.textContent = "Delete";

        button.onclick = function() {
            deleteCatch(i);
        };

        entry.appendChild(button);
        list.appendChild(entry);
    }

    document.getElementById("total").textContent = getTotal();

    // Saves catches to the browser
    localStorage.setItem("catches", JSON.stringify(catches));
}

// Deletes a catch
function deleteCatch(i) {
    catches.splice(i, 1);
    showCatches();
}

// when opened shows old logged catches
showCatches();