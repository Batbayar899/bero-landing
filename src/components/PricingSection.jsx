'use client';
import React, { useState } from 'react';
import { Check, Sparkles, Zap, Shield, HelpCircle } from 'lucide-react';

export default function PricingSection({ data }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [apiPlans, setApiPlans] = useState(null);
  const sectionData = data || {};

  React.useEffect(() => {
    const pkgUrl =
      process.env.NEXT_PUBLIC_PACKAGES_API_URL ||
      'https://templateapi.xyz/amar/api/v1/packages';

    fetch(pkgUrl)
      .then((res) => res.json())
      .then((resData) => {
        if (resData.success && Array.isArray(resData.data) && resData.data.length > 0) {
          const activePkgs = resData.data.filter((p) => p.isActive);
          if (activePkgs.length > 0) {
            const mapped = activePkgs.map((pkg, idx) => {
              const limits = pkg.limits || {};
              const features = [];
              if (limits.voiceSeconds === -1) {
                features.push('Хязгааргүй дуут бичилт хийх');
              } else if (limits.voiceSeconds > 0) {
                features.push(`Сарын ${Math.round(limits.voiceSeconds / 60)} минут дуут бичилт`);
              }
              if (limits.imageScans === -1) {
                features.push('Хязгааргүй зураг уншуулах');
              } else if (limits.imageScans > 0) {
                features.push(`Сарын ${limits.imageScans} удаа зураг таниулах`);
              }
              if (limits.maxProducts === -1) {
                features.push('Хязгааргүй бараа бүртгэх');
              } else if (limits.maxProducts > 0) {
                features.push(`${limits.maxProducts} хүртэлх бараа бүртгэх`);
              }
              if (limits.maxEmployees === -1) {
                features.push('Хязгааргүй ажилтны эрх');
              } else if (limits.maxEmployees > 0) {
                features.push(`${limits.maxEmployees} хүртэлх ажилтны эрх`);
              } else {
                features.push('Ганц хэрэглэгчийн эрх');
              }
              features.push('Орлого, зарлагын автомат ангилал');
              features.push('Excel & PDF тайлан гаргах');

              const isFree = pkg.price === 0;
              const isPopular = idx === 1 || pkg.isDefault;

              return {
                id: pkg._id || idx,
                name: pkg.name,
                priceMonthly: isFree ? '0₮' : `${pkg.price.toLocaleString()}₮`,
                priceAnnual: isFree ? '0₮' : `${Math.round((pkg.price * 10) / 12).toLocaleString()}₮`,
                period: isFree ? 'Үнэгүй' : '/ сар',
                description: pkg.description || 'Төгс тохирох бизнесийн багц',
                features,
                isPopular,
                popularBadge: isPopular ? 'Хамгийн их сонгогддог' : '',
                ctaText: isFree ? 'Үнэгүй турших' : 'Багц сонгох',
                ctaUrl: '#waitlist'
              };
            });
            setApiPlans(mapped);
          }
        }
      })
      .catch((err) => {
        console.warn('Live packages fetch fallback:', err);
      });
  }, []);

  const defaultPlans = [
    {
      id: 'starter',
      name: 'Эхлэл (Starter)',
      priceMonthly: '0₮',
      priceAnnual: '0₮',
      period: '14 хоног үнэгүй',
      description: 'Анхан шатны багц, туршиж үзэх бизнесүүдэд зориулсан',
      features: [
        'Сарын 100 хүртэлх дуут бичилт',
        'Орлого, зарлагын автомат ангилал',
        'Веб ба гар утасны апп холболт',
        'Стандарт Имэйл дэмжлэг'
      ],
      isPopular: false,
      ctaText: 'Үнэгүй турших',
      ctaUrl: '#waitlist'
    },
    {
      id: 'pro',
      name: 'Мэргэжлийн (Pro)',
      priceMonthly: '29,000₮',
      priceAnnual: '23,000₮',
      period: '/ сар',
      description: 'ЖДҮ болон өсөн нэмэгдэж буй бизнесүүдэд хамгийн тохиромжтой',
      features: [
        'Хязгааргүй дуут бичилт хийх',
        'AI ухаалаг тайлан & Аналитик',
        'Excel & PDF экспорт хийх',
        '3 хүртэлх хэрэглэгчийн эрх',
        'Тусгай VIP дэмжлэг (24/7)'
      ],
      isPopular: true,
      popularBadge: 'Хамгийн их сонгогддог',
      ctaText: 'Сонгох ба Сүлжээнд Нэгдэх',
      ctaUrl: '#waitlist'
    },
    {
      id: 'enterprise',
      name: 'Байгууллага (Enterprise)',
      priceMonthly: '79,000₮',
      priceAnnual: '63,000₮',
      period: '/ сар',
      description: 'Том хэмжээний сүлжээ дэлгүүр, тусгай интеграцитай компаниудад',
      features: [
        'Бүх Pro багцын давуу талууд',
        'Захиалгат AI загвар сургалт',
        'ERP / E-Barimt API интеграци',
        'Хязгааргүй хэрэглэгчийн эрх',
        'Тусгай дата баазын нууцлал'
      ],
      isPopular: false,
      ctaText: 'Холбоо барих',
      ctaUrl: '#contact'
    }
  ];

  const plans = apiPlans || sectionData.plans || defaultPlans;

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] glow-purple pointer-events-none rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>{sectionData.badge || 'Үнийн багц'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {sectionData.title || 'Таны бизнест тохирох багцыг сонгоорой'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300">
            {sectionData.subtitle || 'Ямар ч далд төлбөргүй, ил тод үнийн санал. Төхөөрөмж үл харгалзан хаанаас ч ашиглах боломжтой.'}
          </p>

          {/* Toggle Switch */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white font-semibold' : 'text-gray-400'}`}>
              Сар бүр
            </span>

            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-14 h-8 rounded-full bg-purple-950/80 p-1 border border-purple-500/30 transition-colors focus:outline-none"
            >
              <div
                className={`w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 shadow-md transition-transform transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>

            <span className={`text-sm font-medium flex items-center gap-1.5 ${isAnnual ? 'text-white font-semibold' : 'text-gray-400'}`}>
              Жил бүр
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                2 сар ҮНЭГҮЙ (20% хэмнэлт)
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const isHighlighted = plan.isPopular;
            const price = isAnnual ? (plan.priceAnnual || plan.price) : (plan.priceMonthly || plan.price);

            return (
              <div
                key={plan.id || idx}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isHighlighted
                    ? 'glass-card border-2 border-purple-500/60 shadow-2xl shadow-purple-500/20 bg-gradient-to-b from-purple-950/40 via-indigo-950/30 to-[#070714] md:-translate-y-2'
                    : 'glass-card glass-card-hover border border-white/10'
                }`}
              >
                {/* Popular Badge */}
                {isHighlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg">
                    {plan.popularBadge || 'Хамгийн их сонгогддог'}
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price display */}
                  <div className="flex items-baseline gap-1.5 mb-6 border-b border-white/10 pb-6">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      {price}
                    </span>
                    <span className="text-sm font-medium text-purple-300">
                      {plan.period}
                    </span>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                      Дагалдах боломжууд:
                    </div>
                    {plan.features?.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0 mt-0.5 border border-purple-500/30">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm text-gray-200 font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div>
                  <a
                    href={plan.ctaUrl || '#waitlist'}
                    className={`w-full block text-center py-3.5 px-6 rounded-full font-bold text-sm transition-all duration-200 shadow-md ${
                      isHighlighted
                        ? 'btn-gradient text-white hover:scale-[1.02]'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    {plan.ctaText || 'Сонгох'}
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Guarantee Footer */}
        <div className="mt-12 text-center text-xs text-gray-400 flex items-center justify-center gap-6 flex-wrap">
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-purple-400" /> Нэг товшилтоор Цуцлах Боломжтой
          </span>
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-pink-400" /> Bank-grade Нууцлал ба Аюулгүй байдал
          </span>
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-emerald-400" /> 24/7 Монгол Хэл дээрх Тусламж
          </span>
        </div>

      </div>
    </section>
  );
}
