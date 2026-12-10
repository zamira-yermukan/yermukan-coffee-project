import { readFromStorage, saveToStorage } from "./storage";
import type { Theme } from "./types";

function isTheme(value: unknown): value is Theme {
    return value === "light" || value === "dark";
}

const themeToggleElement =
    document.querySelector<HTMLButtonElement>("#theme-toggle");

if (!themeToggleElement) {
    throw new Error("Required page element not found: #theme-toggle");
}

const themeToggle = themeToggleElement;

function applyTheme(theme: Theme): void {
    document.body.classList.toggle("dark-theme", theme === "dark");

    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
}

const savedTheme = readFromStorage<Theme>("coffeeTheme", "light", isTheme);
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const nextTheme: Theme = document.body.classList.contains("dark-theme")
        ? "light"
        : "dark";

    saveToStorage("coffeeTheme", nextTheme);
    applyTheme(nextTheme);
});
