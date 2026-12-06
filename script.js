const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after selecting a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// WhatsApp integration
const whatsappNumber = "";

document.getElementById("whatsapp-button").addEventListener("click", () => {
  if (!whatsappNumber) {
    alert("WhatsApp contact details will be added shortly.");
    return;
  }

  const message = encodeURIComponent(
    "Hi, I would like to enquire about your plumbing or electrical services.",
  );

  window.open(
    `https://wa.me/${whatsappNumber}?text=${message}`,
    "_blank",
    "noopener,noreferrer",
  );
});

// Automatically update copyright year
document.getElementById("year").textContent = new Date().getFullYear();
