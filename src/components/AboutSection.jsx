'use client';
import React from 'react';
import { Target, Award, Users, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';

export default function AboutSection({ data }) {
  const sectionData = data || {};

  const defaultStats = [
    { value: '99%', label: 'Монгол яриа танилт' },
    { value: '3 Сек', label: 'Дундаж бичилтийн хурд' },
    { value: '10x', label: 'Ажлын цаг хэмнэлт' },
    { value: '24/7', label: 'Автомат систем' },
  ];

  const stats = sectionData.stats && sectionData.stats.length > 0 ? sectionData.stats : defaultStats;

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white/[0.01]">
      {/* Glow backgrounds */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] glow-purple pointer-events-none rounded-full blur-3xl opacity-25" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] glow-blue pointer-events-none rounded-full blur-3xl opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5 text-purple-400" />
            <span>{sectionData.badge || 'Бидний тухай'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {sectionData.title || 'Монголын Анхны Дуут AI Санхүүгийн Туслах'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed">
            {sectionData.description || 'Bero AI нь жижиг дунд бизнес эрхлэгчид, хувь бизнес эрхлэгчдийн өдөр тутмын санхүүгийн бичилт, орлого зарлагын бүртгэлийг хамгийн хурдан бөгөөд ухаалгаар шийдэх зорилготой бүтээгдсэн хиймэл интеллект платформ юм.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-3xl p-6 text-center border border-white/10 relative overflow-hidden"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-gray-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card glass-card-hover rounded-3xl p-8 border border-purple-500/20 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {sectionData.missionTitle || 'Бидний зорилго'}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {sectionData.missionText || 'Санхүүгийн нарийн төвөгтэй бичилтүүдийг хүн бүрийн ашиглаж чадах энгийн дуут командыг ашиглан 10 дахин хурдан, алдаагүй хийх боломжийг бүх ЖДҮ болон хувь бизнес эрхлэгчдэд олгох.'}
            </p>
          </div>

          <div className="glass-card glass-card-hover rounded-3xl p-8 border border-pink-500/20 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 mb-6">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {sectionData.visionTitle || 'Ирээдүйн алсын хараа'}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {sectionData.visionText || 'Монгол хэл дээрх хиймэл интеллектийн шийдлийг олон улсын түвшинд хүргэж, бизнес эрхлэгч бүрийн өдөр тутмын санхүүгийн ухаалаг хөтөч туслах болох.'}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
