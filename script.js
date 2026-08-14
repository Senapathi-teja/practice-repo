const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const sailButton = document.querySelector("#sail-btn");
const message = document.querySelector("#message");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

sailButton.addEventListener("click", () => {
  message.textContent = "Flag raised. The adventure begins! ☠";
  sailButton.textContent = "We're Sailing! 🌊";
});
