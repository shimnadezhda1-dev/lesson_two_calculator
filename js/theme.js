/* =====================================================
   Переключение темы (светлая / тёмная)
   Общий скрипт для всех страниц
===================================================== */

const themeToggle = document.getElementById("themeToggle");
const THEME_KEY = "family_budget_theme";

function setTheme(theme) {
    if (!themeToggle) return;

    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggle.textContent = "🌙";
        themeToggle.title = "Включить светлую тему";
    } else {
        document.documentElement.removeAttribute("data-theme");
        themeToggle.textContent = "☀️";
        themeToggle.title = "Включить тёмную тему";
    }

    localStorage.setItem(THEME_KEY, theme);
}

(function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    setTheme(saved === "dark" ? "dark" : "light");
})();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark =
            document.documentElement.getAttribute("data-theme") === "dark";
        setTheme(isDark ? "light" : "dark");
    });
}
