let destination = document.querySelector("#destination"); //input field of where
let dropdown = document.querySelector("#locationDropdown"); //div

let locations = [];

// Fetch locations from database
async function fetchLocations() {
    try {
        let response = await fetch("/listings/locations");
        locations = await response.json();
    } catch (err) {
        console.log(err);
    }
}

// Fetch when input is focused
destination.addEventListener("focus", async () => {

    if (locations.length === 0) {
        await fetchLocations();
    }

    showLocations(destination.value);
});


// Filter locations while typing
destination.addEventListener("input", () => {
    showLocations(destination.value);
});


// Display matching locations
function showLocations(value) {

    dropdown.innerHTML = "";
    let filteredLocations = locations.filter((location) =>
        location.toLowerCase().includes(value.toLowerCase())
    );
    if (filteredLocations.length === 0) {
        dropdown.style.display = "none";
        return;
    }
    filteredLocations.forEach((location) => {
        let option = document.createElement("div");
        option.classList.add("location-option");
        option.textContent = location;
        // Select location
        option.addEventListener("click", () => {
            destination.value = location;
            dropdown.style.display = "none";
        });
        dropdown.appendChild(option);
    });
    dropdown.style.display = "block";
}


// Close dropdown when clicking outside
document.addEventListener("click", (event) => {

    if (!document.querySelector("#whereSection").contains(event.target)) {
        dropdown.style.display = "none";
    }

});