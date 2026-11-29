/**
 * Portfolio interactions.
 * Based on the original BootstrapMade template scripts, with guards so
 * optional elements and vendor libraries do not break the page.
 */
(() => {
  "use strict";

  const body = document.body;
  const header = document.querySelector("#header");
  const scrollTopButton = document.querySelector("#scroll-top");
  const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
  const navMenu = document.querySelector("#navmenu");

  const toggleScrolled = () => {
    if (!header) return;
    if (
      !header.classList.contains("scroll-up-sticky") &&
      !header.classList.contains("sticky-top") &&
      !header.classList.contains("fixed-top")
    ) return;
    body.classList.toggle("scrolled", window.scrollY > 100);
  };

  const toggleScrollTop = () => {
    if (scrollTopButton) {
      scrollTopButton.classList.toggle("active", window.scrollY > 100);
    }
  };

  const closeMobileNav = () => {
    body.classList.remove("mobile-nav-active");
    if (mobileNavToggle) {
      mobileNavToggle.classList.add("bi-list");
      mobileNavToggle.classList.remove("bi-x");
      mobileNavToggle.setAttribute("aria-expanded", "false");
    }
  };

  const toggleMobileNav = () => {
    if (!mobileNavToggle) return;
    const isOpen = body.classList.toggle("mobile-nav-active");
    mobileNavToggle.classList.toggle("bi-list", !isOpen);
    mobileNavToggle.classList.toggle("bi-x", isOpen);
    mobileNavToggle.setAttribute("aria-expanded", String(isOpen));
  };

  document.addEventListener("scroll", () => {
    toggleScrolled();
    toggleScrollTop();
    updateNavScrollspy();
  }, { passive: true });

  window.addEventListener("load", () => {
    toggleScrolled();
    toggleScrollTop();

    const preloader = document.querySelector("#preloader");
    if (preloader) preloader.remove();

    if (window.AOS && typeof window.AOS.init === "function") {
      window.AOS.init({
        duration: 600,
        easing: "ease-in-out",
        once: true,
        mirror: false
      });
    }

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        window.setTimeout(() => {
          const margin = parseInt(getComputedStyle(target).scrollMarginTop, 10) || 0;
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - margin,
            behavior: "smooth"
          });
        }, 100);
      }
    }

    initOptionalLibraries();
    updateNavScrollspy();
  });

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener("click", toggleMobileNav);
    mobileNavToggle.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMobileNav();
      }
    });
  }

  if (navMenu) {
    navMenu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        if (body.classList.contains("mobile-nav-active")) closeMobileNav();
      });
    });
  }

  if (scrollTopButton) {
    scrollTopButton.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function updateNavScrollspy() {
    if (!navMenu) return;
    const links = navMenu.querySelectorAll("a[href^='#']");
    let activeLink = null;

    links.forEach((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      const top = target.offsetTop;
      const bottom = top + target.offsetHeight;
      if (window.scrollY + 180 >= top && window.scrollY + 180 < bottom) {
        activeLink = link;
      }
    });

    links.forEach((link) => link.classList.toggle("active", link === activeLink));
  }

  function initOptionalLibraries() {
    if (window.GLightbox) {
      window.GLightbox({ selector: ".glightbox" });
    }

    if (window.Waypoint) {
      document.querySelectorAll(".skills-animation").forEach((item) => {
        new window.Waypoint({
          element: item,
          offset: "80%",
          handler: function () {
            item.querySelectorAll(".progress .progress-bar").forEach((bar) => {
              bar.style.width = `${bar.getAttribute("aria-valuenow") || 0}%`;
            });
          }
        });
      });
    }

    if (window.imagesLoaded && window.Isotope) {
      document.querySelectorAll(".isotope-layout").forEach((element) => {
        const container = element.querySelector(".isotope-container");
        if (!container) return;
        window.imagesLoaded(container, () => {
          const isotope = new window.Isotope(container, {
            itemSelector: ".isotope-item",
            layoutMode: element.getAttribute("data-layout") || "masonry",
            filter: element.getAttribute("data-default-filter") || "*",
            sortBy: element.getAttribute("data-sort") || "original-order"
          });

          element.querySelectorAll(".isotope-filters li").forEach((filter) => {
            filter.addEventListener("click", () => {
              const active = element.querySelector(".isotope-filters .filter-active");
              if (active) active.classList.remove("filter-active");
              filter.classList.add("filter-active");
              isotope.arrange({ filter: filter.getAttribute("data-filter") });
            });
          });
        });
      });
    }

    if (window.Swiper) {
      document.querySelectorAll(".init-swiper").forEach((element) => {
        const configElement = element.querySelector(".swiper-config");
        if (!configElement) return;
        try {
          const config = JSON.parse(configElement.textContent.trim());
          if (element.classList.contains("swiper-tab") && window.initSwiperWithCustomPagination) {
            window.initSwiperWithCustomPagination(element, config);
          } else {
            new window.Swiper(element, config);
          }
        } catch (error) {
          console.error("Unable to initialize a slider:", error);
        }
      });
    }
  }
})();
