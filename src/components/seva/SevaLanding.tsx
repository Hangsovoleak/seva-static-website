import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- Data ---------- */
const BRAND = "SEVA";
const TAGLINE = "One Tap Trusted Direct Booking.";
const APP_STORE = "#";
const GOOGLE_PLAY = "#";

const NAV = [
  { id: "description", label: "Description" },
  { id: "features", label: "Features" },
  { id: "screens", label: "Screens" },
];

type ModalKey = "mission" | "terms" | "privacy";
const MODALS: Record<ModalKey, { title: string; body: string[] }> = {
  mission: {
    title: "Mission & Vision",
    body: [
      "Mission: make booking a trusted service provider as simple as one tap, with fair prices and protected payments.",
      "Vision: become the most reliable direct-booking platform for everyday services.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      "Placeholder text. By using SEVA you agree to book services in good faith, pay the agreed deposit, and communicate respectfully with providers.",
      "Full terms will be published here.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Placeholder text. SEVA only collects the information needed to complete your bookings and never sells your personal data.",
      "The full privacy policy will be published here.",
    ],
  },
};

const BADGES = [
  "Pricing Transparency",
  "Simple Request Flow",
  "Safe & Reliable",
  "Tracking Order",
  "24 Hours Customer Service",
];

const TABS = [
  {
    key: "Schedule",
    title: "Book whenever it suits you",
    items: [
      "Easy booking 7 days a week",
      "Direct chat with your provider",
      "Request accepted once the deposit is confirmed",
    ],
  },
  {
    key: "Tracking",
    title: "Always know where your order stands",
    items: [
      "24h reminder from our support team",
      "Automatic status updates",
      "Easy view of pending, active and completed orders",
    ],
  },
  {
    key: "Payment",
    title: "Pay safely, release when satisfied",
    items: [
      "Pay only a minimum deposit",
      "Your deposit stays safe until you release it",
      "Secure payment gateway",
    ],
  },
];

const FEATURES = [
  { t: "Schedule booking", d: "Pick a date and time that works for you, any day of the week.", i: "calendar" },
  { t: "Service integrity", d: "Clear pricing and honest providers, with no hidden surprises.", i: "shield" },
  { t: "24H Customer Service Specialist", d: "Real people ready to help you around the clock.", i: "headset" },
  { t: "Easy request flow", d: "Describe what you need and send a request in seconds.", i: "tap" },
  { t: "Certified vendor", d: "Every provider is checked and verified before joining.", i: "badge" },
  { t: "Real-Time chat", d: "Talk directly with your provider before and during the job.", i: "chat" },
];

const STATS = [
  { n: 150, l: "Vendors" },
  { n: 2500, l: "Issues Solved" },
  { n: 20, l: "Services" },
  { n: 1200, l: "Good Reviews" },
  { n: 300, l: "Orders per week" },
];

/* ---------- Icons (inline SVG) ---------- */
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "check": return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
    case "calendar": return <svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
    case "shield": return <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
    case "headset": return <svg {...p}><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" /></svg>;
    case "tap": return <svg {...p}><path d="M9 11V5a2 2 0 1 1 4 0v6" /><path d="M13 11h4a2 2 0 0 1 2 2v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-4a2 2 0 0 1 3-2l2 2" /></svg>;
    case "badge": return <svg {...p}><circle cx="12" cy="8" r="6" /><path d="M8.2 13.4 7 22l5-3 5 3-1.2-8.6" /></svg>;
    case "chat": return <svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
    case "pin": return <svg {...p}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "mail": return <svg {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>;
    case "phone": return <svg {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>;
    case "left": return <svg {...p}><path d="m15 18-6-6 6-6" /></svg>;
    case "right": return <svg {...p}><path d="m9 18 6-6-6-6" /></svg>;
    case "up": return <svg {...p}><path d="m18 15-6-6-6 6" /></svg>;
    case "x": return <svg {...p}><path d="M18 6 6 18M6 6l12 12" /></svg>;
    case "menu": return <svg {...p}><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
    case "down": return <svg {...p}><path d="m6 9 6 6 6-6" /></svg>;
    default: return null;
  }
}

