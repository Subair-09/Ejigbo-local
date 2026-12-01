import React from 'react';
import { ArrowRight, Users, Target, Handshake, Landmark } from 'lucide-react';
import { councilInfo } from '../data/ejigboData';

export default function ChairmanSection({ onOpenChairmanModal, onOpenPillarModal }) {
  const { chairman, pillars } = councilInfo;

  // Icon mapping helper
  const getIcon = (name) => {
    switch (name) {
      case 'Users':
        return <Users className="w-7 h-7 text-[#102044]" />;
      case 'Target':
        return <Target className="w-7 h-7 text-[#102044]" />;
      case 'Handshake':
        return <Handshake className="w-7 h-7 text-[#102044]" />;
      case 'Landmark':
        return <Landmark className="w-7 h-7 text-[#102044]" />;
      default:
        return <Target className="w-7 h-7 text-[#102044]" />;
    }
  };

  return (
    <section id="chairman-section" className="py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* COLUMN 1: Official Chairman Portrait (4 cols on lg) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative group w-full max-w-sm sm:max-w-xs md:max-w-sm">
              <div className="overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-[#F4F6FA]">
                <img
                  src={chairman.image}
                  alt={chairman.name}
                  className="w-full h-[320px] sm:h-[350px] object-cover object-top group-hover:scale-102 transition-transform duration-300"
                />
              </div>
              {/* Subtle Nigerian flag accent badge on corner */}
              <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-sm border border-gray-100 text-[11px] font-semibold text-[#102044] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block" />
                <span>Executive Chairman</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Welcome Copy & Bio (4 cols on lg) */}
          <div className="lg:col-span-4 text-left">
            {/* Small red decorative accent line */}
            <div className="w-10 h-1 bg-[#E83225] rounded-full mb-3.5" />

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] mb-3.5 leading-snug">
              {chairman.welcomeHeading}
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed mb-6 font-normal">
              {chairman.welcomeQuote}
            </p>

            <div className="mb-6">
              <div className="text-base font-bold text-[#102044]">
                {chairman.name}
              </div>
              <div className="text-xs text-gray-500 italic mt-0.5 font-medium">
                {chairman.title}
              </div>
            </div>

            {/* Red "Learn More →" button */}
            <button
              onClick={onOpenChairmanModal}
              className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-md transition-all duration-200 shadow-sm hover:shadow group"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* COLUMN 3: 4 Strategic Pillar Cards (4 cols on lg) */}
          <div className="lg:col-span-4" id="pillars-section">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  onClick={() => onOpenPillarModal(pillar)}
                  className="bg-[#F4F6FA] hover:bg-[#ebf0f8] border border-gray-100/80 rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm group min-h-[145px]"
                >
                  <div className="mb-2.5 p-2 rounded-full bg-white shadow-xs group-hover:scale-110 transition-transform">
                    {getIcon(pillar.iconName)}
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#102044] group-hover:text-[#E83225] transition-colors leading-tight mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500 font-medium leading-tight">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
