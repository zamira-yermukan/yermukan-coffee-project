import type { Product, ProductCategory } from "./types";

export const productCategories = [
    "Coffee",
    "Tea",
    "Desserts"
] as const satisfies readonly ProductCategory[];

export function isProductCategory(value: string): value is ProductCategory {
    return productCategories.some((category) => category === value);
}

export const menuItems: Product[] = [
    {
        id: 1,
        name: "Cappuccino",
        category: "Coffee",
        price: 990,
        description: "Espresso with creamy steamed milk.",
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=500"
    },
    {
        id: 2,
        name: "Latte",
        category: "Coffee",
        price: 1090,
        description: "Smooth coffee with warm milk.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 3,
        name: "Espresso",
        category: "Coffee",
        price: 790,
        description: "Strong coffee with a rich flavor.",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500"
    },
    {
        id: 4,
        name: "Americano",
        category: "Coffee",
        price: 890,
        description: "Classic espresso with hot water.",
        image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500"
    }
];