function Logo() {
  return (
    <span className="sv-logo">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <rect width="34" height="34" rx="10" fill="var(--accent)" />
        <path d="M11 19.5c1.2 1.6 3.3 2.5 6 2.5 3 0 5-1.3 5-3.4 0-4.6-10-2.4-10-6.8 0-1.9 1.9-3.3 4.8-3.3 2.2 0 4 .7 5 2" stroke="var(--white)" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
      {BRAND}
    </span>
  );
}

function StoreButtons() {
  return (
    <div className="sv-stores">
      <a className="sv-store" href={APP_STORE} aria-label="Download on the App Store">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8s2.3-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z" /></svg>
        <span><small>Download on the</small>App Store</span>
      </a>
      <a className="sv-store" href={GOOGLE_PLAY} aria-label="Get it on Google Play">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1zm11.3 11.3 2.4 2.4-11 6.3 8.6-8.7zm3.6-3.6 2.9 1.7c.8.5.8 1.6 0 2.1l-2.9 1.7-2.6-2.6 2.6-2.9zM6.3 2.2l11 6.3-2.4 2.4-8.6-8.7z" /></svg>
        <span><small>Get it on</small>Google Play</span>
      </a>
    </div>
  );
}

/* Phone mockup placeholder — swap the .sv-screen contents for a real <img> screenshot later */
function Phone({ variant = 0, className = "", label }: { variant?: number; className?: string; label?: string }) {
  return (
    <div className={`sv-phone ${className}`} role="img" aria-label={label ?? `${BRAND} app screen preview`}>
      {/* Real image can be swapped in here: <img src="screen.png" alt="..."> inside .sv-screen */}
      <div className={`sv-screen sv-g${variant % 5}`}>
        <div className="sv-notch" />
        <div className="sv-ui-bar" />
        <div className="sv-ui-card big" />
        <div className="sv-ui-row"><div className="sv-ui-card" /><div className="sv-ui-card" /></div>
        <div className="sv-ui-line" /><div className="sv-ui-line short" />
        <div className="sv-ui-btn" />
      </div>
    </div>
  );
}

