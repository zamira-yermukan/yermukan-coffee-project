import { saveMenuItems, loadMenuItems } from "./storage.js";
import { menuItems } from "./data.js";
import { renderMenu } from "./render.js";
import "./storage.js";
import "./theme.js";
const storedItems = loadMenuItems(menuItems);

const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const addItemForm = document.querySelector("#add-item-form");

const nameInput = document.querySelector("#item-name");
const itemCategory = document.querySelector("#item-category");
const priceInput = document.querySelector("#item-price");
const descriptionInput = document.querySelector("#item-description");

function filterMenu() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredItems = storedItems.filter((item) => {
        const matchesName = item.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    renderMenu(filteredItems);
}

searchInput.addEventListener("input", filterMenu);
categoryFilter.addEventListener("change", filterMenu);

addItemForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const category = itemCategory.value;
    const price = Number(priceInput.value);
    const description = descriptionInput.value.trim();

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#category-error").textContent = "";
    document.querySelector("#price-error").textContent = "";
    document.querySelector("#description-error").textContent = "";
    document.querySelector("#form-success").textContent = "";

    let isValid = true;

    if (name.length < 2) {
        document.querySelector("#name-error").textContent =
            "Name must contain at least 2 characters.";
        isValid = false;
    }

    if (!category) {
        document.querySelector("#category-error").textContent =
            "Please choose a category.";
        isValid = false;
    }

    if (!priceInput.value || !Number.isFinite(price) || price <= 0) {
        document.querySelector("#price-error").textContent =
            "Enter a price greater than 0.";
        isValid = false;
    }

    if (description.length < 5) {
        document.querySelector("#description-error").textContent =
            "Description must contain at least 5 characters.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const newItem = {
        id: Date.now(),
        name,
        category,
        price,
        description,
        image: "https://placehold.co/500x350?text=New+Product"
    };

    storedItems.push(newItem);
    saveMenuItems(storedItems);

    addItemForm.reset();
    filterMenu();

    document.querySelector("#form-success").textContent =
        "Product added successfully!";
});

renderMenu(storedItems);