const revealTargets = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealTargets.forEach((target) => revealObserver.observe(target));

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const isScrolled = window.scrollY > 20;
    header.style.background = isScrolled
      ? "rgba(5, 5, 5, 0.72)"
      : "linear-gradient(180deg, rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0))";
  },
  { passive: true }
);
