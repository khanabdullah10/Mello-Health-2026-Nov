"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MelloHealthLogo, ChevronDownIcon } from "../icons/Icons";
import { Button } from "../ui/Button";
import { BookModal } from "./BookModal";

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setIsScrolled((prev) => (prev !== next ? next : prev));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
  ];

  const directoryPages = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Services", href: "/services" },
    { label: "Non Pathology Services", href: "/non-pathology-services" },
    { label: "Available Locations", href: "/available-locations" },
    { label: "Doctor Video Consultation", href: "/doctor-video-consultation" },
    { label: "Reviews", href: "/reviews" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Book Appointment", href: "/book-appointment" },
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          isScrolled
            ? "py-3 bg-white/90 backdrop-blur-md shadow-sm border-b border-stroke/40"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-[81rem] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center" aria-label="Mello Health Homepage">
            <MelloHealthLogo className="h-9 sm:h-10 w-auto" theme="light" />
          </Link>

          {/* Desktop Center Floating Pill */}
          <nav className="hidden lg:flex items-center backdrop-blur-md bg-white/80 border-[1.5px] border-white/75 rounded-full px-2.5 py-1.5 shadow-xs">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                      isActive
                        ? "text-primary font-semibold bg-white shadow-xs"
                        : "text-paragraph hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Pages Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="px-4 py-1.5 text-sm font-medium rounded-full text-paragraph hover:text-primary flex items-center gap-1.5 transition-colors"
                >
                  <span>Pages</span>
                  <ChevronDownIcon
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[min(500px,calc(100vw-2rem))]">
                    <div className="bg-white rounded-2xl p-5 shadow-2xl border border-stroke/60 grid grid-cols-2 gap-x-6 gap-y-2">
                      <div className="col-span-2 text-xs font-semibold uppercase tracking-wider text-primary/60 pb-1 mb-1 border-b border-stroke/40">
                        Pages &amp; Directory
                      </div>
                      {directoryPages.map((page) => (
                        <Link
                          key={page.href}
                          href={page.href}
                          onClick={() => setDropdownOpen(false)}
                          className="text-xs text-paragraph hover:text-primary hover:font-medium py-1 transition-colors flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary/80"></span>
                          <span className="truncate">{page.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Book / Contact Button */}
            <div className="hidden sm:block">
              <Button
                variant="primary"
                onClick={() => setBookModalOpen(true)}
                className="py-2.5 px-5 text-sm"
              >
                Contact Us
              </Button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-white/80 border border-stroke flex items-center justify-center text-primary shrink-0 cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <span className="text-xl leading-none">✕</span>
              ) : (
                <span className="text-xl leading-none">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stroke shadow-xl px-5 sm:px-8 py-5 space-y-4 max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2.5 text-base font-medium border-b border-stroke/30 ${
                    pathname === link.href
                      ? "text-primary font-semibold"
                      : "text-darkBlack hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/65 font-poppins mb-2">
                Directory &amp; Care Services
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {directoryPages
                  .filter((p) => !navLinks.some((n) => n.href === p.href))
                  .map((page) => (
                    <Link
                      key={page.href}
                      href={page.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 py-1.5 text-sm text-paragraph hover:text-primary transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      <span className="truncate">{page.label}</span>
                    </Link>
                  ))}
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBookModalOpen(true);
                }}
                className="w-full justify-center"
              >
                Book Appointment
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Appointment Modal */}
      <BookModal isOpen={bookModalOpen} onClose={() => setBookModalOpen(false)} />
    </>
  );
}
