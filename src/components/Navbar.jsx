'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({ navbarData }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!navbarData) return null;

  const logoUrl = navbarData.logoUrl;
  const fullLogoUrl = logoUrl ? (logoUrl.startsWith('http') || logoUrl.startsWith('data:') ? logoUrl : `https://templateapi.xyz/amar${logoUrl}`) : null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#070714]/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          {fullLogoUrl ? (
            <img src={fullLogoUrl} alt="Logo" className="h-10 w-auto object-contain max-h-10" />
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          )}
          {(navbarData.logoText || navbarData.logoHighlight) && (
            <span className="text-2xl font-bold tracking-tight text-white">
              {navbarData.logoText}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent ml-1">
                {navbarData.logoHighlight}
              </span>
            </span>
          )}
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navbarData.menuLinks?.map((link) => (
            <a
              key={link.id || link.label}
              href={link.url}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors hover:scale-105"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={navbarData.ctaUrl || "#waitlist"}
            className="btn-gradient px-6 py-2.5 rounded-full text-sm font-semibold text-white shadow-lg cursor-pointer"
          >
            {navbarData.ctaText}
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-b border-white/10 px-4 pt-4 pb-6 space-y-3">
          {navbarData.menuLinks?.map((link) => (
            <a
              key={link.id || link.label}
              href={link.url}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-gray-200 hover:text-white px-3 py-2 rounded-md hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
            <a
              href={navbarData.ctaUrl || "#waitlist"}
              onClick={() => setMobileMenuOpen(false)}
              className="btn-gradient text-center py-3 rounded-full text-sm font-semibold text-white"
            >
              {navbarData.ctaText}
            </a>
          </div>
        </div>
      )}

    </header>
  );
}
