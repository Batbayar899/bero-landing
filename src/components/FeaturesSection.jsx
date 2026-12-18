'use client';
import React from 'react';
import { Mic, Globe, Cpu, BarChart3, ShieldCheck, Zap } from 'lucide-react';

const iconMap = {
  Mic: Mic,
  Globe: Globe,
  Cpu: Cpu,
  BarChart3: BarChart3,
  ShieldCheck: ShieldCheck,
  Zap: Zap
};

export default function FeaturesSection({ data }) {
  if (!data) return null;

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-white/[0.01]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] glow-purple pointer-events-none rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] glow-blue pointer-events-none rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {data.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300">
            {data.subtitle}
          </p>
        </div>

        {/* 6 Feature Grid (Matching Screenshot 5) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.items?.map((item, index) => {
            const IconComp = iconMap[item.icon] || Zap;

            return (
              <div
                key={item.id || index}
                className="glass-card glass-card-hover rounded-3xl p-8 border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600/30 to-pink-600/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-6 shadow-md">
                    <IconComp className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
