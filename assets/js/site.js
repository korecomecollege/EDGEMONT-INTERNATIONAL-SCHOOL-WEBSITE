// Shared public-site behaviour and verified school links.
const EDGEMONT_RESULTS_URL = "https://edgemontresults.vercel.app";

document.querySelectorAll("[data-portal-link]").forEach((link) => {
  link.href = EDGEMONT_RESULTS_URL;
  link.target = "_blank";
  link.rel = "noopener";
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    document.body.classList.toggle("menu-open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// A contact form must not imply that a message has been delivered.
// The page therefore directs visitors to the school's published phone numbers.
document.querySelectorAll(".contact-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.textContent = "Please contact the school by telephone. This website form is not connected to the school's enquiry system.";
  });
});
