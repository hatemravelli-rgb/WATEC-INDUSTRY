// Mobile menu toggle
const hamburger = document.querySelector("[data-hamburger]");
const menu = document.querySelector("[data-menu]");

if (hamburger && menu) {
  hamburger.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}

// Set active link based on current file
const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
document.querySelectorAll("[data-nav] a").forEach(a => {
  const href = (a.getAttribute("href") || "").toLowerCase();
  if (href === path) a.classList.add("active");
});
