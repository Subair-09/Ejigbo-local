import React from 'react';
import { X, HelpCircle, Shield, FileText } from 'lucide-react';

export default function PrivacyFaqModal({ mode, onClose }) {
  if (!mode) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[85vh]">
        <div className="bg-[#102044] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {mode === 'faq' ? (
              <HelpCircle className="w-5 h-5 text-[#E83225]" />
            ) : (
              <Shield className="w-5 h-5 text-[#E83225]" />
            )}
            <h3 className="font-extrabold text-base text-white">
              {mode === 'faq' ? 'Frequently Asked Questions (FAQs)' : 'Citizen Privacy Policy & Terms'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-left text-xs sm:text-sm text-gray-700 space-y-4">
          {mode === 'faq' ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-[#102044]">How do I obtain a Local Government Certificate of Origin?</h4>
                <p className="text-gray-600 mt-1">Visit the Administration Department at the Secretariat with your birth certificate, passport photograph, and identification. Processing typically takes 24–48 hours.</p>
              </div>
              <div>
                <h4 className="font-bold text-[#102044]">When does the monthly environmental sanitation take place?</h4>
                <p className="text-gray-600 mt-1">The official sanitation exercise is held on the last Saturday of every month from 7:00 AM to 10:00 AM across all council wards and commercial areas.</p>
              </div>
              <div>
                <h4 className="font-bold text-[#102044]">How do I pay council rates and business permit levies?</h4>
                <p className="text-gray-600 mt-1">All payments are made exclusively into official Lagos State / Ejigbo LCDA automated bank revenue accounts. Never pay cash to revenue agents on the street.</p>
              </div>
              <div>
                <h4 className="font-bold text-[#102044]">How can I register my Community Development Association (CDA)?</h4>
                <p className="text-gray-600 mt-1">Contact the Community Development Department at the Secretariat to obtain the official CDA constitution format and registration guidelines.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p>Ejigbo Local Council Development Area is committed to upholding the confidentiality and data integrity of all residents utilizing our digital portals and rapid response services.</p>
              <h4 className="font-bold text-[#102044] pt-2">Data Collection & Civic Use</h4>
              <p className="text-gray-600">Information submitted via our "Report an Issue" or contact desks is strictly utilized to resolve community grievances, dispatch maintenance teams, and provide feedback to residents.</p>
              <h4 className="font-bold text-[#102044] pt-2">Official Communications</h4>
              <p className="text-gray-600">The council will never request residents' private banking pins or confidential financial passwords through online forms or SMS.</p>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#102044] text-white text-xs font-semibold px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