function Shapes() {
  return (
    <div className="sv-shapes" aria-hidden="true">
      <span className="sv-shape c1" /><span className="sv-shape c2" /><span className="sv-shape c3" />
      <span className="sv-shape c4" /><span className="sv-shape d1" />
    </div>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`sv-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------- Main ---------- */
export function SevaLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("header");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const [modal, setModal] = useState<ModalKey | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Navbar style, scroll-spy, back-to-top
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setShowTop(y > 400);
      let cur = "header";
      for (const id of ["header", "description", "features", "screens", "download"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".sv-reveal") ?? [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Esc closes overlays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setModal(null); setLightbox(null); setDropOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
  };
  const openModal = (k: ModalKey) => (e: React.MouseEvent) => { e.preventDefault(); setModal(k); setDropOpen(false); setMenuOpen(false); };

  return (
    <div className="seva" ref={rootRef}>
      {/* 1. Navbar */}
      <header className={`sv-nav ${scrolled || menuOpen ? "solid" : ""}`}>
        <div className="sv-container sv-nav-inner">
          <a href="#header" onClick={go("header")} aria-label={`${BRAND} home`}><Logo /></a>
          <button className="sv-burger" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
            <Icon name={menuOpen ? "x" : "menu"} size={26} />
          </button>
          <nav className={`sv-links ${menuOpen ? "open" : ""}`} aria-label="Main">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? "active" : ""}>{n.label}</a>
            ))}
            <div className={`sv-drop ${dropOpen ? "open" : ""}`} onMouseEnter={() => setDropOpen(true)} onMouseLeave={() => setDropOpen(false)}>
              <button aria-haspopup="true" aria-expanded={dropOpen} onClick={() => setDropOpen((v) => !v)}>Extra <Icon name="down" size={16} /></button>
              <div className="sv-drop-menu">
                <a href="#" onClick={openModal("mission")}>Mission & Vision</a>
                <a href="#" onClick={openModal("terms")}>Terms & Conditions</a>
                <a href="#" onClick={openModal("privacy")}>Privacy Policy</a>
              </div>
            </div>
            <a href="#download" onClick={go("download")} className="sv-btn sv-btn-sm">DOWNLOAD</a>
          </nav>
        </div>
      </header>

      {/* 2. Hero */}
      <section id="header" className="sv-hero">
        <Shapes />
        <div className="sv-container sv-hero-grid">
          <div className="sv-hero-text">
            <h1>{BRAND}: <span className="hl">Trusted</span> services, one tap away</h1>
            <p>{TAGLINE} Find verified providers, book directly and pay safely — all in one app.</p>
            <StoreButtons />
          </div>
          <div className="sv-hero-visual">
            <Phone variant={0} className="tilt float" />
            {BADGES.map((b, i) => (
              <span key={b} className={`sv-badge b${i}`} style={{ animationDelay: `${i * 0.6}s` }}>
                <span className="sv-badge-ic"><Icon name="check" size={14} /></span>{b}
              </span>
            ))}
          </div>
        </div>
        <svg className="sv-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V40c240 60 480 80 720 60s480-80 720-60v80z" fill="var(--white)" /></svg>
      </section>

      {/* 3. Description */}
      <section id="description" className="sv-section">
        <div className="sv-container sv-two">
          <Reveal className="sv-center"><Phone variant={1} /></Reveal>
          <Reveal delay={100}>
            <h2>Save the hassle and request service here</h2>
            <p>{BRAND} connects you directly with trusted local service providers. No middlemen, no guesswork — just tap, book, and get it done.</p>
            <ul className="sv-check">
              {["Browse providers near you", "Pay only a deposit after confirmation", "Certified and verified providers"].map((t) => (
                <li key={t}><span className="sv-ic-sm"><Icon name="check" size={14} /></span>{t}</li>
              ))}
            </ul>
            <div className="sv-tabs" role="tablist">
              {TABS.map((t, i) => (
                <button key={t.key} role="tab" aria-selected={tab === i} className={tab === i ? "active" : ""} onClick={() => setTab(i)}>{t.key}</button>
              ))}
            </div>
            <div className="sv-tab-panel" key={tab} role="tabpanel">
              <strong>{TABS[tab].title}</strong>
              <ul className="sv-check">
                {TABS[tab].items.map((t) => (<li key={t}><span className="sv-ic-sm"><Icon name="check" size={14} /></span>{t}</li>))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Features */}
      <section id="features" className="sv-section tint">
        <div className="sv-container">
          <Reveal className="sv-head">
            <h2>Why choose us</h2>
            <p>Everything you need to book with confidence.</p>
            <span className="sv-divider" />
          </Reveal>
          <div className="sv-feat-grid">
            <div className="sv-feat-col">
              {FEATURES.slice(0, 3).map((f, i) => <FeatureCard key={f.t} f={f} delay={i * 120} />)}
            </div>
            <Reveal className="sv-center sv-feat-phone"><Phone variant={2} /></Reveal>
            <div className="sv-feat-col">
              {FEATURES.slice(3).map((f, i) => <FeatureCard key={f.t} f={f} delay={i * 120} />)}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Screens */}
      <section id="screens" className="sv-section">
        <div className="sv-container">
          <Reveal className="sv-head"><h2>App screenshots</h2><span className="sv-divider" /></Reveal>
          <Carousel onOpen={setLightbox} />
        </div>
      </section>

      {/* 6. Stats */}
      <Stats />

      {/* 7. Download */}
      <section id="download" className="sv-download">
        <Shapes />
        <div className="sv-container sv-two">
          <Reveal>
            <h2>Don't waste your time finding services anymore. Download now!</h2>
            <p>Join thousands of customers booking trusted providers with {BRAND}. It's free to download.</p>
            <StoreButtons />
          </Reveal>
          <Reveal className="sv-center" delay={100}><Phone variant={3} className="float" /></Reveal>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="sv-footer">
        <div className="sv-container sv-foot-grid">
          <div>
            <h3>About Us</h3>
            <p>{BRAND} is a direct-booking platform that connects customers with verified service providers. Transparent pricing, safe deposits and real support, every day.</p>
          </div>
          <div>
            <h3>Contact Info</h3>
            <ul className="sv-contact">
              <li><Icon name="pin" size={16} />[ADDRESS]</li>
              <li><Icon name="mail" size={16} /><a href="mailto:hello@seva.app">hello@seva.app</a></li>
              <li><Icon name="phone" size={16} /><a href="tel:+000000000">+000 000 000</a></li>
            </ul>
          </div>
          <div>
            <h3>More information</h3>
            <ul className="sv-contact">
              <li><a href="#" onClick={openModal("mission")}>Mission & Vision</a></li>
              <li><a href="#" onClick={openModal("terms")}>Terms & Conditions</a></li>
              <li><a href="#" onClick={openModal("privacy")}>Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="sv-container sv-foot-bottom">
          <div className="sv-social">
            <a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z" /></svg></a>
            <a href="#" aria-label="Telegram"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 3.5 2.6 10.8c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.1-1.3zM9 13.6l9.3-5.9-7.5 7-.3 3.2z" /></svg></a>
            <a href="#" aria-label="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.4 2.2 1.9 3.6 4 3.8v3.3a7.4 7.4 0 0 1-4-1.3v6.3a5.9 5.9 0 1 1-5.9-5.9h.6v3.4a2.6 2.6 0 1 0 2 2.5V3z" /></svg></a>
            <a href="#" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8zM9.7 15V9l5.8 3z" /></svg></a>
          </div>
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        </div>
      </footer>

      <button className={`sv-top ${showTop ? "show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Icon name="up" size={22} /></button>

      {modal && (
        <div className="sv-overlay" onClick={() => setModal(null)}>
          <div className="sv-modal" role="dialog" aria-modal="true" aria-labelledby="sv-modal-title" onClick={(e) => e.stopPropagation()}>
            <button className="sv-close" aria-label="Close" onClick={() => setModal(null)}><Icon name="x" /></button>
            <h3 id="sv-modal-title">{MODALS[modal].title}</h3>
            {MODALS[modal].body.map((b) => <p key={b}>{b}</p>)}
          </div>
        </div>
      )}

      {lightbox !== null && (
        <div className="sv-overlay dark" onClick={() => setLightbox(null)}>
          <button className="sv-close light" aria-label="Close" onClick={() => setLightbox(null)}><Icon name="x" size={26} /></button>
          <div onClick={(e) => e.stopPropagation()} className="sv-lightbox">
            <Phone variant={lightbox} label={`Screenshot ${lightbox + 1}`} />
            <p>Screen {lightbox + 1}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ f, delay }: { f: (typeof FEATURES)[number]; delay: number }) {
  return (
    <Reveal delay={delay} className="sv-card">
      <span className="sv-ic"><Icon name={f.i} size={22} /></span>
      <div><h3>{f.t}</h3><p>{f.d}</p></div>
    </Reveal>
  );
}

function Carousel({ onOpen }: { onOpen: (i: number) => void }) {
  const COUNT = 10;
  const [perView, setPerView] = useState(4);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const maxIdx = COUNT - perView;

  useEffect(() => {
    const calc = () => setPerView(window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);
  useEffect(() => { setIdx((i) => Math.min(i, maxIdx)); }, [maxIdx]);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i >= maxIdx ? 0 : i + 1)), 4000);
    return () => clearInterval(t);
  }, [paused, maxIdx]);

  const prev = () => setIdx((i) => (i <= 0 ? maxIdx : i - 1));
  const next = () => setIdx((i) => (i >= maxIdx ? 0 : i + 1));

  return (
    <div className="sv-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <button className="sv-arrow l" aria-label="Previous screen" onClick={prev}><Icon name="left" /></button>
      <div className="sv-viewport"
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
          touchX.current = null;
        }}>
        <div className="sv-track" style={{ transform: `translateX(-${(idx * 100) / perView}%)` }}>
          {Array.from({ length: COUNT }, (_, i) => (
            <button key={i} className="sv-slide" style={{ flex: `0 0 ${100 / perView}%` }} onClick={() => onOpen(i)} aria-label={`Open screenshot ${i + 1}`}>
              <Phone variant={i} className="sm" label={`Screenshot ${i + 1}`} />
              <span className="sv-cap">{String(i + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>
      <button className="sv-arrow r" aria-label="Next screen" onClick={next}><Icon name="right" /></button>
      <div className="sv-dots">
        {Array.from({ length: maxIdx + 1 }, (_, i) => (
          <button key={i} aria-label={`Go to slide ${i + 1}`} className={i === idx ? "active" : ""} onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  );
}

function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [vals, setVals] = useState(STATS.map(() => 0));
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1800, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        setVals(STATS.map((s) => Math.round(s.n * ease)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="sv-stats" ref={ref} aria-label="SEVA in numbers">
      <div className="sv-container sv-stats-grid">
        {STATS.map((s, i) => (
          <div key={s.l}><strong>{vals[i].toLocaleString()}+</strong><span>{s.l}</span></div>
        ))}
      </div>
    </section>
  );
}
