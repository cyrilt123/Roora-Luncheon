import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Our Story", href: "#our-story" },
    { label: "The Traditions", href: "#traditions" },
    { label: "Registry", href: "#registry" },
    { label: "RSVP", href: "#rsvp" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 bg-surface border-b border-outline/10 transition-all duration-300 ${
        scrolled ? "py-3 shadow-sm bg-surface/95 backdrop-blur-md" : "py-5"
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#"
              className="font-serif text-2xl md:text-3xl font-semibold text-primary tracking-tight"
              id="navbar-logo"
            >
              C&G Wedding
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8" id="desktop-menu">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-on-surface-variant font-medium text-sm tracking-wide hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* RSVP Button */}
          <div className="hidden md:flex">
            <a
              href="#rsvp"
              className="bg-primary text-on-primary px-6 py-2.5 rounded font-semibold text-sm hover:bg-primary-container transition-colors duration-200"
              id="desktop-rsvp-btn"
            >
              RSVP Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-on-surface-variant hover:text-primary p-2 focus:outline-none"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-outline/10 animate-fade-in" id="mobile-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="px-3 py-4">
              <a
                href="#rsvp"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-primary text-on-primary px-4 py-3 rounded-md font-semibold text-base hover:bg-primary-container transition-colors"
              >
                RSVP Now
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Traditional Pattern Bar at bottom of Navbar */}
      <div className="pattern-bar" id="navbar-pattern-bar"></div>
    </nav>
  );
}
