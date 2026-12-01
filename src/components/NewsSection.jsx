import React from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { newsData } from '../data/ejigboData';

export default function NewsSection({ onSelectNews }) {
  return (
    <section id="news-section" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102044] tracking-tight">
            Latest News & Events
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-500 font-normal">
            Stay updated with the latest news and events in Ejigbo LCDA.
          </p>
        </div>

        {/* 3 News Cards in a Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((news) => (
            <div
              key={news.id}
              onClick={() => onSelectNews(news)}
              className="group bg-white border border-gray-100/90 rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
            >
              {/* Featured Image with Date Badge Overlay */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Date Badge in Dark Box matching reference */}
                <div className="absolute top-3 left-3 bg-[#102044]/90 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-[#E83225]" />
                  <span>{news.badge}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-[#102044] text-base leading-snug group-hover:text-[#E83225] transition-colors mb-2.5 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                {/* Red "Read More →" Link matching reference */}
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center gap-1 text-xs font-semibold text-[#E83225] group-hover:underline">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
