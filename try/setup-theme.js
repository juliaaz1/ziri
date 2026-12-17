const dark = window.matchMedia("(prefers-color-scheme: dark)");
const apply = () => document.documentElement.setAttribute("data-style", dark.matches ? "dark" : "white");
apply();
dark.addEventListener("change", apply);
