/**
 * SEVA Landing Page - Vanilla JavaScript
 * Zero dependencies, pure native browser APIs
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Data Models ---------- */
  const MODAL_DATA = {
    mission: {
      title: "Mission & Vision",
      body: [
        "Mission: make booking a trusted service provider as simple as one tap, with fair prices and protected payments.",
        "Vision: become the most reliable direct-booking platform for everyday services."
      ]
    },
    terms: {
      title: "Terms & Conditions",
      body: [
        "By using SEVA you agree to book services in good faith, pay the agreed deposit, and communicate respectfully with providers.",
        "Full terms are published on the Terms & Conditions page."
      ]
    },
    privacy: {
      title: "Privacy Policy",
      body: [
        "SEVA only collects the information needed to complete your bookings and never sells your personal data.",
        "The full privacy policy is published on the Privacy Policy page."
      ]
    }
  };

  const TAB_DATA = [
    {
      key: "Schedule",
      title: "Book whenever it suits you",
      items: [
        "Easy booking 7 days a week",
        "Direct chat with your provider",
        "Request accepted once the deposit is confirmed"
      ]
    },
    {
      key: "Tracking",
      title: "Always know where your order stands",
      items: [
        "24h reminder from our support team",
        "Automatic status updates",
        "Easy view of pending, active and completed orders"
      ]
    },
    {
      key: "Payment",
      title: "Pay safely, release when satisfied",
      items: [
        "Pay only a minimum deposit",
        "Your deposit stays safe until you release it",
        "Secure payment gateway"
      ]
    }
  ];

  /* ---------- 1. Dynamic Year ---------- */
  const yearEl = document.getElementById("sv-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- 2. Shared Overlay Elements ---------- */
  const infoOverlay = document.getElementById("sv-info-modal-overlay");
  const modalTitle = document.getElementById("sv-modal-title");
  const modalBody = document.getElementById("sv-modal-body");
  const modalClose = document.getElementById("sv-modal-close");
  const lightboxOverlay = document.getElementById("sv-lightbox-overlay");
  const lightboxPhoneWrapper = document.getElementById("sv-lightbox-phone-wrapper");
  const lightboxCaption = document.getElementById("sv-lightbox-caption");
  const lightboxClose = document.getElementById("sv-lightbox-close");
  const extraDrop = document.getElementById("sv-extra-drop");
  const dropBtn = document.getElementById("sv-drop-btn");

  /* ---------- 3. Modal Open / Close Helpers ---------- */
  function openModal(title, bodyHtml) {
    if (!infoOverlay || !modalTitle || !modalBody) return;
    const isHtml = typeof title === "string" && (title.trim().startsWith("<") || /<[a-z][\s\S]*>/i.test(title));
    if (isHtml) {
      modalTitle.innerHTML = title;
    } else {
      modalTitle.textContent = title;
    }
    modalBody.innerHTML = bodyHtml;
    infoOverlay.classList.add("active", "open");
    document.body.style.overflow = "hidden";

    if (extraDrop && dropBtn) {
      extraDrop.classList.remove("open");
      dropBtn.setAttribute("aria-expanded", "false");
    }
  }

  function closeModal() {
    if (!infoOverlay) return;
    infoOverlay.classList.remove("active", "open");
    if (!lightboxOverlay || !lightboxOverlay.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  }

  function openInfoModal(key) {
    const data = MODAL_DATA[key];
    if (!data) return;
    const bodyHtml = data.body.map((p) => `<p>${p}</p>`).join("");
    openModal(data.title, bodyHtml);
  }

  function showComingSoonModal(clickedStore = "") {
    const isAppStore = /app store/i.test(clickedStore);
    const isGooglePlay = /google play/i.test(clickedStore);

    const title = `
      <div style="display:flex; align-items:center; gap:12px;">
        <span style="width:42px; height:42px; border-radius:12px; background:rgba(234,196,82,0.2); color:var(--accent-dark); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </span>
        <span style="font-size:1.35rem; font-weight:700; color:var(--primary);">Coming Soon!</span>
      </div>
    `.trim();

    const body = `
      <div style="padding-top:6px;">
        <p style="font-size:1.02rem; line-height:1.6; color:#374151; margin-bottom:18px;">
          The <strong>SEVA</strong> mobile application is currently in development and will soon be available for download on both the <strong>Apple App Store</strong> and <strong>Google Play Store</strong>.
        </p>

        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:20px;">
          <span style="display:inline-flex; align-items:center; gap:8px; background:${isAppStore ? "rgba(234,196,82,0.18)" : "#f1f5f9"}; color:${isAppStore ? "var(--primary-dark)" : "#1e293b"}; border:${isAppStore ? "1px solid rgba(234,196,82,0.45)" : "1px solid transparent"}; padding:8px 14px; border-radius:999px; font-size:0.85rem; font-weight:600;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8s2.3-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z"/></svg>
            App Store • Coming Soon
          </span>
          <span style="display:inline-flex; align-items:center; gap:8px; background:${isGooglePlay ? "rgba(234,196,82,0.18)" : "#f1f5f9"}; color:${isGooglePlay ? "var(--primary-dark)" : "#1e293b"}; border:${isGooglePlay ? "1px solid rgba(234,196,82,0.45)" : "1px solid transparent"}; padding:8px 14px; border-radius:999px; font-size:0.85rem; font-weight:600;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1zm11.3 11.3 2.4 2.4-11 6.3 8.6-8.7zm3.6-3.6 2.9 1.7c.8.5.8 1.6 0 2.1l-2.9 1.7-2.6-2.6 2.6-2.9zM6.3 2.2l11 6.3-2.4 2.4-8.6-8.7z"/></svg>
            Google Play • Coming Soon
          </span>
        </div>

        <p style="font-size:0.92rem; color:#64748b; line-height:1.55; margin-bottom:22px;">
          Be the first to know when we launch in Phnom Penh! Join our Telegram community for official release notifications, technician onboarding updates, and early promotions.
        </p>

        <div style="display:flex; flex-direction:column; gap:10px;">
          <a href="https://t.me/Seva_khmer" target="_blank" rel="noopener noreferrer" class="sv-btn" style="text-align:center; display:inline-flex; align-items:center; justify-content:center; gap:8px; text-decoration:none;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 3.5 2.6 10.8c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.1-1.3zM9 13.6l9.3-5.9-7.5 7-.3 3.2z"/></svg>
            Join Telegram for Launch Updates
          </a>
          <button type="button" class="sv-btn-outline sv-modal-dismiss" style="width:100%; text-align:center; justify-content:center;">
            Got it
          </button>
        </div>
      </div>
    `;

    openModal(title, body);
    modalBody.querySelector(".sv-modal-dismiss")?.addEventListener("click", closeModal);
  }

  // Modal event listeners
  document.querySelectorAll(".sv-store, [data-action='coming-soon']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const storeLabel = btn.getAttribute("aria-label") || btn.innerText || "";
      showComingSoonModal(storeLabel);
    });
  });

  document.querySelectorAll(".sv-modal-trigger").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalKey = btn.getAttribute("data-modal");
      if (modalKey) openInfoModal(modalKey);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  infoOverlay?.addEventListener("click", (e) => {
    if (e.target === infoOverlay) closeModal();
  });

  /* ---------- 4. Action Modals (Dispute, Provider, Deletion) ---------- */
  const ACTION_MODALS = {
    "report-dispute": {
      title: "Report a Service Problem",
      body: `
        <p style="margin-bottom:16px; color:#4b5563;">Our customer support and dispute mediation team responds within 24 to 48 hours. Please provide your booking details:</p>
        <form class="sv-form" onsubmit="event.preventDefault(); this.innerHTML = '<div class=\\'sv-form-success\\'>Thank you. Your dispute ticket has been created (#DISP-2026-849). Our mediation team will contact you and your provider directly.</div>';">
          <div>
            <label class="sv-form-label">Booking / Order ID</label>
            <input type="text" placeholder="e.g. SEVA-7962" required class="sv-form-input">
          </div>
          <div>
            <label class="sv-form-label">Your Phone Number</label>
            <input type="tel" placeholder="e.g. 012 345 678" required class="sv-form-input">
          </div>
          <div>
            <label class="sv-form-label">Issue Description</label>
            <textarea rows="3" placeholder="Explain what occurred and what resolution you are requesting..." required class="sv-form-input"></textarea>
          </div>
          <button type="submit" class="sv-btn" style="margin-top:8px;">Submit Report to SEVA Care</button>
        </form>
      `
    },
    "become-provider": {
      title: "Join the SEVA Verified Provider Network",
      body: `
        <p style="margin-bottom:16px; color:#4b5563;">Grow your trade business in Phnom Penh with direct job dispatch, weekly payouts, and verified customer bookings:</p>
        <form class="sv-form" onsubmit="event.preventDefault(); this.innerHTML = '<div class=\\'sv-form-success\\'>Application received! Our onboarding team will call you within 24 hours to schedule your identity verification and app setup.</div>';">
          <div>
            <label class="sv-form-label">Your Full Name (or Company)</label>
            <input type="text" placeholder="e.g. Dara Chhorn" required class="sv-form-input">
          </div>
          <div>
            <label class="sv-form-label">Phone Number (Telegram)</label>
            <input type="tel" placeholder="e.g. 012 345 678" required class="sv-form-input">
          </div>
          <div>
            <label class="sv-form-label">Service Trade</label>
            <select class="sv-form-input" style="background:#fff;">
              <option>Air Conditioning & Refrigeration</option>
              <option>Electrical & Wiring</option>
              <option>Plumbing & Water Systems</option>
              <option>Automotive & Bike Repair</option>
              <option>Home & Office Deep Cleaning</option>
              <option>Appliance Repair</option>
            </select>
          </div>
          <div>
            <label class="sv-form-label">Primary Operating Khan (Phnom Penh)</label>
            <input type="text" placeholder="e.g. Chamkarmon, Toul Kork, Daun Penh" required class="sv-form-input">
          </div>
          <button type="submit" class="sv-btn" style="margin-top:8px;">Submit Provider Application</button>
        </form>
      `
    },
    "delete-data": {
      title: "Request Account & Data Deletion",
      body: `
        <p style="margin-bottom:16px; color:#4b5563;">In accordance with your privacy rights, you can request permanent deletion of your profile, chats, and records from SEVA:</p>
        <form class="sv-form" onsubmit="event.preventDefault(); this.innerHTML = '<div class=\\'sv-form-success\\'>Your data erasure request has been registered. An SMS confirmation with a verification code has been dispatched. Accounts are purged within 7 business days.</div>';">
          <div>
            <label class="sv-form-label">Registered Phone Number</label>
            <input type="tel" placeholder="e.g. 012 345 678" required class="sv-form-input">
          </div>
          <div>
            <label class="sv-form-label">Reason (Optional)</label>
            <select class="sv-form-input" style="background:#fff;">
              <option>No longer using the service</option>
              <option>Privacy concerns</option>
              <option>Switching phone number</option>
              <option>Other</option>
            </select>
          </div>
          <button type="submit" class="sv-btn" style="background:#dc2626; margin-top:8px;">Confirm Data Deletion Request</button>
        </form>
      `
    }
  };

  Object.entries(ACTION_MODALS).forEach(([action, config]) => {
    document.querySelectorAll(`[data-action='${action}']`).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(config.title, config.body);
      });
    });
  });

  /* ---------- 5. Navbar & Scroll-Spy & Back to Top ---------- */
  const navbar = document.getElementById("sv-navbar");
  const burgerBtn = document.getElementById("sv-burger-btn");
  const navLinks = document.getElementById("sv-nav-links");
  const backToTopBtn = document.getElementById("sv-back-to-top");
  const navAnchors = document.querySelectorAll(".sv-links a[data-nav]");
  const sections = ["header", "description", "features", "screens", "download"];

  let isMenuOpen = false;

  function updateNavbar() {
    const y = window.scrollY;
    navbar?.classList.toggle("solid", y > 50 || isMenuOpen);
    backToTopBtn?.classList.toggle("show", y > 400);

    // Scroll-Spy
    let currentSection = "header";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) {
        currentSection = id;
      }
    }

    navAnchors.forEach((a) => {
      const match = a.getAttribute("data-nav") === currentSection && !a.classList.contains("sv-btn");
      a.classList.toggle("active", match);
    });
  }

  function setMenuOpen(open) {
    isMenuOpen = open;
    burgerBtn?.setAttribute("aria-expanded", String(open));
    navLinks?.classList.toggle("open", open);
    const iconPath = burgerBtn?.querySelector("svg path");
    if (iconPath) {
      iconPath.setAttribute("d", open ? "M18 6 6 18M6 6l12 12" : "M3 6h18M3 12h18M3 18h18");
    }
    updateNavbar();
  }

  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();

  burgerBtn?.addEventListener("click", () => setMenuOpen(!isMenuOpen));

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        if (isMenuOpen) setMenuOpen(false);

        if (targetEl.classList.contains("sv-accordion-item") && !targetEl.classList.contains("open")) {
          targetEl.classList.add("open");
          targetEl.querySelector(".sv-accordion-header")?.setAttribute("aria-expanded", "true");
        }

        const navHeight = 85;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    });
  });

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 6. Extra Dropdown Menu ---------- */
  if (dropBtn && extraDrop) {
    dropBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = extraDrop.classList.toggle("open");
      dropBtn.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("click", (e) => {
      if (!extraDrop.contains(e.target)) {
        extraDrop.classList.remove("open");
        dropBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 7. Description Tabs ---------- */
  const tabButtons = document.querySelectorAll(".sv-tabs button[data-tab]");
  const tabTitle = document.getElementById("sv-tab-title");
  const tabItemsList = document.getElementById("sv-tab-items");
  const tabPanel = document.getElementById("sv-tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabIdx = parseInt(btn.getAttribute("data-tab"), 10);
      const data = TAB_DATA[tabIdx];
      if (!data) return;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      if (tabPanel) {
        tabPanel.style.animation = "none";
        void tabPanel.offsetWidth;
        tabPanel.style.animation = "sv-fade 0.4s ease";
      }

      if (tabTitle) tabTitle.textContent = data.title;
      if (tabItemsList) {
        tabItemsList.innerHTML = data.items
          .map(
            (itemText) => `
            <li>
              <span class="sv-ic-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </span>
              ${itemText}
            </li>
          `
          )
          .join("");
      }
    });
  });

  /* ---------- 8. Screenshots Carousel ---------- */
  const carousel = document.getElementById("sv-carousel");
  const track = document.getElementById("sv-carousel-track");
  const prevBtn = document.getElementById("sv-carousel-prev");
  const nextBtn = document.getElementById("sv-carousel-next");
  const dotsContainer = document.getElementById("sv-carousel-dots");
  const slides = document.querySelectorAll(".sv-slide");
  const TOTAL_SLIDES = slides.length;

  let currentSlide = 0;
  let perView = 4;
  let isPaused = false;
  let autoplayInterval = null;

  function calcPerView() {
    const w = window.innerWidth;
    if (w >= 1200) return 4;
    if (w >= 900) return 3;
    if (w >= 600) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, TOTAL_SLIDES - perView);
  }

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      if (i === currentSlide) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlidePositions() {
    if (!track) return;
    const maxIdx = getMaxIndex();
    if (currentSlide > maxIdx) currentSlide = maxIdx;

    slides.forEach((s) => {
      s.style.flex = `0 0 ${100 / perView}%`;
    });

    const offset = (currentSlide * 100) / perView;
    track.style.transform = `translateX(-${offset}%)`;

    if (dotsContainer) {
      dotsContainer.querySelectorAll("button").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlide);
      });
    }
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    if (index > maxIdx) currentSlide = 0;
    else if (index < 0) currentSlide = maxIdx;
    else currentSlide = index;
    updateSlidePositions();
  }

  prevBtn?.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentSlide + 1));

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(() => {
      if (!isPaused) goToSlide(currentSlide + 1);
    }, 4000);
  }

  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  if (carousel) {
    carousel.addEventListener("mouseenter", () => { isPaused = true; });
    carousel.addEventListener("mouseleave", () => { isPaused = false; });
  }

  // Touch Swipe for Mobile
  const viewport = document.getElementById("sv-carousel-viewport");
  let touchStartX = null;

  if (viewport) {
    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      }
      touchStartX = null;
    }, { passive: true });
  }

  window.addEventListener("resize", () => {
    const newPerView = calcPerView();
    if (newPerView !== perView) {
      perView = newPerView;
      renderDots();
      updateSlidePositions();
    }
  });

  if (slides.length > 0) {
    perView = calcPerView();
    renderDots();
    updateSlidePositions();
    startAutoplay();
  }

  /* ---------- 9. Lightbox for Screenshots ---------- */
  function openLightbox(index) {
    if (!lightboxOverlay || !lightboxPhoneWrapper) return;
    const num = String(index + 1).padStart(2, "0");
    lightboxPhoneWrapper.innerHTML = `
      <div class="sv-phone" role="img" aria-label="Screenshot ${index + 1}">
        <div class="sv-screen">
          <img src="assets/images/${num}.jpg" alt="Screenshot ${index + 1}" class="sv-screen-img">
        </div>
      </div>
    `;
    if (lightboxCaption) {
      lightboxCaption.textContent = `Screen ${num}`;
    }
    lightboxOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxOverlay) return;
    lightboxOverlay.classList.remove("active");
    if (!infoOverlay || !infoOverlay.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  }

  slides.forEach((slide) => {
    slide.addEventListener("click", () => {
      const idx = parseInt(slide.getAttribute("data-screen-index"), 10);
      openLightbox(idx);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxOverlay?.addEventListener("click", (e) => {
    if (e.target === lightboxOverlay) closeLightbox();
  });

  // Escape key closes modals and lightbox
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
      if (extraDrop && dropBtn) {
        extraDrop.classList.remove("open");
        dropBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  /* ---------- 10. Stats Animated Count-up ---------- */
  const statsSection = document.getElementById("sv-stats-section");
  const statNumbers = document.querySelectorAll(".sv-stat-num");
  let statsTriggered = false;

  if (statsSection && statNumbers.length > 0 && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsTriggered) {
          statsTriggered = true;
          statsObserver.disconnect();

          const duration = 1600;
          const startTime = performance.now();

          const configs = Array.from(statNumbers).map((el) => {
            const min = parseInt(el.getAttribute("data-min"), 10);
            const max = parseInt(el.getAttribute("data-max"), 10);
            const target = parseInt(el.getAttribute("data-target"), 10);
            const suffix = el.getAttribute("data-suffix") || "";
            const format = el.getAttribute("data-format") || "{min} - {max}";

            if (!isNaN(min) && !isNaN(max)) {
              return { type: "range", min, max, format, suffix };
            }
            if (!isNaN(target)) {
              return { type: "single", target, suffix };
            }
            return { type: "static" };
          });

          function step(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);

            statNumbers.forEach((el, i) => {
              const cfg = configs[i];
              if (!cfg || cfg.type === "static") return;

              if (cfg.type === "range") {
                const curMin = Math.round(cfg.min * ease);
                const curMax = Math.round(cfg.max * ease);
                const text = cfg.format
                  .replace("{min}", curMin.toLocaleString())
                  .replace("{max}", curMax.toLocaleString());
                el.textContent = `${text}${cfg.suffix}`;
              } else if (cfg.type === "single") {
                const curVal = Math.round(cfg.target * ease);
                el.textContent = `${curVal.toLocaleString()}${cfg.suffix}`;
              }
            });

            if (progress < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  /* ---------- 11. Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll(".sv-reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- 12. Terms Accordions & Expand/Collapse All ---------- */
  const accordionItems = document.querySelectorAll(".sv-accordion-item");
  accordionItems.forEach((item) => {
    const header = item.querySelector(".sv-accordion-header");
    header?.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      header.setAttribute("aria-expanded", String(isOpen));
    });
  });

  const toggleAllBtn = document.getElementById("sv-toggle-accordions");
  if (toggleAllBtn) {
    let allExpanded = false;
    toggleAllBtn.addEventListener("click", () => {
      allExpanded = !allExpanded;
      accordionItems.forEach((item) => {
        item.classList.toggle("open", allExpanded);
        item.querySelector(".sv-accordion-header")?.setAttribute("aria-expanded", String(allExpanded));
      });
      toggleAllBtn.textContent = allExpanded ? "Collapse all" : "Expand all";
    });
  }

  /* ---------- 13. Terms Audience Tabs (All / Customers / Providers) ---------- */
  const audienceTabs = document.querySelectorAll(".sv-audience-tab");
  if (audienceTabs.length > 0) {
    audienceTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        audienceTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const role = tab.getAttribute("data-role");

        accordionItems.forEach((item) => {
          const itemRole = item.getAttribute("data-role");
          const match = role === "all" || !itemRole || itemRole === "all" || itemRole === role;
          item.style.display = match ? "" : "none";
          if (match && role !== "all") {
            item.classList.add("open");
          }
        });
      });
    });
  }

  /* ---------- 14. Toast Notification Helper ---------- */
  let toastEl = document.getElementById("sv-toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "sv-toast";
    toastEl.className = "sv-toast";
    document.body.appendChild(toastEl);
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  }
});
