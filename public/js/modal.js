document.addEventListener("DOMContentLoaded", () => {

    const modalElement = document.querySelector("#priceModal");

    const alreadyShown = localStorage.getItem("pricePopupShown");

    if (!alreadyShown) {

        const priceModal = new bootstrap.Modal(modalElement);

        priceModal.show();
        localStorage.setItem("pricePopupShown", "true");

    }

});


