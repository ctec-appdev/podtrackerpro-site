(() => {
  const SIGNUP_URL = "https://app.podtrackerpro.com/signup";

  function getLocation(link) {
    if (link.closest("nav")) return "nav";

    const page = window.location.pathname.split("/").pop() || "index.html";
    if (page.startsWith("blog")) return "blog";
    if (page === "pricing.html" || link.closest(".plan-cta, .pricing-card, [class*='pricing']")) {
      return "pricing";
    }
    if (link.closest("footer, .site-footer")) return "footer";
    if (link.closest(".hero, .ptp-hero, .hero-actions, .ptp-hero-ctas")) return "hero";
    return "final_cta";
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || new URL(link.href, window.location.href).href !== SIGNUP_URL) return;

    window.gtag?.("event", "cta_click", {
      cta_location: getLocation(link),
      link_url: SIGNUP_URL,
    });
  });
})();
