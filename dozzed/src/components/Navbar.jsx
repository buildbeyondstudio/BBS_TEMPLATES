import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import data from "../data/data.json";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [navTheme, setNavTheme] = useState("green"); // "green" or "cream"
  const navLinks = data.navigation;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      const sections = document.querySelectorAll("section");
      let currentSection = null;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        // Check if the section overlaps the navbar area (around y=100)
        if (rect.top <= 100 && rect.bottom >= 100) {
          currentSection = sec;
        }
      });

      if (currentSection) {
        if (currentSection.classList.contains("bg-brand-green")) {
          setNavTheme("cream"); // section is green, so nav gets cream
        } else if (
          currentSection.classList.contains("bg-brand-cream") ||
          currentSection.classList.contains("bg-white")
        ) {
          setNavTheme("green"); // section is cream/white, so nav gets green
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to set initial theme
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isNavCream = isScrolled && navTheme === "cream";
  const textColor = isNavCream ? "text-brand-green" : "text-brand-cream";
  const ctaClasses = isNavCream
    ? "bg-brand-green text-brand-cream hover:bg-brand-gold hover:text-white"
    : "bg-brand-cream text-brand-green hover:bg-brand-gold hover:text-white";

  return (
    <>
      <style>{`
        /* ── Navbar entrance animation ─────────────────────── */
        @keyframes navbarDrop {
          from { opacity: 0; transform: translateY(-18px); }
          to   { opacity: 1; transform: translateY(0);      }
        }
        .navbar-capsule {
          animation: navbarDrop 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .nav-morph {
          width: 100%;
          border-radius: 0px;
          background: transparent;
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
          box-shadow: none;
          outline: 1px solid transparent;
          padding-top: 14px;
          padding-bottom: 14px;
          transition:
            border-radius      0.55s cubic-bezier(0.34, 1.56, 0.64, 1),
            background         0.5s ease,
            backdrop-filter    0.5s ease,
            -webkit-backdrop-filter 0.5s ease,
            box-shadow         0.5s ease,
            outline-color      0.5s ease,
            padding-top        0.45s ease,
            padding-bottom     0.45s ease,
            max-width          0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
          max-width: 100%;
        }

        .nav-morph.scrolled-green {
          border-radius: 16px;
          background: rgba(27, 67, 50, 0.85);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.15);
          outline: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 10px;
          padding-bottom: 10px;
          max-width: 90%;
        }

        .nav-morph.scrolled-cream {
          border-radius: 16px;
          background: rgba(250, 243, 224, 0.85);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.15);
          outline: 1px solid rgba(27, 67, 50, 0.15);
          padding-top: 10px;
          padding-bottom: 10px;
          max-width: 90%;
        }

        /* ── Logo: slide in from left ─────────────────────── */
        @keyframes fromLeft {
          from { opacity: 0; transform: translateX(-22px); }
          to   { opacity: 1; transform: translateX(0);      }
        }
        .anim-from-left {
          animation: fromLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* ── Nav links: drop from top, staggered ─────────── */
        @keyframes fromTop {
          from { opacity: 0; transform: translateY(-12px); }
          to   { opacity: 1; transform: translateY(0);      }
        }
        .nav-item {
          animation: fromTop 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .nav-item:nth-child(1) { animation-delay: 0.05s; }
        .nav-item:nth-child(2) { animation-delay: 0.10s; }
        .nav-item:nth-child(3) { animation-delay: 0.15s; }
        .nav-item:nth-child(4) { animation-delay: 0.20s; }
        .nav-item:nth-child(5) { animation-delay: 0.25s; }

        /* ── CTA Button: fade in ────────────────────────── */
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1;  }
        }
        .anim-cta {
          animation: fadeIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 0.30s;
        }

        /* ── Hamburger: slide in from right ─────────────────  */
        @keyframes fromRight {
          from { opacity: 0; transform: translateX(18px); }
          to   { opacity: 1; transform: translateX(0);     }
        }
        .anim-from-right {
          animation: fromRight 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 0.05s;
        }

        /* ── Hover underline ─────────────────────────────────  */
        .nav-link {
          position: relative;
          letter-spacing: 0.03em;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 1.5px;
          background: currentColor;
          border-radius: 99px;
          transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nav-link:hover::after { width: 100%; }

        /* ── Hamburger bars ──────────────────────────────────  */
        .ham-bar {
          display: block;
          width: 22px;
          height: 1.5px;
          background: currentColor;
          border-radius: 99px;
          transform-origin: center;
          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            opacity   0.25s ease,
            width     0.3s  ease;
        }
        .ham-open .bar-top { transform: translateY(7px)  rotate(45deg);  }
        .ham-open .bar-mid { opacity: 0; width: 0; }
        .ham-open .bar-bot { transform: translateY(-7px) rotate(-45deg); }

        /* ── Mobile menu slide ───────────────────────────────  */
        .mobile-menu {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mobile-menu.open      { grid-template-rows: 1fr; }
        .mobile-menu-inner     { overflow: hidden; }

        /* ── Mobile link stagger ─────────────────────────────  */
        .mob-link {
          opacity: 0;
          transform: translateX(-10px);
          transition: opacity 0.3s ease, transform 0.3s ease, color 0.2s ease;
        }
        .mobile-menu.open .mob-link              { opacity: 1; transform: translateX(0); }
        .mobile-menu.open .mob-link:nth-child(1) { transition-delay: 0.05s; }
        .mobile-menu.open .mob-link:nth-child(2) { transition-delay: 0.10s; }
        .mobile-menu.open .mob-link:nth-child(3) { transition-delay: 0.15s; }
        .mobile-menu.open .mob-link:nth-child(4) { transition-delay: 0.20s; }
        .mobile-menu.open .mob-link:nth-child(5) { transition-delay: 0.25s; }

        /* ── Mobile: round the menu bottom when scrolled ─  */
        .nav-morph.scrolled-green .mobile-menu.open,
        .nav-morph.scrolled-cream .mobile-menu.open {
          border-bottom-left-radius: 16px;
          border-bottom-right-radius: 16px;
          overflow: hidden;
        }
      `}</style>

      {/* Outer header: full-width fixed strip */}
      <header className="navbar-capsule fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 py-2">
        <div
          className={`nav-morph ${isScrolled ? (navTheme === "cream" ? "scrolled-cream" : "scrolled-green") : ""}`}
        >
          <div className="flex items-center justify-between px-5 sm:px-6">
            {/* Logo */}
            <Link
              to="/"
              className={`anim-from-left font-djingo text-2xl tracking-widest ${textColor} transition-colors duration-300`}
            >
              <img src="/logo.png" className="h-11 object-cover" alt="DOZZED" />
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`nav-item nav-link font-futura font-medium text-sm tracking-widest uppercase hover:text-brand-gold transition-colors duration-300 ${textColor}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA Button */}
            <Link
              to="/#contact"
              className={`anim-cta hidden md:block font-futura font-bold text-sm uppercase tracking-widest px-6 py-2 rounded-lg transition-all duration-300 ${ctaClasses}`}
            >
              Find Us
            </Link>

            {/* Mobile Hamburger Icon */}
            <button
              className={`anim-from-right md:hidden flex flex-col justify-center items-center gap-[5.5px] w-9 h-9 rounded-xl hover:bg-white/5 transition-colors duration-300 cursor-pointer ${textColor} ${
                isMenuOpen ? "ham-open" : ""
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className="ham-bar bar-top" />
              <span className="ham-bar bar-mid" />
              <span className="ham-bar bar-bot" />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`mobile-menu md:hidden ${isMenuOpen ? "open" : ""}`}>
            <div className="mobile-menu-inner">
              <nav
                className={`flex flex-col px-5 pb-4 pt-3 gap-0.5 border-t mt-2 transition-colors duration-300 ${
                  isNavCream
                    ? "border-brand-green/20 bg-brand-cream/95"
                    : "border-brand-cream/20 bg-brand-green/80"
                }`}
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`mob-link font-futura font-medium text-sm uppercase tracking-widest py-2.5 border-b last:border-0 hover:text-brand-gold transition-colors duration-300 ${
                      isNavCream
                        ? "text-brand-green border-brand-green/10"
                        : "text-brand-cream border-brand-cream/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
