export interface OpenFoodFactsHit {
    code?: string | null;
    product_name?: string | null;
    brands?: string[] | null;
    image_url?: string | null;
}

export interface OpenFoodFactsSearchResponse {
    hits: OpenFoodFactsHit[];
    count: number;
    page: number;
    page_size: number;
    page_count: number;
}

export interface CoffeeProduct {
    code: string;
    name: string;
    brand: string;
    imageUrl: string;
    productUrl: string;
}

export type Theme = "light" | "dark";
