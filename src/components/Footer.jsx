'use client';
import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Phone } from 'lucide-react';

export default function Footer({ data, footerData, navbarData }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const logoUrl = footerData?.logoUrl || navbarData?.logoUrl;
  const fullLogoUrl = logoUrl ? (logoUrl.startsWith('http') || logoUrl.startsWith('data:') ? logoUrl : `https://templateapi.xyz/amar${logoUrl}`) : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <footer id="contact" className="relative pt-20 pb-16 border-t border-white/10 bg-[#04040e]">
      
      {/* Waitlist Call To Action Section */}
      {data && (
        <div id="waitlist" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-purple-500/30 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 glow-purple pointer-events-none rounded-full blur-2xl opacity-40" />
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              {data.title}
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-sm sm:text-base">
              {data.subtitle}
            </p>

            {submitted ? (
              <div className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-base font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>Амжилттай бүртгэгдлээ! Бид тантай brd мэдээлэл хүргэнэ.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Имэйл хаягаа оруулна уу..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-full bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 text-sm"
                />
                <button
                  type="submit"
                  className="btn-gradient w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{data.buttonText || "Бүртгүүлэх"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Center Brand Footer (Matching exact screenshot structure) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center space-y-6">
        
        {/* Brand Logo & Icon */}
        <div className="flex flex-col items-center gap-2 group">
          {fullLogoUrl ? (
            <img src={fullLogoUrl} alt="Logo" className="h-14 w-auto object-contain max-h-14 mb-1" />
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-xl shadow-purple-500/40 group-hover:scale-105 transition-transform mb-1">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          )}
          <div className="text-3xl font-extrabold tracking-tight text-white flex items-center justify-center">
            {footerData?.brandName || "Bero"}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent ml-1.5">
              {footerData?.brandHighlight || "AI"}
            </span>
            <span className="text-xs text-purple-400 align-super ml-1">™</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-400">
            {footerData?.copyright || "© 2026 Bero AI. All rights reserved."}
          </p>
          {footerData?.companyFullName && (
            <p className="text-xs text-purple-300/80 font-semibold tracking-wide uppercase">
              {footerData.companyFullName}
            </p>
          )}
        </div>

        {/* Tagline / Subtitle */}
        {footerData?.tagline && (
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl font-normal leading-relaxed">
            {footerData.tagline}
          </p>
        )}


        {/* Contact Phone info */}
        <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-gray-200 pt-2">
          <Phone className="w-4 h-4 text-purple-400" />
          <span>{footerData?.contactLabel || "Contact us"}:</span>
          <span className="text-purple-300">
            {footerData?.contactPhones ? footerData.contactPhones.join(" | ") : "+976 7700-1122 | +976 8811-2233"}
          </span>
        </div>

        {/* Small Emoji / Social icons row at bottom (from screenshot) */}
        <div className="flex items-center justify-center gap-4 text-xl pt-4">
          {footerData?.socialIcons?.map((emoji, idx) => (
            <span key={idx} className="p-2 rounded-xl glass-card border border-white/10 hover:scale-125 transition-transform cursor-pointer">
              {emoji}
            </span>
          ))}
        </div>

      </div>

    </footer>
  );
}
