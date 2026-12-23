    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");
    const themeToggle = document.querySelector(".theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const siteHeader = document.querySelector(".site-header");
    const heroSlides = [...document.querySelectorAll(".hero-slide")];
    const heroDots = [...document.querySelectorAll(".hero-dot")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeHeroSlide = 0;

    function updateHeader() {
      siteHeader.classList.toggle("scrolled", window.scrollY > 24);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("open");
      });
    });

    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
      document.body.dataset.theme = nextTheme;
      const label = `Switch to ${nextTheme === "dark" ? "light" : "dark"} theme`;
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
      themeColor.setAttribute("content", nextTheme === "light" ? "#f2efe8" : "#171815");
    });

    function showHeroSlide(index) {
      activeHeroSlide = index;
      heroSlides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === index);
        heroDots[slideIndex].setAttribute("aria-pressed", String(slideIndex === index));
      });
    }

    heroDots.forEach((dot, index) => {
      dot.addEventListener("click", () => showHeroSlide(index));
    });

    document.querySelectorAll("[data-image-rotator]").forEach((rotator) => {
      const slides = [...rotator.querySelectorAll(".image-rotator-slide")];
      const dots = [...rotator.querySelectorAll(".image-rotator-dot")];
      let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains("active")));

      function showImage(index) {
        activeIndex = index;
        slides.forEach((slide, slideIndex) => {
          const isActive = slideIndex === index;
          slide.classList.toggle("active", isActive);
          slide.setAttribute("aria-hidden", String(!isActive));
          dots[slideIndex].setAttribute("aria-pressed", String(isActive));
        });
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => showImage(index));
      });

      const interval = Number(rotator.dataset.interval);
      if (!reduceMotion.matches && interval > 0) {
        window.setInterval(() => {
          if (!document.hidden) showImage((activeIndex + 1) % slides.length);
        }, interval);
      }
    });

    if (!reduceMotion.matches) {
      window.setInterval(() => {
        if (!document.hidden) showHeroSlide((activeHeroSlide + 1) % heroSlides.length);
      }, 4800);
    }

    document.querySelector("#year").textContent = new Date().getFullYear();

    if ("IntersectionObserver" in window && !reduceMotion.matches) {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    } else {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
    }
