// ===== 1. Dark / Light Theme Toggle =====
const htmlEl = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", theme);
}

// Load saved preference or fall back to dark mode
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

// ===== 2. Mobile Menu Toggle =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a nav link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 3. Project Category Filtering =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selected = button.dataset.filter;
    projectCards.forEach((card) => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// ===== 4. Contact Form Validation =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Stop submission if validation fails
  if (!name || !emailPattern.test(email) || message.length < 10) {
    event.preventDefault();
    formStatus.className = "form-status error";
    formStatus.textContent = "Please enter your name, a valid email, and a message (at least 10 characters).";
    return;
  }

  // If no Formspree/backend action is set, show a local demo confirmation
  if (!contactForm.getAttribute("action")) {
    event.preventDefault();
    formStatus.className = "form-status success";
    formStatus.textContent = "Message validated! Connect Formspree in index.html to receive real emails.";
    contactForm.reset();
  }
});

// ===== 5. Footer Year =====
document.getElementById("year").textContent = new Date().getFullYear();
