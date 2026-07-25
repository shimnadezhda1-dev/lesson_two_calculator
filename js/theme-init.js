/* Ранняя загрузка темы — подключается в <head> до CSS,
   чтобы страница не «мигала» светлой темой */
(function () {
    var savedTheme = localStorage.getItem("family_budget_theme");
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
})();
