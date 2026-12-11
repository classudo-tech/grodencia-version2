import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Catalog", path: "/catalog" },
    { name: "About", path: "/about" },
  ];

  const mobileMenu = (
    <div
      className={`fixed inset-0 bg-surface/95 backdrop-blur-xl z-[9998] flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-in-out lg:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-[100%]"}`}
      style={{ top: 0, left: 0, width: "100vw", height: "100dvh" }}
    >
      <img
        src="/grodencia_logo.JPG"
        alt="Grodencia"
        className="h-14 w-auto object-contain mb-4"
      />
      {navLinks.map((link) => (
        <Link
          key={link.name}
          to={link.path}
          onClick={() => setMobileMenuOpen(false)}
          className={`text-2xl font-headline tracking-[0.2em] uppercase transition-colors duration-300
            ${isActive(link.path) ? "text-secondary" : "text-primary-container hover:text-secondary"}
          `}
        >
          {link.name}
        </Link>
      ))}
      <a href="tel:+919120204999" className="mt-8 px-12 py-4 bg-secondary text-on-secondary font-label uppercase tracking-widest text-sm rounded-sm">
        Book Consultation
      </a>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 w-full z-[9999] transition-all duration-700 ${scrolled ? "glass-nav shadow-[0_20px_40px_rgba(13,27,61,0.08)] py-4" : "bg-transparent py-8"}`}
      >
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-50"></div>

        <div className="flex justify-between items-center w-full px-6 md:px-12 max-w-[1920px] mx-auto">
          {/* Logo Area */}
          <Link
            to="/"
            className="flex flex-col items-center group relative z-50"
          >
            <img
              src="/grodencia_logo-removebg.png"
              alt="Grodencia"
              className="h-14 w-auto object-contain"
            />
            <span className="font-label uppercase tracking-[0.3em] text-secondary text-[8px] mt-1">
              CONSTRUCTION & INTERIOR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-12 font-['Noto_Serif'] tracking-tight">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative group font-label text-sm tracking-[0.15em] uppercase pb-2 overflow-hidden
                  ${isActive(link.path) ? "text-secondary font-bold" : "text-primary-container dark:text-surface hover:text-secondary transition-colors duration-300"}
                `}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[1px] bg-secondary transform origin-left transition-transform duration-300 ease-out
                    ${isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}
                  `}
                />
              </Link>
            ))}
          </nav>

          {/* CTA Area */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+919120204999" className="relative group overflow-hidden px-8 py-3 rounded-sm font-label uppercase tracking-widest text-xs">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-secondary to-[#876B20]"></span>
              <span className="absolute inset-0 w-full h-full bg-primary-container transition-transform duration-500 origin-right group-hover:scale-x-0 translate-x-[2px] translate-y-[2px] w-[calc(100%-4px)] h-[calc(100%-4px)]"></span>
              <span className="relative z-10 text-on-primary group-hover:text-[#fcf9f2] transition-colors duration-500">
                Consultation
              </span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-primary-container dark:text-surface z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? "close" : "segment"}
            </span>
          </button>
        </div>
      </header>

      {createPortal(mobileMenu, document.body)}
    </>
  );
}
