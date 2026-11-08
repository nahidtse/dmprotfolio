/* eslint-disable @next/next/no-img-element */

"use client";

import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isImageOpen, setIsImageOpen] = useState(false);


  const closeMenu = () => setIsMenuOpen(false);


  return (
    <nav className="portfolio-navbar">
      <div className="container navbar-content">

        {/* Brand */}
        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          <img
            src="/profile/profile1.png"
            alt="Ashraful Alam"
            className="brand-avatar"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsImageOpen(true);
            }}
          />

          <span>Ashraful Alam</span>
        </a>

        {/* Hamburger / Close Button */}
        <button
          type="button"
          className={`navbar-toggle ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="navbar-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Desktop & Mobile Navigation */}
        <div
          id="navbar-menu"
          className={`navbar-menu ${isMenuOpen ? "show" : ""}`}
        >
          <div className="navbar-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar-link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Social Links */}
          <div className="navbar-socials">
            <a href="https://www.facebook.com/profile.php?id=100081309072603" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/expertashrafuldm/" aria-label="Instagram">◎</a>
            <a href="https://x.com/dmashrafulalam" aria-label="X">𝕏</a>
            <a href="https://www.linkedin.com/in/ashraful-alam-52909223b/" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>

      {/* Mobile Background Blur */}
      {isMenuOpen && (
        <button
          type="button"
          className="navbar-backdrop"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}

      {/* Profile Image Preview/ Modal */}
      {isImageOpen && (
        <div
          className="profile-modal"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            className="profile-modal-close"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close image preview"
          >
            &times;
          </button>

          <img
            src="/profile/profile1.png"
            alt="Ashraful Alam"
            className="profile-modal-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </nav>
  );
}
