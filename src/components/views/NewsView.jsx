import React from 'react';
import { Calendar, ChevronRight, ArrowRight, Clock, MapPin } from 'lucide-react';
import { newsData, upcomingEvents } from '../../data/ejigboData';

export default function NewsView({ onSelectNews }) {
  return (
    <div className="py-12 bg-white animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E83225] font-semibold">News & Events</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
            Official News, Press Releases & Events
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Stay informed with verified communications and announcements from the council secretariat.
          </p>
        </div>

        {/* 2 Column Layout: News Articles on Left (8 cols), Upcoming Calendar on Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Main News Articles */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-xl font-bold text-[#102044] mb-4">
              Latest Press Statements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {newsData.map((news) => (
                <div
                  key={news.id}
                  onClick={() => onSelectNews(news)}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition cursor-pointer flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-[#102044]/90 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#E83225]" />
                        <span>{news.badge}</span>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-base text-[#102044] group-hover:text-[#E83225] transition-colors leading-snug line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-3 leading-relaxed">
                        {news.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex items-center gap-1 text-xs font-semibold text-[#E83225]">
                    <span>Read Full Statement</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events Calendar */}
          <div className="lg:col-span-4">
            <div className="bg-[#F4F6FA] p-6 rounded-2xl border border-gray-200 sticky top-24">
              <h2 className="text-lg font-bold text-[#102044] mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#E83225]" />
                Upcoming Council Calendar
              </h2>

              <div className="space-y-4">
                {upcomingEvents.map((evt) => (
                  <div key={evt.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-2xs">
                    <span className="inline-block text-[10px] font-bold text-[#E83225] bg-red-50 px-2 py-0.5 rounded mb-1">
                      {evt.date}
                    </span>
                    <h3 className="font-bold text-xs text-[#102044] leading-snug">
                      {evt.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mt-1.5">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-500 mt-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span>{evt.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
