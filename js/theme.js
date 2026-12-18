document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const saved = localStorage.getItem("portfolio-theme") || "dark";
  root.dataset.theme = saved;
  const button = document.querySelector("[data-theme-toggle]");
  const update = () => { if (button) button.textContent = root.dataset.theme === "dark" ? "☼" : "☾"; };
  update();
  button?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    update();
  });
});
