let guests = document.querySelector("#guests");
let guestDropdown = document.querySelector("#guestDropdown");

let guestCount = document.querySelector("#guestCount");

let increaseGuest = document.querySelector("#increaseGuest");
let decreaseGuest = document.querySelector("#decreaseGuest");

let count = 0;


// Open dropdown when clicking input
guests.addEventListener("click", () => {
    guestDropdown.style.display = "block";
});


// Increase guest count
increaseGuest.addEventListener("click", () => {

    count++;

    updateGuests();

});


// Decrease guest count
decreaseGuest.addEventListener("click", () => {

    if (count > 0) {
        count--;
    }

    updateGuests();

});


// Update guest count and input
function updateGuests() {

    guestCount.textContent = count;

    if (count === 0) {
        guests.value = "";
        guests.placeholder = "Add guests";
    } else {
        guests.value = `${count} ${count === 1 ? "guest" : "guests"}`;
    }

}


// Close dropdown when clicking outside
document.addEventListener("click", (event) => {

    if (!document.querySelector("#whoSection").contains(event.target)) {
        guestDropdown.style.display = "none";
    }

});