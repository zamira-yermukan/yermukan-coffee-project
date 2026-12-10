export function renderMenu(items) {
    const menuContainer = document.querySelector("#menu-container");

    menuContainer.innerHTML = "";

    items.forEach((item) => {
        const card = document.createElement("article");
        card.classList.add("menu-card");

        card.innerHTML = `
            <img
                class="menu-card__image"
                src="${item.image}"
                alt="${item.name}"
            >
            <h3 class="menu-card__title">${item.name}</h3>
            <p class="menu-card__description">
                ${item.description}
            </p>
            <p class="menu-card__price">
                ${item.price.toLocaleString("en-US")} KZT
            </p>
            <a href="#contact" class="button">Order Now</a>
        `;

        menuContainer.appendChild(card);
    });
}