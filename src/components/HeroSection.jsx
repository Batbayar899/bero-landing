'use client';
import React, { useState } from 'react';
import { Mic, ArrowDown, Sparkles, Play, Volume2 } from 'lucide-react';

export default function HeroSection({ heroData }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  if (!heroData) return null;

  const videoUrl = heroData.youtubeUrl || heroData.videoUrl;
  const getEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}?autoplay=1`;
    }
    return url;
  };
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] glow-purple pointer-events-none rounded-full blur-3xl opacity-60" />
      <div className="absolute top-1/3 left-1/3 w-[450px] h-[450px] glow-blue pointer-events-none rounded-full blur-3xl opacity-40" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Top Badge */}
        {heroData.badgeText && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>{heroData.badgeText}</span>
          </div>
        )}

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight max-w-5xl">
          {heroData.titleLine1}{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent block sm:inline mt-1 sm:mt-0">
            {heroData.titleHighlight}
          </span>{" "}
          {heroData.titleLine2}
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-3xl font-normal leading-relaxed">
          {heroData.description}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <a
            href="#waitlist"
            className="btn-gradient w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold text-white shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2"
          >
            {heroData.primaryCta || "Жагсаалтад нэгдэх"}
          </a>
          
          <button
            onClick={() => {
              if (videoUrl) {
                setShowVideoModal(true);
              } else {
                setShowVideoModal(true);
              }
            }}
            className="w-full sm:w-auto px-7 py-4 rounded-full glass-card hover:bg-white/10 text-base font-medium text-white border border-white/15 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md">
              <Play className="w-4 h-4 fill-white ml-0.5" />
            </div>
            <span>{heroData.secondaryCta || "Видео танилцуулга үзэх"}</span>
          </button>
        </div>

        {/* YouTube Video Modal */}
        {showVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="relative w-full max-w-4xl bg-gray-900 border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-purple-950/40">
                <span className="text-white font-semibold flex items-center gap-2">
                  <Play className="w-4 h-4 text-red-500 fill-red-500" />
                  {heroData.secondaryCta || "Видео танилцуулга"}
                </span>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="relative w-full aspect-video bg-black">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title="YouTube Video Presentation"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400 p-6 text-center">
                    <p className="text-lg font-medium text-white mb-2">Видео холбоос тохируулагдаагүй байна</p>
                    <p className="text-sm">Админ хэсгийн &quot;Танилцуулга вэб&quot; тохиргооноос YouTube бичлэгийн линк оруулна уу.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Interactive Voice Visualizer Box (Matching Screenshot 2) */}
        {heroData.demoCard && (
          <div className="mt-16 w-full max-w-3xl glass-card rounded-3xl p-6 sm:p-8 border border-purple-500/25 shadow-2xl relative group">
            
            {/* Top microphone icon and tag */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-purple-300">
                <Mic className="w-5 h-5" />
              </div>
              <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-semibold tracking-wide">
                {heroData.demoCard.language || "Монгол"}
              </span>
            </div>

            {/* Audio Wave Visualizer Animation */}
            <div className="flex items-center justify-center gap-1.5 h-12 my-4">
              {[40, 70, 45, 90, 60, 100, 75, 40, 85, 60, 95, 50, 80, 45].map((height, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-purple-500 to-pink-400 rounded-full pulse-wave"
                  style={{
                    height: `${height}%`,
                    animationDelay: `${(i % 5) * 0.2}s`
                  }}
                />
              ))}
            </div>

            {/* Spoken Text Quotes */}
            <p className="text-gray-200 text-base sm:text-xl font-medium italic my-6 px-4">
              &quot;{heroData.demoCard.spokenText}&quot;
            </p>

            {/* Arrow down */}
            <div className="flex justify-center my-3 text-purple-400 animate-bounce">
              <ArrowDown className="w-6 h-6" />
            </div>

            {/* Generated Entry Box */}
            <div className="mt-4 glass-card bg-purple-950/40 rounded-2xl p-4 sm:p-5 border border-purple-500/40 text-left">
              <div className="flex justify-center mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {heroData.demoCard.resultTitle || "Автомат Үүссэн Баримт"}
                </span>
              </div>
              <p className="text-center text-sm sm:text-base font-semibold text-purple-100 mt-2">
                {heroData.demoCard.resultText}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
