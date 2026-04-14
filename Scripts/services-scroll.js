 window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const targetId = params.get("scrollTo");
    if (targetId) {
      const targetEl = document.getElementById(targetId.toLowerCase());
      if (targetEl) {
        setTimeout(() => {
          const offset = 100; // height of your fixed header in pixels
          const y = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }, 200); // slight delay ensures layout is stable
      }
    }
  });