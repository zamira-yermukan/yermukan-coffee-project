import { searchCoffeeProducts } from "./api";
import { renderMenu } from "./render";
import "./theme";

function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);

    if (!element) {
        throw new Error(`Required page element not found: ${selector}`);
    }

    return element;
}

const searchInput = getElement<HTMLInputElement>("#search-input");
const menuContainer = getElement<HTMLDivElement>("#menu-container");
const loadingState = getElement<HTMLDivElement>("#loading-state");
const errorState = getElement<HTMLDivElement>("#error-state");
const errorMessage = getElement<HTMLParagraphElement>("#error-message");
const emptyState = getElement<HTMLParagraphElement>("#empty-state");
const retryButton = getElement<HTMLButtonElement>("#retry-button");
const searchStatus = getElement<HTMLParagraphElement>("#search-status");

let debounceTimer: number | undefined;
let activeRequest: AbortController | undefined;

function setLoading(isLoading: boolean): void {
    loadingState.hidden = !isLoading;
    searchInput.setAttribute("aria-busy", String(isLoading));

    if (isLoading) {
        errorState.hidden = true;
        emptyState.hidden = true;
        menuContainer.replaceChildren();
        searchStatus.textContent = "Searching Open Food Facts...";
    }
}

function showEmptyState(message: string): void {
    emptyState.textContent = message;
    emptyState.hidden = false;
    searchStatus.textContent = message;
}

async function loadProducts(query: string): Promise<void> {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
        activeRequest?.abort();
        setLoading(false);
        errorState.hidden = true;
        menuContainer.replaceChildren();
        showEmptyState("Enter a product name to search.");
        return;
    }

    activeRequest?.abort();
    const controller = new AbortController();
    activeRequest = controller;

    errorState.hidden = true;
    emptyState.hidden = true;
    setLoading(true);

    try {
        const products = await searchCoffeeProducts(
            normalizedQuery,
            controller.signal
        );

        if (controller.signal.aborted) {
            return;
        }

        setLoading(false);
        renderMenu(products);

        if (products.length === 0) {
            showEmptyState("No products found. Try another search.");
            return;
        }

        searchStatus.textContent = `Found ${products.length} products.`;
    } catch (error: unknown) {
        if (controller.signal.aborted) {
            return;
        }

        setLoading(false);
        menuContainer.replaceChildren();
        errorMessage.textContent =
            error instanceof Error
                ? error.message
                : "Something went wrong while loading products.";
        errorState.hidden = false;
        searchStatus.textContent = "Could not load products.";
    }
}

function handleSearchInput(): void {
    window.clearTimeout(debounceTimer);
    const query = searchInput.value.trim();

    if (!query) {
        activeRequest?.abort();
        setLoading(false);
        errorState.hidden = true;
        menuContainer.replaceChildren();
        showEmptyState("Enter a product name to search.");
        return;
    }

    emptyState.hidden = true;
    errorState.hidden = true;
    debounceTimer = window.setTimeout(() => {
        void loadProducts(query);
    }, 500);
}

function retrySearch(): void {
    const query = searchInput.value.trim() || "coffee";
    searchInput.value = query;
    void loadProducts(query);
}

searchInput.value = "coffee";
searchInput.addEventListener("input", handleSearchInput);
retryButton.addEventListener("click", retrySearch);

void loadProducts("coffee");
