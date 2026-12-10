import type { CoffeeProduct } from "./types";

const FALLBACK_IMAGE =
    "https://placehold.co/500x350?text=Coffee+Product";

export function renderMenu(products: readonly CoffeeProduct[]): void {
    const menuContainer = document.querySelector<HTMLDivElement>(
        "#menu-container"
    );

    if (!menuContainer) {
        throw new Error("Required page element not found: #menu-container");
    }

    menuContainer.replaceChildren();

    products.forEach((product) => {
        const card = document.createElement("article");
        card.classList.add("menu-card");

        const image = document.createElement("img");
        image.className = "menu-card__image";
        image.src = product.imageUrl || FALLBACK_IMAGE;
        image.alt = product.name;
        image.loading = "lazy";
        image.addEventListener(
            "error",
            () => {
                image.src = FALLBACK_IMAGE;
            },
            { once: true }
        );

        const title = document.createElement("h3");
        title.className = "menu-card__title";
        title.textContent = product.name;

        const brand = document.createElement("p");
        brand.className = "menu-card__description";
        brand.textContent = product.brand;

        const link = document.createElement("a");
        link.href = product.productUrl;
        link.className = "button";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View product";

        card.append(image, title, brand, link);
        menuContainer.appendChild(card);
    });
}
