import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import DepartmentIcon from './DepartmentIcon';

export default function DepartmentContact({ contactSection, heroImage, onSendMessage }) {
  return (
    <section className="pt-6 pb-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="relative bg-[#0B1B3E] rounded-2xl overflow-hidden shadow-xl border border-blue-950/60">
          {/* Subtle Right-Side Photographic Blend matching reference banners */}
          {heroImage && (
            <div className="absolute inset-0 z-0 pointer-events-none">
              <img
                src={heroImage}
                alt=""
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1B3E] via-[#0B1B3E]/95 to-[#0B1B3E]/70" />
            </div>
          )}

          <div className="relative z-10 px-6 sm:px-10 py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Icon + Heading + Supporting Text */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                <DepartmentIcon name={contactSection.iconName} className="w-6 h-6 text-white" />
              </div>

              <div className="hidden sm:block w-px h-12 bg-white/20 self-center" />

              <div>
                <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white tracking-tight">
                  {contactSection.heading}
                </h2>
                <p className="text-gray-300 text-xs sm:text-sm mt-1">
                  {contactSection.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-[11px] text-gray-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#E83225]" />
                    {contactSection.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#E83225]" />
                    {contactSection.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Red CTA Button */}
            <div className="flex-shrink-0">
              <button
                onClick={onSendMessage}
                className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap group"
              >
                <span>{contactSection.buttonLabel || 'Send a Message'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
