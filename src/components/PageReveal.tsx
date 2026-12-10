import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Fades section headings (once) and marked images ([data-reveal-img]) into view on every page. Hero is excluded. */
const PageReveal = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      const headings = [...document.querySelectorAll<HTMLElement>("main section:not(.hero-keep) h2")];
      const images = [...document.querySelectorAll<HTMLElement>("main [data-reveal-img]")];
      const vh = window.innerHeight;
      const targets = [...headings, ...images].filter(el => !el.dataset.revealed && el.getBoundingClientRect().top > vh * 0.9);
      const io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const isImg = el.hasAttribute("data-reveal-img");
        el.style.transitionDelay = isImg ? `${Number(el.dataset.revealIndex ?? 0) % 3 * 70}ms` : "";
        el.classList.replace(isImg ? "img-reveal-pending" : "reveal-pending", isImg ? "img-reveal-in" : "reveal-in");
        io.unobserve(el);
      }), { rootMargin: "0px 0px -8% 0px" });
      targets.forEach(el => { el.dataset.revealed = "1"; el.classList.add(el.hasAttribute("data-reveal-img") ? "img-reveal-pending" : "reveal-pending"); io.observe(el); });
      cleanup = () => io.disconnect();
    }, 50);
    let cleanup = () => {};
    return () => { window.clearTimeout(timer); cleanup(); };
  }, [pathname]);
  return null;
};
export default PageReveal;
