/* eslint-disable @next/next/no-img-element */
"use client";


import { useState } from "react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Facebook", icon: "f", href: "https://www.facebook.com/profile.php?id=100081309072603" },
  { label: "Instagram", icon: "◎", href: "https://www.instagram.com/expertashrafuldm/" },
  { label: "X", icon: "𝕏", href: "https://x.com/dmashrafulalam" },
  { label: "LinkedIn", icon: "in", href: "https://www.linkedin.com/in/ashraful-alam-52909223b/" },
];

export default function Footer() {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <footer className="portfolio-footer">
      <div className="container">

        {/* Footer Main */}
        <div className="footer-main">

          {/* Brand */}
          {/* Brand */}
        <a href="#home" className="navbar-brand">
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

          {/* Navigation */}
          <nav className="footer-nav" aria-label="Footer Navigation">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Ashraful Alam.
            All Rights Reserved.
          </p>

          <p>
            Designed & Developed with
            <span> ♥ </span>
            by Nahid Hasan
          </p>
        </div>

      </div>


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
    </footer>
  );
}
