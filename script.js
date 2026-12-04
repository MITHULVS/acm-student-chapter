document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navigationLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const header = document.querySelector(".site-header");

  // Mobile navigation menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Smooth-scroll to the section linked by each navigation item.
  navigationLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });

      // Keep the URL hash in sync without causing a second jump.
      history.pushState(null, "", targetId);

      if (navLinks && menuToggle) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
      }
    });
  });

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navigationLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, {
      rootMargin: `-${(header ? header.offsetHeight : 0) + 20}px 0px -55% 0px`,
      threshold: 0
    });
    sections.forEach((section) => observer.observe(section));
  }

  // Close the mobile menu when the user clicks outside it.
  document.addEventListener("click", (event) => {
    if (!menuToggle || !navLinks) return;
    const clickedInsideMenu = navLinks.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInsideMenu && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    }
  });

  // Recalculate active section after browser back/forward navigation.
  window.addEventListener("popstate", () => {
    const target = location.hash ? document.querySelector(location.hash) : document.querySelector("#home");
    if (target) {
      const headerHeight = header ? header.offsetHeight : 0;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - headerHeight,
        behavior: "smooth"
      });
    }
  });
});
