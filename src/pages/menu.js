function loadMenu() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Our Menu";

    const description = document.createElement("p");
    description.textContent =
        "Discover our selection of freshly prepared dishes.";

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    const dishes = [
        {
            name: "Grilled Chicken",
            description: "Tender chicken served with roasted vegetables.",
            price: "KSh 1,200",
        },
        {
            name: "Creamy Pasta",
            description: "Fresh pasta tossed in a rich creamy sauce.",
            price: "KSh 950",
        },
        {
            name: "Garden Salad",
            description: "Fresh greens, tomatoes, avocado and olive oil.",
            price: "KSh 750",
        },
    ];

    dishes.forEach((dish) => {
        const dishCard = document.createElement("div");
        dishCard.classList.add("dish-card");

        const dishName = document.createElement("h2");
        dishName.textContent = dish.name;

        const dishDescription = document.createElement("p");
        dishDescription.textContent = dish.description;

        const dishPrice = document.createElement("span");
        dishPrice.textContent = dish.price;

        dishCard.appendChild(dishName);
        dishCard.appendChild(dishDescription);
        dishCard.appendChild(dishPrice);

        menuContainer.appendChild(dishCard);
    });

    content.appendChild(heading);
    content.appendChild(description);
    content.appendChild(menuContainer);
}

export default loadMenu;