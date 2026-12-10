const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark-theme", theme === "dark");

    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
}

const savedTheme = localStorage.getItem("coffeeTheme") || "light";

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-theme");
    const newTheme = isDark ? "light" : "dark";

    localStorage.setItem("coffeeTheme", newTheme);
    applyTheme(newTheme);
});
