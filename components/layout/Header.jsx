"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import favicon from "@/assets/images/android-chrome-512x512.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  // { name: "Case Studies", href: "/case-studies" },
  // { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <header className="w-full sticky top-0 z-50 bg-gradient-to-br from-gray-900 to-black border-b border-gray-800 shadow-sm">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo and Hamburger Menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-gray-300 hover:text-green-400 transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-white hover:text-green-400 transition-colors"
          >
            <Image
              src={favicon}
              alt="Logo"
              width={1500}
              height={700}
              className="w-40 aspect-video object-contain"
              sizes="64px"
            />
            <span className="hidden sm:inline">Dark Web Solution</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`transition font-medium hover:text-green-400 ${
                  isActive ? "text-green-400 font-semibold" : "text-gray-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-gradient-to-b from-gray-900 to-gray-800 border-t border-gray-800 px-6 py-4 space-y-3"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block transition font-medium hover:text-green-400 ${
                  isActive ? "text-green-400 font-semibold" : "text-gray-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
