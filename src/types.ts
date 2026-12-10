export type ProductCategory = "Coffee" | "Tea" | "Desserts";
export type Theme = "light" | "dark";

export interface Product {
    id: number;
    name: string;
    category: ProductCategory;
    price: number;
    description: string;
    image: string;
}
