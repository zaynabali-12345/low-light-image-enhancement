// ================================================
//   LUMINA – Footer Component  (SolidJS)
// ================================================

import { createSignal } from "solid-js";
import "./footer.css";

// ── Logo SVG (same as Navbar) ─────────────────────
const LuminaIcon = () => (
  <svg class="lf-logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,2 35,10.5 35,29.5 20,38 5,29.5 5,10.5"
      stroke="#00f5ff" strokeWidth="1.2" fill="none" opacity="0.55" />
    <polygon points="20,8 30,13.5 30,26.5 20,32 10,26.5 10,13.5"
      fill="url(#fhg)" opacity="0.9" />
    <polygon points="20,13 25,20 20,27 15,20" fill="#00f5ff" opacity="0.95" />
    <line x1="20" y1="8"  x2="20" y2="13" stroke="#00f5ff" strokeWidth="1" opacity="0.45" />
    <line x1="20" y1="27" x2="20" y2="32" stroke="#00f5ff" strokeWidth="1" opacity="0.45" />
    <defs>
      <linearGradient id="fhg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#00425a" />
        <stop offset="100%" stopColor="#001a2e" />
      </linearGradient>
    </defs>
  </svg>
);

// ── Footer Link Column ────────────────────────────
const FooterCol = (props) => (
  <div class="lf-col">
    <h4 class="lf-col-title">{props.title}</h4>
    <ul class="lf-links">
      {props.links.map((link) => (
        <li>
          <a href={link.href}>{link.label}</a>
        </li>
      ))}
    </ul>
  </div>
);

// ─────────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────────
const Footer = () => {
  const [email, setEmail] = createSignal("");
  const [subscribed, setSubscribed] = createSignal(false);

  const handleSubscribe = () => {
    if (!email().trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const year = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: "Explore",   href: "#" },
      { label: "Demo",      href: "/upload" },
      { label: "API",       href: "/api" },
      { label: "Changelog", href: "#" },
    ],
    Resources: [
      { label: "Documentation", href: "/docs" },
      { label: "Research Paper",href: "#" },
      { label: "Blog",          href: "#" },
      { label: "GitHub",        href: "https://github.com" },
    ],
    Company: [
      { label: "About",     href: "#" },
      { label: "Contact",   href: "#" },
      { label: "Careers",   href: "#" },
    ],
  };

  const socials = [
    { icon: "𝕏",  href: "#",  label: "Twitter / X" },
    { icon: "in", href: "#",  label: "LinkedIn" },
    { icon: "gh", href: "#",  label: "GitHub" },
    { icon: "yt", href: "#",  label: "YouTube" },
  ];

  return (
    <footer class="lf-footer">

      {/* ── Newsletter strip ── */}
      <div class="lf-newsletter">
        <div class="lf-newsletter-inner">
          <div class="lf-newsletter-copy">
            <div class="lf-newsletter-title">Stay in the Current</div>
            <p class="lf-newsletter-desc">
              Updates on model releases, research, and ROV integrations.
            </p>
          </div>
          {subscribed() ? (
            <p style={{
              "font-family": "var(--font-display, 'Orbitron', monospace)",
              "font-size": "0.75rem",
              "letter-spacing": "2px",
              "color": "var(--teal-accent, #00e5b0)",
              "text-transform": "uppercase",
            }}>
              ✓ You're in the current
            </p>
          ) : (
            <div class="lf-newsletter-form">
              <input
                class="lf-newsletter-input"
                type="email"
                placeholder="you@deep-sea.lab"
                value={email()}
                onInput={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
              />
              <button class="lf-newsletter-btn" onClick={handleSubscribe}>
                Subscribe
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Main link grid ── */}
      <div class="lf-main">

        {/* Brand */}
        <div class="lf-brand">
          <a class="lf-logo" href="/" aria-label="Lumina Home">
            <LuminaIcon />
            <span class="lf-logo-name">LUMINA</span>
          </a>
          <p class="lf-brand-desc">
            Neural image enhancement engineered for the deep. Restore
            clarity, amplify detail, and reveal what the ocean hides —
            in real time.
          </p>

          {/* Socials */}
          <div class="lf-socials">
            {socials.map((s) => (
              <a class="lf-social" href={s.href} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <FooterCol title={title} links={links} />
        ))}
      </div>

      {/* ── Divider ── */}
      <div class="lf-divider">
        <div class="lf-divider-line" />
      </div>

      {/* ── Bottom bar ── */}
      <div class="lf-bottom">
        <p class="lf-copy">
          © {year} <span>LUMINA</span> · Underwater Robotic Enhancement Suite. All rights reserved.
        </p>

        <div class="lf-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookie Policy</a>
        </div>

        <div class="lf-status">
          <span class="lf-status-dot" />
          All systems operational
        </div>
      </div>

    </footer>
  );
};

export default Footer;