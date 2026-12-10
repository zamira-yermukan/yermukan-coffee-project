import type { Product } from "./types";

export function renderMenu(items: readonly Product[]): void {
    const menuContainer = document.querySelector<HTMLDivElement>(
        "#menu-container"
    );

    if (!menuContainer) {
        throw new Error("Required page element not found: #menu-container");
    }

    menuContainer.replaceChildren();

    items.forEach((item) => {
        const card = document.createElement("article");
        card.classList.add("menu-card");

        const image = document.createElement("img");
        image.className = "menu-card__image";
        image.src = item.image;
        image.alt = item.name;

        const title = document.createElement("h3");
        title.className = "menu-card__title";
        title.textContent = item.name;

        const description = document.createElement("p");
        description.className = "menu-card__description";
        description.textContent = item.description;

        const price = document.createElement("p");
        price.className = "menu-card__price";
        price.textContent = `${item.price.toLocaleString("en-US")} KZT`;

        const orderLink = document.createElement("a");
        orderLink.href = "#contact";
        orderLink.className = "button";
        orderLink.textContent = "Order Now";

        card.append(image, title, description, price, orderLink);
        menuContainer.appendChild(card);
    });
}
