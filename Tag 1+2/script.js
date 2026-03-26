const themeLabel = document.getElementById("themeLabel");
const btnTheme = document.getElementById("btnTheme");
const btnThemeReset = document.getElementById("btnThemeReset");
const theme = localStorage.getItem("theme") || "light"
document.body.className = theme
/* ===== Vorgegebene Hilfsfunktionen ===== */

function activateLightTheme() {
  document.body.classList.remove("dark");
  themeLabel.textContent = "light";
}

function activateDarkTheme() {
  document.body.classList.add("dark");
  themeLabel.textContent = "dark";
}

/* ===== Aufgaben ===== */
document.addEventListener("DOMContentLoaded", () => {
  let savedTheme = localStorage.getItem("theme")

  if (savedTheme) {
    document.body.className = savedTheme
    document.getElementById("currentTheme").textContent = savedTheme
  } else {
    document.body.className = "light"
    document.getElementById("currentTheme").textContent = "light"
  }
})

function setTheme(theme) {
  document.body.className = theme
  localStorage.setItem("theme", theme)
  document.getElementById("currentTheme").textContent = theme
}