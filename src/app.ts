import { isProductCategory, menuItems } from "./data";
import { renderMenu } from "./render";
import { loadMenuItems, saveToStorage } from "./storage";
import "./theme";
import type { Product } from "./types";

function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error(`Required page element not found: ${selector}`);
    }

    return element;
}

const storedItems = loadMenuItems(menuItems);

const searchInput = getElement<HTMLInputElement>("#search-input");
const categoryFilter = getElement<HTMLSelectElement>("#category-filter");
const addItemForm = getElement<HTMLFormElement>("#add-item-form");

const nameInput = getElement<HTMLInputElement>("#item-name");
const itemCategory = getElement<HTMLSelectElement>("#item-category");
const priceInput = getElement<HTMLInputElement>("#item-price");
const descriptionInput = getElement<HTMLTextAreaElement>("#item-description");

const nameError = getElement<HTMLElement>("#name-error");
const categoryError = getElement<HTMLElement>("#category-error");
const priceError = getElement<HTMLElement>("#price-error");
const descriptionError = getElement<HTMLElement>("#description-error");
const formSuccess = getElement<HTMLElement>("#form-success");

function filterMenu(): void {
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredItems = storedItems.filter((item) => {
        const matchesName = item.name.toLowerCase().includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" || item.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    renderMenu(filteredItems);
}

function handleSubmit(event: SubmitEvent): void {
    event.preventDefault();

    const name = nameInput.value.trim();
    const category = itemCategory.value;
    const price = priceInput.valueAsNumber;
    const description = descriptionInput.value.trim();

    nameError.textContent = "";
    categoryError.textContent = "";
    priceError.textContent = "";
    descriptionError.textContent = "";
    formSuccess.textContent = "";

    let isValid = true;

    if (name.length < 2) {
        nameError.textContent = "Name must contain at least 2 characters.";
        isValid = false;
    }

    if (!isProductCategory(category)) {
        categoryError.textContent = "Please choose a category.";
        isValid = false;
    }

    if (
        priceInput.value.trim() === "" ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        priceError.textContent = "Enter a price greater than 0.";
        isValid = false;
    }

    if (description.length < 5) {
        descriptionError.textContent =
            "Description must contain at least 5 characters.";
        isValid = false;
    }

    if (!isValid || !isProductCategory(category)) {
        return;
    }

    const newItem: Product = {
        id: Date.now(),
        name,
        category,
        price,
        description,
        image: "https://placehold.co/500x350?text=New+Product"
    };

    storedItems.push(newItem);
    saveToStorage("coffeeMenu", storedItems);

    addItemForm.reset();
    filterMenu();
    formSuccess.textContent = "Product added successfully.";
}

searchInput.addEventListener("input", filterMenu);
categoryFilter.addEventListener("change", filterMenu);
addItemForm.addEventListener("submit", handleSubmit);

renderMenu(storedItems);
