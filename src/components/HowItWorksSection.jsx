'use client';
import React from 'react';
import { Mic, MessageSquare, Bot, RefreshCw, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

const iconMap = {
  Mic: Mic,
  MessageSquare: MessageSquare,
  Bot: Bot,
  RefreshCw: RefreshCw,
  Zap: Zap
};

export default function HowItWorksSection({ data }) {
  if (!data) return null;

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {data.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300">
            {data.subtitle}
          </p>
        </div>

        {/* 4 Steps Container (Matching Screenshots 3 & 4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {data.steps?.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Mic;
            const isLast = idx === data.steps.length - 1;

            return (
              <div key={idx} className="relative group">
                <div className="h-full glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between border border-white/10 relative overflow-hidden">
                  
                  {/* Step Number Circle */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 text-white font-bold text-base flex items-center justify-center shadow-lg shadow-purple-500/40">
                      {step.stepNumber}
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-purple-300 group-hover:bg-purple-500/20 group-hover:text-purple-200 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-400 font-normal leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Detail Box (e.g., Examples / Output Checkboxes) */}
                  {step.detailText && (
                    <div className="mt-4 glass-card bg-purple-950/30 p-3.5 rounded-2xl border border-purple-500/20 text-xs">
                      {step.detailText.includes('✓') ? (
                        <div className="space-y-1 text-emerald-300 font-medium whitespace-pre-line">
                          {step.detailText}
                        </div>
                      ) : step.detailText.includes('•') ? (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {step.detailText.split('•').map((item, i) => (
                            <span key={i} className="px-2.5 py-1 rounded-full bg-purple-900/60 text-purple-200 text-[11px] font-semibold border border-purple-400/20">
                              {item.trim()}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-purple-200 italic font-medium">
                          {step.detailText}
                        </p>
                      )}
                    </div>
                  )}

                </div>

                {/* Arrow Connector between steps */}
                {!isLast && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20 text-purple-400/60">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Speed Metric Banner (Matching Screenshot 4) */}
        {data.avgTimeBadge && (
          <div className="mt-12 max-w-4xl mx-auto glass-card rounded-2xl p-5 border border-purple-500/30 text-center shadow-lg">
            <div className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-purple-200">
              <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400 animate-bounce" />
              <span>{data.avgTimeBadge}</span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
