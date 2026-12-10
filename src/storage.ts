export function saveToStorage<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
}

export function readFromStorage<T>(
    key: string,
    fallback: T,
    isExpectedType: (value: unknown) => value is T
): T {
    try {
        const storedValue = localStorage.getItem(key);

        if (storedValue === null) {
            return fallback;
        }

        const parsedValue: unknown = JSON.parse(storedValue);
        return isExpectedType(parsedValue) ? parsedValue : fallback;
    } catch (error: unknown) {
        console.error(`Could not read ${key} from localStorage:`, error);
        return fallback;
    }
}
