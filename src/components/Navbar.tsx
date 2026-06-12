"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-section-padding bg-secondary text-on-secondary shadow-md border-b-2 border-tertiary-container h-16">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-tertiary-fixed" style={{ fontSize: "28px" }}>
            temple_hindu
          </span>
          <Link href="/" className="font-headline-md text-headline-md font-bold text-on-secondary tracking-tight">
            Pt. T.D. Kandpal
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          <Link
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="/#hero"
          >
            मुख्य पृष्ठ (Home)
          </Link>
          <Link
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="/#about"
          >
            पंडित जी (About)
          </Link>
          <Link
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="/service"
          >
            सेवाएं (Services)
          </Link>
          <Link
            className="text-on-secondary opacity-80 hover:opacity-100 hover:text-tertiary-fixed transition-all font-label-md text-label-md"
            href="/#location"
          >
            स्थान (Location)
          </Link>
        </nav>

        {/* Hamburger Menu Icon */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center justify-center p-2 text-on-secondary hover:bg-secondary-container rounded-lg focus:outline-none"
          aria-label="Toggle Navigation Menu"
          id="hamburger-btn"
        >
          <span className="material-symbols-outlined" style={{ fontSize: "28px" }}>
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed top-16 left-0 w-full bg-secondary border-b-2 border-tertiary-container text-on-secondary z-40 transition-all duration-300 transform md:hidden ${
          mobileMenuOpen
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col p-6 gap-4 font-label-md text-label-md">
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 hover:text-tertiary-fixed transition-colors"
            href="/#hero"
          >
            मुख्य पृष्ठ (Home)
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 hover:text-tertiary-fixed transition-colors"
            href="/#about"
          >
            पंडित जी (About)
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 border-b border-white/10 hover:text-tertiary-fixed transition-colors"
            href="/service"
          >
            सेवाएं (Services)
          </Link>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-tertiary-fixed transition-colors"
            href="/#location"
          >
            स्थान (Location)
          </Link>
        </nav>
      </div>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 flex justify-around items-center h-16 bg-surface-container-highest border-t-2 border-tertiary shadow-lg">
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-secondary active:scale-90 transition-transform w-1/2 h-full border-r border-tertiary"
          href="https://wa.me/918449207272"
          id="mobile-whatsapp-nav"
        >
          <span className="material-symbols-outlined">chat</span>
          <span className="font-label-md text-[10px] uppercase font-bold mt-1">
            व्हाट्सएप (WhatsApp)
          </span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-on-surface-variant hover:text-secondary active:scale-90 transition-transform w-1/2 h-full"
          href="tel:+918449207272"
          id="mobile-call-nav"
        >
          <span className="material-symbols-outlined">call</span>
          <span className="font-label-md text-[10px] uppercase font-bold mt-1">
            कॉल करें (Call)
          </span>
        </a>
      </nav>
    </>
  );
}
