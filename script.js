
document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // Clean URL navigation
    function navigateTo(path, updateHistory = true) {
        const sectionId = path.replace(/^\/+|\/+$/g, "") || "home";
        const section = document.getElementById(sectionId);

        if (!section) return;

        if (updateHistory) {
            history.pushState({}, "", path);
        }

        section.scrollIntoView({ behavior: "smooth" });

        // Close mobile menu after navigation
        if (navLinks && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
            menuToggle?.setAttribute("aria-expanded", "false");
        }
    }

    // Handle internal navigation links
    document.addEventListener("click", (event) => {
        const link = event.target.closest("a");

        if (!link) return;

        const url = new URL(link.href);

        if (url.origin !== location.origin) return;

        const path = url.pathname;
        const sectionId = path.replace(/^\/+|\/+$/g, "") || "home";

        if (!document.getElementById(sectionId)) return;

        event.preventDefault();
        navigateTo(path);
    });

    // Handle browser back and forward
    window.addEventListener("popstate", () => {
        navigateTo(location.pathname, false);
    });

    // Handle direct URL visits and page refreshes
    const currentPath = location.pathname;

    if (currentPath !== "/") {
        setTimeout(() => {
            navigateTo(currentPath, false);
        }, 100);
    }
});
