import React, { useState } from 'react';
import { X, Search, Building2, Briefcase, Newspaper, ArrowRight } from 'lucide-react';
import { departmentsData, newsData } from '../../data/ejigboData';

export default function SearchModal({
  isOpen,
  onClose,
  projects,
  onSelectDepartment,
  onSelectProject,
  onSelectNews
}) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingDepartments = q
    ? departmentsData.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.shortDesc.toLowerCase().includes(q) ||
          d.responsibilities.some((r) => r.toLowerCase().includes(q))
      )
    : [];

  const matchingProjects = q
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : [];

  const matchingNews = q
    ? newsData.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q)
      )
    : [];

  const totalResults =
    matchingDepartments.length + matchingProjects.length + matchingNews.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search departments, projects, news, services..."
            className="w-full text-sm sm:text-base text-gray-900 focus:outline-none placeholder:text-gray-400"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold text-gray-500 hover:text-gray-800 px-2 py-1"
          >
            Esc
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-left max-h-[60vh]">
          {!q ? (
            <div className="py-8 text-center text-gray-400 text-xs">
              <p>Type keywords to search the official portal</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {['Health', 'Roads', 'Finance', 'Drainage', 'Sanitation', 'Forum'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-[11px]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-8 text-center text-gray-400 text-xs">
              No direct matches found for "{query}". Try checking your spelling or search another keyword.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Departments */}
              {matchingDepartments.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Departments ({matchingDepartments.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchingDepartments.map((dept) => (
                      <button
                        key={dept.id}
                        onClick={() => {
                          onClose();
                          onSelectDepartment(dept);
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-[#F4F6FA] flex items-center justify-between group transition"
                      >
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#102044] group-hover:text-[#E83225]">
                            {dept.name}
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-1">{dept.shortDesc}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#E83225] group-hover:translate-x-1 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {matchingProjects.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Projects ({matchingProjects.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchingProjects.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => {
                          onClose();
                          onSelectProject(proj);
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-[#F4F6FA] flex items-center justify-between group transition"
                      >
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#102044] group-hover:text-[#E83225]">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-1">{proj.category} • {proj.status}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#E83225] group-hover:translate-x-1 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* News */}
              {matchingNews.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Newspaper className="w-3.5 h-3.5" />
                    <span>News & Press Releases ({matchingNews.length})</span>
                  </div>
                  <div className="space-y-1">
                    {matchingNews.map((news) => (
                      <button
                        key={news.id}
                        onClick={() => {
                          onClose();
                          onSelectNews(news);
                        }}
                        className="w-full text-left p-2.5 rounded-lg hover:bg-[#F4F6FA] flex items-center justify-between group transition"
                      >
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#102044] group-hover:text-[#E83225]">
                            {news.title}
                          </div>
                          <div className="text-[11px] text-gray-500 line-clamp-1">{news.date}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#E83225] group-hover:translate-x-1 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
