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
        "Placeholder text. By using SEVA you agree to book services in good faith, pay the agreed deposit, and communicate respectfully with providers.",
        "Full terms will be published here."
      ]
    },
    privacy: {
      title: "Privacy Policy",
      body: [
        "Placeholder text. SEVA only collects the information needed to complete your bookings and never sells your personal data.",
        "The full privacy policy will be published here."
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

  /* ---------- 2. Navbar & Scroll-Spy & Back to Top ---------- */
  const navbar = document.getElementById("sv-navbar");
  const burgerBtn = document.getElementById("sv-burger-btn");
  const navLinks = document.getElementById("sv-nav-links");
  const backToTopBtn = document.getElementById("sv-back-to-top");
  const navAnchors = document.querySelectorAll('.sv-links a[data-nav]');
  const sections = ["header", "description", "features", "screens", "download"];

  let isMenuOpen = false;

  function updateNavbar() {
    const y = window.scrollY;
    const shouldBeSolid = y > 50 || isMenuOpen;
    navbar.classList.toggle("solid", shouldBeSolid);

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", y > 400);
    }

    // Scroll-Spy
    let currentSection = "header";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) {
        currentSection = id;
      }
    }

    navAnchors.forEach((a) => {
      const target = a.getAttribute("data-nav");
      if (target === currentSection && !a.classList.contains("sv-btn")) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", updateNavbar, { passive: true });
  updateNavbar();

  // Mobile menu toggle
  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", () => {
      isMenuOpen = !isMenuOpen;
      burgerBtn.setAttribute("aria-expanded", String(isMenuOpen));
      navLinks.classList.toggle("open", isMenuOpen);
      updateNavbar();

      const iconPath = burgerBtn.querySelector("svg path");
      if (iconPath) {
        iconPath.setAttribute(
          "d",
          isMenuOpen ? "M18 6 6 18M6 6l12 12" : "M3 6h18M3 12h18M3 18h18"
        );
      }
    });
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        if (isMenuOpen && navLinks && burgerBtn) {
          isMenuOpen = false;
          burgerBtn.setAttribute("aria-expanded", "false");
          navLinks.classList.remove("open");
          const iconPath = burgerBtn.querySelector("svg path");
          if (iconPath) iconPath.setAttribute("d", "M3 6h18M3 12h18M3 18h18");
          updateNavbar();
        }

        const navHeight = 70;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetTop,
          behavior: "smooth"
        });
      }
    });
  });

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 3. Extra Dropdown Menu ---------- */
  const extraDrop = document.getElementById("sv-extra-drop");
  const dropBtn = document.getElementById("sv-drop-btn");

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

  /* ---------- 4. Modals (Mission, Terms, Privacy) ---------- */
  const infoOverlay = document.getElementById("sv-info-modal-overlay");
  const modalTitle = document.getElementById("sv-modal-title");
  const modalBody = document.getElementById("sv-modal-body");
  const modalClose = document.getElementById("sv-modal-close");

  function openInfoModal(key) {
    const data = MODAL_DATA[key];
    if (!data || !infoOverlay) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = "";
    data.body.forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      modalBody.appendChild(p);
    });

    infoOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    if (extraDrop && dropBtn) {
      extraDrop.classList.remove("open");
      dropBtn.setAttribute("aria-expanded", "false");
    }
  }

  function closeInfoModal() {
    if (!infoOverlay) return;
    infoOverlay.classList.remove("active");
    if (!lightboxOverlay || !lightboxOverlay.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".sv-modal-trigger").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalKey = btn.getAttribute("data-modal");
      if (modalKey) openInfoModal(modalKey);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeInfoModal);
  }

  if (infoOverlay) {
    infoOverlay.addEventListener("click", (e) => {
      if (e.target === infoOverlay) {
        closeInfoModal();
      }
    });
  }

  /* ---------- 5. Description Tabs ---------- */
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
        // Trigger reflow to restart animation
        void tabPanel.offsetWidth;
        tabPanel.style.animation = "sv-fade 0.4s ease";
      }

      if (tabTitle) tabTitle.textContent = data.title;
      if (tabItemsList) {
        tabItemsList.innerHTML = "";
        data.items.forEach((itemText) => {
          const li = document.createElement("li");
          li.innerHTML = `
            <span class="sv-ic-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            </span>
            ${itemText}
          `;
          tabItemsList.appendChild(li);
        });
      }
    });
  });

  /* ---------- 6. Screenshots Carousel ---------- */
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
    if (w >= 1024) return 4;
    if (w >= 768) return 2;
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
      dot.addEventListener("click", () => {
        goToSlide(i);
      });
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
      const dots = dotsContainer.querySelectorAll("button");
      dots.forEach((dot, idx) => {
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

  function nextSlide() {
    const maxIdx = getMaxIndex();
    goToSlide(currentSlide >= maxIdx ? 0 : currentSlide + 1);
  }

  function prevSlide() {
    const maxIdx = getMaxIndex();
    goToSlide(currentSlide <= 0 ? maxIdx : currentSlide - 1);
  }

  if (prevBtn) prevBtn.addEventListener("click", prevSlide);
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(() => {
      if (!isPaused) nextSlide();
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
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
      touchStartX = null;
    }, { passive: true });
  }

  function handleResize() {
    const newPerView = calcPerView();
    if (newPerView !== perView) {
      perView = newPerView;
      renderDots();
      updateSlidePositions();
    }
  }

  window.addEventListener("resize", handleResize);

  // Initialize Carousel
  perView = calcPerView();
  renderDots();
  updateSlidePositions();
  startAutoplay();

  /* ---------- 7. Lightbox for Screenshots ---------- */
  const lightboxOverlay = document.getElementById("sv-lightbox-overlay");
  const lightboxPhoneWrapper = document.getElementById("sv-lightbox-phone-wrapper");
  const lightboxCaption = document.getElementById("sv-lightbox-caption");
  const lightboxClose = document.getElementById("sv-lightbox-close");

  const SCREEN_IMAGES = [
    "images/01.jpg",
    "images/02.jpg",
    "images/03.jpg",
    "images/04.jpg",
    "images/05.jpg",
    "images/06.jpg",
    "images/07.jpg",
    "images/08.jpg",
    "images/09.jpg",
    "images/10.jpg"
  ];

  function openLightbox(index) {
    if (!lightboxOverlay || !lightboxPhoneWrapper) return;
    const imgSrc = SCREEN_IMAGES[index] || `images/${String(index + 1).padStart(2, "0")}.jpg`;
    lightboxPhoneWrapper.innerHTML = `
      <div class="sv-phone" role="img" aria-label="Screenshot ${index + 1}">
        <div class="sv-screen">
          <img src="${imgSrc}" alt="Screenshot ${index + 1}" class="sv-screen-img">
        </div>
      </div>
    `;
    if (lightboxCaption) {
      lightboxCaption.textContent = `Screen ${String(index + 1).padStart(2, "0")}`;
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

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxOverlay) {
    lightboxOverlay.addEventListener("click", (e) => {
      if (e.target === lightboxOverlay) {
        closeLightbox();
      }
    });
  }

  // Escape key closes modals and lightbox
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeInfoModal();
      closeLightbox();
      if (extraDrop && dropBtn) {
        extraDrop.classList.remove("open");
        dropBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  /* ---------- 8. Stats Animated Count-up ---------- */
  const statsSection = document.getElementById("sv-stats-section");
  const statNumbers = document.querySelectorAll(".sv-stat-num");
  let statsTriggered = false;

  if (statsSection && statNumbers.length > 0 && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !statsTriggered) {
          statsTriggered = true;
          statsObserver.disconnect();

          const duration = 1800;
          const startTime = performance.now();

          const targets = Array.from(statNumbers).map((el) =>
            parseInt(el.getAttribute("data-target"), 10)
          );

          function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Cubic ease-out: 1 - (1 - p)^3
            const ease = 1 - Math.pow(1 - progress, 3);

            statNumbers.forEach((el, i) => {
              const currentVal = Math.round(targets[i] * ease);
              el.textContent = `${currentVal.toLocaleString()}+`;
            });

            if (progress < 1) {
              requestAnimationFrame(step);
            }
          }

          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  /* ---------- 9. Scroll Reveal Animations ---------- */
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

  /* ---------- 10. Legal Pages: Table of Contents & Scroll-Spy ---------- */
  const tocLinks = document.querySelectorAll(".sv-toc-link");
  const tocSelect = document.getElementById("sv-toc-select");
  const legalSections = Array.from(document.querySelectorAll(".sv-legal-content section[id], .sv-legal-content div[id]"));

  function updateLegalTOC() {
    if (legalSections.length === 0) return;
    let currentId = legalSections[0].id;
    for (const sec of legalSections) {
      if (sec.getBoundingClientRect().top <= 140) {
        currentId = sec.id;
      }
    }
    tocLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentId}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
    if (tocSelect) {
      tocSelect.value = `#${currentId}`;
    }
  }

  if (legalSections.length > 0) {
    window.addEventListener("scroll", updateLegalTOC, { passive: true });
    updateLegalTOC();
  }

  if (tocSelect) {
    tocSelect.addEventListener("change", (e) => {
      const targetId = e.target.value;
      if (targetId && targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          const top = targetEl.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    });
  }

  /* ---------- 11. Terms Accordions & Expand/Collapse All ---------- */
  const accordionItems = document.querySelectorAll(".sv-accordion-item");
  accordionItems.forEach((item) => {
    const header = item.querySelector(".sv-accordion-header");
    if (header) {
      header.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        item.classList.toggle("open", !isOpen);
        header.setAttribute("aria-expanded", String(!isOpen));
      });
    }
  });

  const toggleAllBtn = document.getElementById("sv-toggle-accordions");
  if (toggleAllBtn) {
    let allExpanded = false;
    toggleAllBtn.addEventListener("click", () => {
      allExpanded = !allExpanded;
      accordionItems.forEach((item) => {
        item.classList.toggle("open", allExpanded);
        const header = item.querySelector(".sv-accordion-header");
        if (header) {
          header.setAttribute("aria-expanded", String(allExpanded));
        }
      });
      toggleAllBtn.textContent = allExpanded ? "Collapse all" : "Expand all";
    });
  }

  /* ---------- 12. Terms Audience Tabs (All / Customers / Providers) ---------- */
  const audienceTabs = document.querySelectorAll(".sv-audience-tab");
  if (audienceTabs.length > 0) {
    audienceTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        audienceTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const role = tab.getAttribute("data-role");

        accordionItems.forEach((item) => {
          const itemRole = item.getAttribute("data-role");
          if (role === "all" || !itemRole || itemRole === "all" || itemRole === role) {
            item.style.display = "";
            if (role !== "all") {
              item.classList.add("open");
            }
          } else {
            item.style.display = "none";
          }
        });
      });
    });
  }

  /* ---------- 13. Toast Notification Helper ---------- */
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

  /* ---------- 14. Cookie Preferences Save ---------- */
  const saveCookieBtn = document.getElementById("sv-save-cookies");
  if (saveCookieBtn) {
    saveCookieBtn.addEventListener("click", () => {
      const analyticsChecked = document.getElementById("sv-cookie-analytics")?.checked;
      try {
        localStorage.setItem("seva_cookie_analytics", analyticsChecked ? "true" : "false");
      } catch (e) {}
      showToast("Cookie preferences saved successfully!");
    });
  }

  /* ---------- 15. Interactive Action Modals ---------- */
  document.querySelectorAll("[data-action='report-dispute']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalOverlay = document.getElementById("sv-info-modal-overlay");
      const modalTitle = document.getElementById("sv-modal-title");
      const modalBody = document.getElementById("sv-modal-body");
      if (modalOverlay && modalTitle && modalBody) {
        modalTitle.textContent = "Report a Service Problem";
        modalBody.innerHTML = `
          <p style="margin-bottom: 16px; color: #4b5563;">Our customer support and dispute mediation team responds within 24 to 48 hours. Please provide your booking details:</p>
          <form id="sv-dispute-form" style="display:flex; flex-direction:column; gap:12px;" onsubmit="event.preventDefault(); this.innerHTML = '<div style=\\'background:rgba(13,150,104,0.1); color:#0d9668; padding:16px; border-radius:10px; font-weight:600; text-align:center;\\'>Thank you. Your dispute ticket has been created (#DISP-2026-849). Our mediation team will contact you and your provider directly.</div>';">
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Booking / Order ID</label>
              <input type="text" placeholder="e.g. SEVA-7962" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Your Phone Number</label>
              <input type="tel" placeholder="e.g. 012 345 678" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Issue Description</label>
              <textarea rows="3" placeholder="Explain what occurred and what resolution you are requesting..." required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;"></textarea>
            </div>
            <button type="submit" class="sv-btn" style="margin-top:8px;">Submit Report to SEVA Care</button>
          </form>
        `;
        modalOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  document.querySelectorAll("[data-action='delete-data']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalOverlay = document.getElementById("sv-info-modal-overlay");
      const modalTitle = document.getElementById("sv-modal-title");
      const modalBody = document.getElementById("sv-modal-body");
      if (modalOverlay && modalTitle && modalBody) {
        modalTitle.textContent = "Request Account & Data Deletion";
        modalBody.innerHTML = `
          <p style="margin-bottom: 16px; color: #4b5563;">In accordance with your privacy rights, you can request permanent deletion of your profile, chats, and records from SEVA:</p>
          <form id="sv-deletion-form" style="display:flex; flex-direction:column; gap:12px;" onsubmit="event.preventDefault(); this.innerHTML = '<div style=\\'background:rgba(13,150,104,0.1); color:#0d9668; padding:16px; border-radius:10px; font-weight:600; text-align:center;\\'>Your data erasure request has been registered. An SMS confirmation with a verification code has been dispatched. Accounts are purged within 7 business days.</div>';">
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Registered Phone Number</label>
              <input type="tel" placeholder="e.g. 012 345 678" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Reason (Optional)</label>
              <select style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit; background:#fff;">
                <option>No longer using the service</option>
                <option>Privacy concerns</option>
                <option>Switching phone number</option>
                <option>Other</option>
              </select>
            </div>
            <button type="submit" class="sv-btn" style="background:#dc2626; margin-top:8px;">Confirm Data Deletion Request</button>
          </form>
        `;
        modalOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });

  document.querySelectorAll("[data-action='become-provider']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const modalOverlay = document.getElementById("sv-info-modal-overlay");
      const modalTitle = document.getElementById("sv-modal-title");
      const modalBody = document.getElementById("sv-modal-body");
      if (modalOverlay && modalTitle && modalBody) {
        modalTitle.textContent = "Join the SEVA Verified Provider Network";
        modalBody.innerHTML = `
          <p style="margin-bottom: 16px; color: #4b5563;">Grow your trade business in Phnom Penh with direct job dispatch, weekly payouts, and verified customer bookings:</p>
          <form style="display:flex; flex-direction:column; gap:12px;" onsubmit="event.preventDefault(); this.innerHTML = '<div style=\\'background:rgba(13,150,104,0.1); color:#0d9668; padding:16px; border-radius:10px; font-weight:600; text-align:center;\\'>Application received! Our onboarding team will call you within 24 hours to schedule your identity verification and app setup.</div>';">
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Your Full Name (or Company)</label>
              <input type="text" placeholder="e.g. Dara Chhorn" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Phone Number (Telegram)</label>
              <input type="tel" placeholder="e.g. 012 345 678" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Service Trade</label>
              <select style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit; background:#fff;">
                <option>Air Conditioning & Refrigeration</option>
                <option>Electrical & Wiring</option>
                <option>Plumbing & Water Systems</option>
                <option>Automotive & Bike Repair</option>
                <option>Home & Office Deep Cleaning</option>
                <option>Appliance Repair</option>
              </select>
            </div>
            <div>
              <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:4px; color:#2c3f96;">Primary Operating Khan (Phnom Penh)</label>
              <input type="text" placeholder="e.g. Chamkarmon, Toul Kork, Daun Penh" required style="width:100%; padding:10px 14px; border:1px solid #cbd5e1; border-radius:8px; font-family:inherit;">
            </div>
            <button type="submit" class="sv-btn" style="margin-top:8px;">Submit Provider Application</button>
          </form>
        `;
        modalOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
      }
    });
  });
});
