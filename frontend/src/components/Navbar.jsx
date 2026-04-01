// ================================================
//   LUMINA – Underwater Robotic Enhancement Suite
//   Navbar Component  (SolidJS)
// ================================================

import { createSignal, onMount, onCleanup } from "solid-js";
import "./navbar.css";

// ── Hexagon Logo SVG ──────────────────────────────
const LuminaIcon = () => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer hex ring */}
    <polygon
      points="20,2 35,10.5 35,29.5 20,38 5,29.5 5,10.5"
      stroke="#00f5ff"
      strokeWidth="1.2"
      fill="none"
      opacity="0.6"
    />
    {/* Inner hex filled */}
    <polygon
      points="20,8 30,13.5 30,26.5 20,32 10,26.5 10,13.5"
      fill="url(#hexGrad)"
      opacity="0.9"
    />
    {/* Core diamond */}
    <polygon
      points="20,13 25,20 20,27 15,20"
      fill="#00f5ff"
      opacity="0.95"
    />
    {/* Crosshair lines */}
    <line x1="20" y1="8"  x2="20" y2="13" stroke="#00f5ff" strokeWidth="1" opacity="0.5" />
    <line x1="20" y1="27" x2="20" y2="32" stroke="#00f5ff" strokeWidth="1" opacity="0.5" />
    <line x1="10" y1="13.5" x2="15" y2="20" stroke="#00f5ff" strokeWidth="1" opacity="0.3" />
    <line x1="25" y1="20" x2="30" y2="26.5" stroke="#00f5ff" strokeWidth="1" opacity="0.3" />
    {/* Gradient def */}
    <defs>
      <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%"   stopColor="#00425a" />
        <stop offset="100%" stopColor="#001a2e" />
      </linearGradient>
    </defs>
  </svg>
);

// ── Nav Link Item ─────────────────────────────────
const NavLink = (props) => (
  <li>
    <a href={props.href}>
      <span class="link-dot" />
      {props.label}
    </a>
  </li>
);

// ── Main Navbar ───────────────────────────────────
const Navbar = () => {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [scrolled, setScrolled]  = createSignal(false);

  const links = [
    { label: "Product", href: "#product" },
    { label: "Demo",    href: "#demo"    },
    { label: "About",   href: "#about"   },
  ];

  // Add scroll-aware class for extra shadow
  const handleScroll = () => setScrolled(window.scrollY > 20);

  onMount(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
  });

  onCleanup(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  const toggleMenu = () => setMenuOpen((v) => !v);

  return (
    <>
      {/* ── Main Nav Bar ── */}
      <nav
        class="lumina-nav"
        style={{ "box-shadow": scrolled() ? "0 4px 60px rgba(0,10,20,0.95), 0 0 100px rgba(0,60,90,0.2)" : undefined }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div class="lumina-nav__inner">

          {/* ── Logo ── */}
          <a class="lumina-logo" href="/" aria-label="Lumina Home">
            <div class="lumina-logo__icon">
              <LuminaIcon />
            </div>
            <div class="lumina-logo__wordmark">
              <span class="lumina-logo__name">
                LU<span>M</span>INA
              </span>
              <span class="lumina-logo__sub">Underwater Robotic Suite</span>
            </div>
          </a>

          {/* ── Desktop Links ── */}
          <ul class="lumina-nav__links" role="list">
            {links.map((link) => (
              <NavLink href={link.href} label={link.label} />
            ))}
          </ul>

          {/* ── Right Cluster ── */}
          <div class="lumina-nav__right">
            {/* Live system status */}
            <div class="lumina-nav__status" aria-label="System online">
              <span class="status-ping" />
              System Online
            </div>

            {/* CTA */}
            <a class="btn-launch" href="#launch" aria-label="Launch Lumina">
              Launch
              <span class="btn-launch__arrow" aria-hidden="true">→</span>
            </a>

            {/* Hamburger (mobile) */}
            <button
              class="lumina-nav__hamburger"
              onClick={toggleMenu}
              aria-label={menuOpen() ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen()}
            >
              <span
                style={{
                  transform: menuOpen() ? "rotate(45deg) translate(5px, 5px)" : "none",
                }}
              />
              <span style={{ opacity: menuOpen() ? "0" : "1" }} />
              <span
                style={{
                  transform: menuOpen() ? "rotate(-45deg) translate(5px, -5px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Dropdown Menu ── */}
      <div
        class={`lumina-nav__mobile${menuOpen() ? " open" : ""}`}
        role="menu"
        aria-hidden={!menuOpen()}
      >
        {links.map((link) => (
          <a
            href={link.href}
            role="menuitem"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#launch"
          role="menuitem"
          style={{
            color: "var(--cyan-core)",
            "border-left-color": "var(--cyan-core)",
            background: "rgba(0,245,255,0.06)",
            "margin-top": "8px",
          }}
          onClick={() => setMenuOpen(false)}
        >
          Launch →
        </a>
      </div>
    </>
  );
};

export default Navbar;