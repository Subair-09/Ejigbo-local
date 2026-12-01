import React from 'react';
import { Users, Target, Handshake, Landmark, MapPin, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { councilInfo } from '../../data/ejigboData';

export default function AboutView({ onSelectDepartment, onOpenChairmanModal }) {
  const { chairman, pillars } = councilInfo;

  const wards = [
    { code: "Ward A", name: "Ejigbo Central", desc: "Core historic district, council secretariat, central market hubs." },
    { code: "Ward B", name: "Ajao Estate", desc: "Prime commercial, hospitality, airport corridor, and residential estate." },
    { code: "Ward C", name: "Ilamose", desc: "Fast-developing residential community with thriving SME enterprises." },
    { code: "Ward D", name: "Oke-Afa", desc: "Major transit junction, historic link to Isolo, civic and recreational facilities." },
    { code: "Ward E", name: "Bucknor", desc: "Dynamic residential neighborhood with active community CDAs." },
    { code: "Ward F", name: "Fagbile / Low Cost", desc: "Organized housing schemes, family neighborhoods, and educational institutions." }
  ];

  return (
    <div className="py-12 bg-white animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Breadcrumb & Title */}
        <div className="mb-10 text-left">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E83225] font-semibold">About Ejigbo LCDA</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
            About Ejigbo Local Council Development Area
          </h1>
          <p className="text-gray-500 text-sm mt-1 max-w-2xl">
            A vibrant, culturally diverse, and forward-looking local government in the heart of Lagos State, Nigeria.
          </p>
        </div>

        {/* Overview & History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 text-left space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <h2 className="text-xl font-bold text-[#102044]">
              Historic Background & Civic Identity
            </h2>
            <p>
              Ejigbo Local Council Development Area (LCDA) was carved out to bring government closer to the grassroots, decentralize developmental administration, and deliver impactful socio-economic infrastructure to residents.
            </p>
            <p>
              Strategically positioned along crucial commercial corridors connecting Oshodi-Isolo, Alimosho, and the Murtala Muhammed International Airport axis, Ejigbo is a melting pot of enterprise, rich cultural heritage, and resilient civic community spirit.
            </p>
            <p>
              Under the visionary leadership of Executive Chairman <strong>Aare Taoheed Adebayo Taiwo</strong>, the council is focused on modern urban regeneration, youth digital capacity building, qualitative primary health care delivery, and sound fiscal management.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#091A3C] text-white p-6 sm:p-8 rounded-2xl shadow-xl text-left border border-blue-900/40">
              <div className="w-10 h-10 rounded-xl bg-[#E83225] flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Council Leadership Charter</h3>
              <p className="text-gray-300 text-xs leading-relaxed mb-4">
                "Our sacred covenant with the good people of Ejigbo is to ensure that every kobo of taxpayers' revenue translates directly to quality roads, safe communities, and brighter futures for our children."
              </p>
              <div className="text-xs font-semibold text-white">Aare Taoheed Adebayo Taiwo</div>
              <div className="text-[11px] text-gray-400">Executive Chairman, Ejigbo LCDA</div>
            </div>
          </div>
        </div>

        {/* Council Wards */}
        <div className="mb-16 text-left">
          <h2 className="text-xl sm:text-2xl font-bold text-[#102044] mb-2">
            Political Wards & Communities
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm mb-6">
            Ejigbo LCDA is structured into six official administrative wards:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {wards.map((ward, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-200 bg-[#F4F6FA] hover:border-red-200 transition">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-900/10 text-blue-950">
                    {ward.code}
                  </span>
                  <MapPin className="w-3.5 h-3.5 text-[#E83225]" />
                </div>
                <h3 className="font-bold text-[#102044] text-sm mt-1">{ward.name}</h3>
                <p className="text-xs text-gray-600 mt-1">{ward.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
