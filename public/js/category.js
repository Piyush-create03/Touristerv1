
const categories = document.querySelectorAll(".category-home");

categories.forEach((category) => {

    category.addEventListener("click", () => {

        categories.forEach((item) => {
            item.classList.remove("active");
        });

        category.classList.add("active");

    });

});
