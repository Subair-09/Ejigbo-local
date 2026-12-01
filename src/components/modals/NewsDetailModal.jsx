import React from 'react';
import { X, Calendar, User, Share2, ArrowLeft } from 'lucide-react';

export default function NewsDetailModal({ news, onClose }) {
  if (!news) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        {/* Header Photo */}
        <div className="relative h-60 sm:h-72 w-full bg-[#102044] overflow-hidden flex-shrink-0">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#E83225] text-white text-[11px] font-bold mb-2">
              <Calendar className="w-3 h-3" />
              <span>{news.date}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight">
              {news.title}
            </h2>
          </div>
        </div>

        {/* Article Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-left">
          <div className="flex items-center justify-between text-xs text-gray-500 pb-3 border-b border-gray-100">
            <span className="flex items-center gap-1.5 font-medium">
              <User className="w-3.5 h-3.5 text-[#E83225]" />
              {news.author || 'Ejigbo LCDA Press Bureau'}
            </span>
            <span className="bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">
              Official Press Release
            </span>
          </div>

          <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-3 text-xs sm:text-sm">
            {news.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-[#F4F6FA] border border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-600 font-medium">
              Share this official report with community members:
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => alert('Link copied to clipboard!')}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded text-xs font-semibold hover:bg-gray-50 flex items-center gap-1 text-[#102044]"
              >
                <Share2 className="w-3 h-3 text-[#E83225]" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#102044] hover:bg-[#1a3164] text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition"
          >
            Back to News
          </button>
        </div>
      </div>
    </div>
  );
}
