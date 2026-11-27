const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");

function syncNavLayout() {
  if (!header || !menu) return;
  const inner = header.querySelector(".header-inner");
  header.classList.add("is-wide");
  const fits = inner.scrollWidth <= inner.clientWidth;
  header.classList.toggle("is-wide", fits);
  if (fits) menu.removeAttribute("popover");
  else menu.setAttribute("popover", "auto");
}

if (header) {
  new ResizeObserver(syncNavLayout).observe(header);
  window.addEventListener("DOMContentLoaded", syncNavLayout);
}

const programData = {
  pt: {
    meta: "All Levels · 60-Min Sessions · From $145/session",
    title: "1-on-1 Private Performance Training",
    desc: "Dedicated coach, private rack & turf bay, bi-weekly InBody 570 scans, and restaurant-friendly Miami macro guidelines tailored to your work and travel hours.",
    img: "assets/gym-floor.jpg",
    list: [
      "Full 60-minute biomechanical & mobility baseline on Day 1",
      "Custom 4-week progressive strength & hypertrophy blocks",
      "Direct SMS coach access between sessions",
    ],
  },
  "1on1": {
    meta: "All Levels · Capped at 3 Clients · $680/month",
    title: "Semi-Private Performance Pod",
    desc: "Train alongside two committed Miami peers while following your own individualized barbell, mobility, and conditioning spreadsheet.",
    img: "assets/square-feature.jpg",
    list: [
      "12 coached sessions per month (Mon–Sat availability)",
      "Monthly InBody 570 scan & posture progress review",
      "Private rack & dedicated equipment station",
    ],
  },
  online: {
    meta: "Frequent Flyers · Monthly Hybrid · $350/month",
    title: "Executive Travel Hybrid",
    desc: "Train in Wynwood when you're in Miami and run precision 30-minute hotel-gym sessions whenever you fly out of MIA.",
    img: "assets/conditioning.jpg",
    list: [
      "2 in-studio Wynwood check-in sessions per month",
      "Custom hotel & home-gym split updated weekly",
      "Weekly video form review & macro adjustments",
    ],
  },
  transform: {
    meta: "Committed Block · 12 Weeks · $3,950",
    title: "90-Day Miami Recomp Sprint",
    desc: "Our flagship 3-month body recomposition protocol with 36 private floor sessions, nutrition coordination, and milestone re-tests.",
    img: "assets/process-1.jpg",
    list: [
      "3x/week private strength & metabolic conditioning",
      "Bi-weekly InBody scans & circumference tracking",
      "Post-90-day maintenance blueprint included",
    ],
  },
};

const tabs = document.querySelectorAll(".prog-tab");
const pMeta = document.getElementById("prog-meta");
const pTitle = document.getElementById("prog-title");
const pDesc = document.getElementById("prog-desc");
const pImg = document.getElementById("prog-img");
const pList = document.getElementById("prog-list");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const item = programData[tab.dataset.prog];
    if (!item) return;
    tabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    pMeta.textContent = item.meta;
    pTitle.textContent = item.title;
    pDesc.textContent = item.desc;
    pImg.src = item.img;
    pList.innerHTML = item.list.map((li) => `<li>${li}</li>`).join("");
  });
});

const form = document.getElementById("consult-form");
const statusEl = document.getElementById("form-status");
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      statusEl.textContent = "Please complete all required fields to book your Miami consultation.";
      statusEl.style.color = "#fca5a5";
      return;
    }
    const name = form.elements.full_name.value.trim();
    statusEl.style.color = "#a7f3d0";
    statusEl.textContent = `Confirmed, ${name}! Our Wynwood coaching desk will reach out within 2 hours to lock in your InBody & consultation slot.`;
    form.reset();
  });
}


// === Scroll Progress, Video Reel Toggle & Staggered Reveal ===
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar (compositor-only scaleX)
  const updateScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    doc.style.setProperty("--scroll-progress", pct.toFixed(4));
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Video reel Pause/Play control (WCAG 2.2.2)
  const video = document.getElementById("showcase-video");
  const toggleBtn = document.querySelector("[data-video-toggle]");
  if (video && toggleBtn) {
    if (prefersReduced) {
      video.pause();
      toggleBtn.textContent = "Play reel";
    }
    toggleBtn.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
        toggleBtn.textContent = "Pause reel";
      } else {
        video.pause();
        toggleBtn.textContent = "Play reel";
      }
    });
  }

  // Staggered intersection reveal
  if (!prefersReduced) {
    const targets = document.querySelectorAll(
      ".card, .disc-card, .method-card, .tier, .tier-card, .price-card, .quote, .quote-card, .phase, .brief, .case, .metric, .box, .trade-card, .model-card, .coach, .coach-card"
    );
    targets.forEach((el, idx) => {
      el.classList.add("anim-reveal", "is-hidden");
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    targets.forEach((el) => io.observe(el));
  }
})();
