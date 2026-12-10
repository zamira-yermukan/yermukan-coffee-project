export function saveMenuItems(items) {
    localStorage.setItem("coffeeMenu", JSON.stringify(items));
}

export function loadMenuItems(defaultItems) {
    const savedItems = localStorage.getItem("coffeeMenu");

    if (savedItems) {
        try {
            return JSON.parse(savedItems);
        } catch (error) {
            console.error("Could not load saved menu items:", error);
        }
    }

    return defaultItems;
}