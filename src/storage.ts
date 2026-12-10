import type { Product } from "./types";

export function saveToStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

export function readFromStorage<T>(
    key: string,
    fallback: T,
    isExpectedType: (value: unknown) => value is T
): T {
    const storedValue = localStorage.getItem(key);

    if (storedValue === null) {
        return fallback;
    }

    try {
        const parsedValue: unknown = JSON.parse(storedValue);
        return isExpectedType(parsedValue) ? parsedValue : fallback;
    } catch (error: unknown) {
        console.error(`Could not read ${key} from localStorage:`, error);
        return fallback;
    }
}

export function isProduct(value: unknown): value is Product {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const candidate = value as Record<string, unknown>;

    return (
        typeof candidate.id === "number" &&
        typeof candidate.name === "string" &&
        typeof candidate.category === "string" &&
        ["Coffee", "Tea", "Desserts"].includes(candidate.category) &&
        typeof candidate.price === "number" &&
        Number.isFinite(candidate.price) &&
        typeof candidate.description === "string" &&
        typeof candidate.image === "string"
    );
}

export function isProductArray(value: unknown): value is Product[] {
    return Array.isArray(value) && value.every(isProduct);
}

export function loadMenuItems(defaultItems: Product[]): Product[] {
    return readFromStorage<Product[]>(
        "coffeeMenu",
        defaultItems,
        isProductArray
    );
}
