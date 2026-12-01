import React from 'react';
import { X, CheckCircle, Shield, Award } from 'lucide-react';

export default function PillarDetailModal({ pillar, onClose }) {
  if (!pillar) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col">
        {/* Header */}
        <div className="bg-[#102044] text-white p-6 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-12 h-12 rounded-full bg-[#E83225] flex items-center justify-center mx-auto mb-3 text-white shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-white">{pillar.title}</h3>
          <p className="text-gray-300 text-xs mt-1">{pillar.subtitle}</p>
        </div>

        {/* Content */}
        <div className="p-6 text-left space-y-4">
          <div>
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Strategic Council Objective
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed font-medium">
              {pillar.description}
            </p>
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-2">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Implementation Metrics
            </h4>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Transparent quarterly town-hall performance reporting</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Direct citizen feedback integration across all wards</span>
            </div>
          </div>
        </div>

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
