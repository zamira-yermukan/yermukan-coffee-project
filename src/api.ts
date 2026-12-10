import type {
    CoffeeProduct,
    OpenFoodFactsHit,
    OpenFoodFactsSearchResponse
} from "./types";

const SEARCH_URL = "https://search.openfoodfacts.org/search";
const REQUEST_FIELDS = "code,product_name,brands,image_url";
const PAGE_SIZE = 24;

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isOptionalString(value: unknown): value is string | null | undefined {
    return value === undefined || value === null || typeof value === "string";
}

function isOpenFoodFactsHit(value: unknown): value is OpenFoodFactsHit {
    if (!isRecord(value)) {
        return false;
    }

    const hasValidBrands =
        value.brands === undefined ||
        value.brands === null ||
        (Array.isArray(value.brands) &&
            value.brands.every((brand: unknown) => typeof brand === "string"));

    return (
        isOptionalString(value.code) &&
        isOptionalString(value.product_name) &&
        hasValidBrands &&
        isOptionalString(value.image_url)
    );
}

function isSearchResponse(value: unknown): value is OpenFoodFactsSearchResponse {
    return (
        isRecord(value) &&
        Array.isArray(value.hits) &&
        value.hits.every(isOpenFoodFactsHit) &&
        typeof value.count === "number" &&
        typeof value.page === "number" &&
        typeof value.page_size === "number" &&
        typeof value.page_count === "number"
    );
}

function toCoffeeProduct(
    hit: OpenFoodFactsHit,
    index: number,
    query: string
): CoffeeProduct | null {
    const name = hit.product_name?.trim();

    if (!name) {
        return null;
    }

    const code = hit.code?.trim() || `${query}-${index}`;
    const brand = hit.brands?.filter(Boolean).join(", ") || "Coffee product";
    const imageUrl =
        hit.image_url?.startsWith("https://") || hit.image_url?.startsWith("http://")
            ? hit.image_url
            : "";

    return {
        code,
        name,
        brand,
        imageUrl,
        productUrl: `https://world.openfoodfacts.org/product/${encodeURIComponent(code)}`
    };
}

export async function searchCoffeeProducts(
    query: string,
    signal?: AbortSignal
): Promise<CoffeeProduct[]> {
    const normalizedQuery = query.trim();

    if (!normalizedQuery) {
        return [];
    }

    const url = new URL(SEARCH_URL);
    url.searchParams.set("q", normalizedQuery);
    url.searchParams.set("page_size", String(PAGE_SIZE));
    url.searchParams.set("fields", REQUEST_FIELDS);
    url.searchParams.set("langs", "en");

    const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal
    });

    if (!response.ok) {
        throw new Error(
            `Open Food Facts returned an error (HTTP ${response.status}).`
        );
    }

    const responseData: unknown = await response.json();

    if (!isSearchResponse(responseData)) {
        throw new Error("Open Food Facts returned data in an unexpected format.");
    }

    return responseData.hits
        .map((hit, index) => toCoffeeProduct(hit, index, normalizedQuery))
        .filter((product): product is CoffeeProduct => product !== null);
}
