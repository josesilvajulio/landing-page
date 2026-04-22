document.addEventListener("DOMContentLoaded", () => {
  const heroAnimated = document.querySelectorAll(
    ".hero-copy > *, .hero-showcase > *",
  );

  heroAnimated.forEach((element, index) => {
    element.style.setProperty("--stagger", `${120 + index * 90}ms`);
  });

  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });

  const revealTargets = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    revealTargets.forEach((target) => observer.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
  }

  const header = document.querySelector(".site-header");

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;
      const compact = currentScrollY > 24;

      header?.classList.toggle("is-compact", compact);
    },
    { passive: true },
  );

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = targetId ? document.querySelector(targetId) : null;

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
