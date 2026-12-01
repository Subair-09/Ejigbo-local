import React from 'react';
import { X, Award, Shield, CheckCircle2, MapPin } from 'lucide-react';
import { councilInfo } from '../../data/ejigboData';

export default function ChairmanDetailModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { chairman } = councilInfo;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        {/* Header with Chairman Image and Crest */}
        <div className="relative bg-[#102044] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-white/30 shadow-lg flex-shrink-0 bg-white">
            <img
              src={chairman.image}
              alt={chairman.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="text-center sm:text-left">
            <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#E83225] text-white text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Executive Council Leadership
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              {chairman.name}
            </h2>
            <p className="text-gray-300 text-sm font-medium">
              {chairman.title}
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-xs text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#E83225]" />
              <span>Ejigbo Local Council Development Area</span>
            </div>
          </div>
        </div>

        {/* Speech and Profile Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-left text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div>
            <h3 className="text-sm font-bold text-[#102044] uppercase tracking-wider mb-2">
              Official Welcome Address from the Executive Chairman
            </h3>
            <div className="space-y-3 text-gray-600">
              {chairman.fullSpeech.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-bold text-[#102044] uppercase tracking-wider mb-3">
              Principal Council Executives
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-[#F4F6FA] rounded-xl border border-gray-100">
                <div className="text-[11px] text-gray-500">Vice Chairman</div>
                <div className="font-bold text-[#102044] text-xs mt-0.5">{chairman.viceChairman}</div>
              </div>
              <div className="p-3 bg-[#F4F6FA] rounded-xl border border-gray-100">
                <div className="text-[11px] text-gray-500">Leader of the Council</div>
                <div className="font-bold text-[#102044] text-xs mt-0.5">{chairman.councilLeader}</div>
              </div>
              <div className="p-3 bg-[#F4F6FA] rounded-xl border border-gray-100">
                <div className="text-[11px] text-gray-500">Council Secretary (SLG)</div>
                <div className="font-bold text-[#102044] text-xs mt-0.5">{chairman.secretary}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
