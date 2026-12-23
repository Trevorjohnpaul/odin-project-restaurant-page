function loadContact() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Get in Touch";

    const description = document.createElement("p");
    description.textContent =
        "We would love to welcome you to The Olive Table.";

    const contactContainer = document.createElement("div");
    contactContainer.classList.add("contact-container");

    const address = document.createElement("p");
    address.textContent = "Address: Nairobi, Kenya";

    const phone = document.createElement("p");
    phone.textContent = "Phone: +254 700 000 000";

    const email = document.createElement("p");
    email.textContent = "Email: hello@theolivetable.com";

    const hours = document.createElement("p");
    hours.textContent = "Opening Hours: Monday – Sunday, 9 AM – 10 PM";

    contactContainer.appendChild(address);
    contactContainer.appendChild(phone);
    contactContainer.appendChild(email);
    contactContainer.appendChild(hours);

    content.appendChild(heading);
    content.appendChild(description);
    content.appendChild(contactContainer);
}

export default loadContact;