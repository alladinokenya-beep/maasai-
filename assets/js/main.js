/* ==========================================================================
   The Maasai — Living Heritage
   Small, dependency-free enhancements: navigation, reveal, gallery lightbox.
   ========================================================================== */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector("[data-header]");
  const progress = document.querySelector(".scroll-progress span");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("#primary-nav");
  const navLinks = nav ? [...nav.querySelectorAll("a")] : [];

  /* Header state + scroll progress ---------------------------------------- */

  let ticking = false;

  function updateScrollUI() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 28);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* Mobile navigation ----------------------------------------------------- */

  function setNav(open) {
    if (!navToggle || !nav) return;
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      setNav(!document.body.classList.contains("nav-open"));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
      setNav(false);
      navToggle?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 920 && document.body.classList.contains("nav-open")) {
      setNav(false);
    }
  });

  /* Active section in navigation ------------------------------------------ */

  const sectionMap = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href")?.replace("#", "");
    if (!id) return;
    const section = document.getElementById(id);
    if (section) sectionMap.set(section, link);
  });

  if ("IntersectionObserver" in window && sectionMap.size) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.remove("is-active");
            link.removeAttribute("aria-current");
          });
          const link = sectionMap.get(entry.target);
          if (link) {
            link.classList.add("is-active");
            link.setAttribute("aria-current", "location");
          }
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );

    sectionMap.forEach((_, section) => activeObserver.observe(section));
  }

  /* Reveal on scroll ------------------------------------------------------ */

  const revealItems = [...document.querySelectorAll("[data-reveal]")];

  revealItems.forEach((item) => {
    const delay = Number(item.dataset.delay || 0);
    if (delay) item.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* Gallery lightbox ------------------------------------------------------ */

  const galleryItems = [...document.querySelectorAll("[data-gallery]")];
  const dialog = document.getElementById("lightbox");

  if (dialog && galleryItems.length) {
    const image = dialog.querySelector("[data-lightbox-image]");
    const title = dialog.querySelector("[data-lightbox-title]");
    const caption = dialog.querySelector("[data-lightbox-caption]");
    const credit = dialog.querySelector("[data-lightbox-credit]");
    const count = dialog.querySelector("[data-lightbox-count]");
    const closeButton = dialog.querySelector("[data-lightbox-close]");
    const prevButton = dialog.querySelector("[data-lightbox-prev]");
    const nextButton = dialog.querySelector("[data-lightbox-next]");

    let current = 0;
    let lastTrigger = null;

    const slides = galleryItems.map((button) => {
      const img = button.querySelector("img");
      return {
        trigger: button,
        full: button.dataset.full,
        title: button.dataset.title || "",
        caption: button.dataset.caption || "",
        credit: button.dataset.credit || "",
        creditUrl: button.dataset.creditUrl || "",
        licenseUrl: button.dataset.licenseUrl || "",
        alt: img?.alt || "",
      };
    });

    function render(index) {
      const slide = slides[index];
      if (!slide) return;

      image.src = slide.full;
      image.alt = slide.alt;
      title.textContent = slide.title;
      caption.textContent = slide.caption;
      count.textContent = `${index + 1} / ${slides.length}`;

      credit.replaceChildren();
      if (slide.credit) {
        const [authorPart, licensePart] = slide.credit.split(" · ");

        if (slide.creditUrl) {
          const sourceLink = document.createElement("a");
          sourceLink.href = slide.creditUrl;
          sourceLink.target = "_blank";
          sourceLink.rel = "noopener";
          sourceLink.textContent = authorPart;
          credit.append("Photo: ", sourceLink);
        } else {
          credit.append(`Photo: ${authorPart}`);
        }

        if (licensePart && slide.licenseUrl) {
          const licenseLink = document.createElement("a");
          licenseLink.href = slide.licenseUrl;
          licenseLink.target = "_blank";
          licenseLink.rel = "noopener";
          licenseLink.textContent = licensePart;
          credit.append(" · ", licenseLink);
        } else if (licensePart) {
          credit.append(` · ${licensePart}`);
        }
      }
    }

    function open(index, trigger) {
      current = index;
      lastTrigger = trigger;
      render(current);
      dialog.showModal();
      document.body.classList.add("lightbox-open");
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    function step(direction) {
      current = (current + direction + slides.length) % slides.length;
      render(current);
    }

    galleryItems.forEach((button, index) => {
      button.addEventListener("click", () => open(index, button));
    });

    closeButton?.addEventListener("click", close);
    prevButton?.addEventListener("click", () => step(-1));
    nextButton?.addEventListener("click", () => step(1));

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) close();
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");
      lastTrigger?.focus();
    });
  }

  /* Footer year ----------------------------------------------------------- */

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
