import loadHome from "./pages/home";
import loadMenu from "./pages/menu";
import loadContact from "./pages/contact";
import "./style.css";

function createNavigation() {
    const content = document.querySelector("#content");

    const nav = document.createElement("nav");

    const homeButton = document.createElement("button");
    homeButton.textContent = "Home";

    const menuButton = document.createElement("button");
    menuButton.textContent = "Menu";

    const contactButton = document.createElement("button");
    contactButton.textContent = "Contact";

    nav.appendChild(homeButton);
    nav.appendChild(menuButton);
    nav.appendChild(contactButton);

    content.appendChild(nav);

    homeButton.addEventListener("click", () => {
        clearContent();
        createNavigation();
        loadHome();
    });

    menuButton.addEventListener("click", () => {
        clearContent();
        createNavigation();
        loadMenu();
    });

    contactButton.addEventListener("click", () => {
        clearContent();
        createNavigation();
        loadContact();
    });
}

function clearContent() {
    const content = document.querySelector("#content");
    content.innerHTML = "";
}

createNavigation();
loadHome();