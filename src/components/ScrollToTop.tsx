import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const main = document.querySelector("main");
    if (main) { main.id = "main-content"; main.tabIndex = -1; }
    const title = document.querySelector("h1")?.textContent?.trim() || "Home";
    document.title = `${pathname === "/" ? "Home" : title} | Daughter of Ellen`;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) { target.scrollIntoView({ behavior: "instant" }); return; }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
