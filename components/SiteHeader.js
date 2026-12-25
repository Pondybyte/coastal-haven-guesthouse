"use client";

import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";
import Icon from "./Icon";

const links = [
  ["Home", "#home"],
  ["Stay", "#stay"],
  ["Experiences", "#experiences"],
  ["Gallery", "#gallery"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 36);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}${menuOpen ? " site-header--menu-open" : ""}`}>
      <div className="site-header__inner">
        <BrandMark light={!scrolled && !menuOpen} />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? " primary-navigation--open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="header-enquire" href="#contact" onClick={closeMenu}>
            Enquire now <Icon name="arrow" size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
