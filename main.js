document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenuBtn = document.getElementById("closeMenuBtn");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
      header.classList.remove("bg-transparent");
    } else {
      header.classList.remove("scrolled");
      header.classList.add("bg-transparent");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("hidden");
    requestAnimationFrame(() => {
      mobileMenu.classList.remove("opacity-0", "-translate-y-2");
      mobileMenu.classList.add("opacity-100", "translate-y-0");
    });
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("opacity-0", "-translate-y-2");
    mobileMenu.classList.remove("opacity-100", "translate-y-0");
    setTimeout(() => {
      mobileMenu.classList.add("hidden");
    }, 250);
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      if (mobileMenu.classList.contains("hidden")) {
        openMobileMenu();
      } else {
        closeMobileMenu();
      }
    });
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener("click", closeMobileMenu);
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
});
