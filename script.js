const header = document.getElementById("site-header");
const menu = document.getElementById("site-menu");

function syncNavLayout() {
  if (!header || !menu) return;
  if (window.matchMedia("(max-width: 859px)").matches) {
    header.classList.remove("is-wide");
    menu.setAttribute("popover", "auto");
    return;
  }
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


// === Scroll Progress, Video Reel Toggle & GSAP ScrollTrigger Choreography ===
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

  // GSAP 3 + ScrollTrigger choreography gated by prefers-reduced-motion
  if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Editorial hero entrance
    const heroTargets = document.querySelectorAll(
      ".hero .eyebrow, .hero .pill, .hero h1, .hero .hero-lead, .hero .hero-actions, .hero .hero-cta, .hero .hero-meta"
    );
    if (heroTargets.length) {
      gsap.from(heroTargets, {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    // Subtle hero media parallax
    const heroMedia = document.querySelector(".hero-bg, .hero-media img, .hero-visual img");
    if (heroMedia) {
      gsap.to(heroMedia, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Showcase reel subtle float
    const reelFrame = document.querySelector(".reel-frame");
    if (reelFrame) {
      gsap.from(reelFrame, {
        y: 20,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: reelFrame,
          start: "top 88%",
          once: true,
        },
      });
    }

    // Section headings
    gsap.utils.toArray("section h2, .section-head h2, .sec-head h2").forEach((heading) => {
      if (heading.closest(".hero")) return;
      gsap.from(heading, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true,
        },
      });
    });

    // Staggered card & grid reveals via ScrollTrigger.batch
    const cardSelector =
      ".card, .disc-card, .method-card, .tier, .tier-card, .price-card, .quote, .quote-card, .phase, .brief, .case, .metric, .box, .trade-card, .model-card, .coach, .coach-card, .faq-item";
    const cards = gsap.utils.toArray(cardSelector);
    if (cards.length) {
      gsap.set(cards, { y: 20, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        },
      });
    }

    // Metric count-up for numeric KPIs
    gsap.utils.toArray(".metric strong, .stat strong, .kpi strong, .stat-num").forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([^0-9.-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
      if (!match) return;
      const [, prefix, numStr, suffix] = match;
      const target = parseFloat(numStr);
      const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
      const counter = { val: 0 };
      gsap.to(counter, {
        val: target,
        duration: 1.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
        },
      });
    });
  });
})();
