const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const copyEmailButton = document.getElementById("copy-email");
const copyFeedback = document.getElementById("copy-feedback");
const contactEmail = "tresor.mayaba@epitech.eu";

if (copyEmailButton && copyFeedback) {
  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      copyFeedback.textContent = "Adresse email copiée.";
    } catch (error) {
      copyFeedback.textContent = `La copie automatique a échoué. Adresse à copier : ${contactEmail}`;
    }
  });
}
