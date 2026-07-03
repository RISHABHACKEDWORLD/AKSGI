// AK Shukla Global Institutions — shared site behavior

(function () {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Visitor counter — persisted in localStorage, increments once per session
  try {
    const KEY = "aksgi_visitor_count";
    const SESSION_KEY = "aksgi_session_counted";
    let count = parseInt(localStorage.getItem(KEY) || "48213", 10);

    if (!sessionStorage.getItem(SESSION_KEY)) {
      count += 1;
      localStorage.setItem(KEY, String(count));
      sessionStorage.setItem(SESSION_KEY, "1");
    }

    document.querySelectorAll("[data-visitor-count]").forEach((el) => {
      el.textContent = count.toLocaleString("en-IN");
    });
  } catch (e) {
    // localStorage unavailable — fail silently, show fallback text already in HTML
  }

  // Active nav link highlighting based on current page
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });

  // Simple reveal-on-scroll for section heads (respects reduced motion via CSS)
  const revealEls = document.querySelectorAll(".section-head, .card, .timeline-item, .job-row");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      io.observe(el);
    });
  }
})();
