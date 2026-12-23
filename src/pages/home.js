import loadMenu from "./menu";
function loadHome() {
    const content = document.querySelector("#content");

    const hero = document.createElement("section");
    hero.classList.add("hero");

    const heading = document.createElement("h1");
    heading.textContent = "Welcome to The Olive Table";

    const paragraph = document.createElement("p");
    paragraph.textContent =
        "Experience fresh ingredients, authentic flavours, and unforgettable dining.";

    const button = document.createElement("button");
    button.textContent = "Explore Our Menu";
    button.classList.add("hero-button");

    button.addEventListener("click", () => {
        // We'll connect this button to the Menu page shortly.
        document.querySelector("#content").innerHTML = "";
        loadMenu();
    });

    hero.appendChild(heading);
    hero.appendChild(paragraph);
    hero.appendChild(button);

    content.appendChild(hero);
}

export default loadHome;