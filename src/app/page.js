'use client';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import FeaturesSection from '../components/FeaturesSection';
import AboutSection from '../components/AboutSection';
import PricingSection from '../components/PricingSection';
import Footer from '../components/Footer';

export default function Home() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/config', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load landing config:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070714] flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
          <span className="text-purple-300 font-medium">Bguur Landing ачаалж байна...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070714] text-gray-100 flex flex-col selection:bg-purple-500 selection:text-white">
      <Navbar navbarData={config?.navbar} />
      <main className="flex-1">
        <HeroSection heroData={config?.hero} />
        <HowItWorksSection data={config?.howItWorks} />
        <FeaturesSection data={config?.features} />
        <AboutSection data={config?.about} />
        <PricingSection data={config?.pricing} />
      </main>
      <Footer data={config?.ctaSection} footerData={config?.footer} navbarData={config?.navbar} />
    </div>
  );
}
