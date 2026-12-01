import React, { useState } from 'react';
import { X, Plus, Save, Trash2, CheckCircle2 } from 'lucide-react';

export default function AdminProjectModal({ projects, onSaveProject, onClose, isOpen }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    title: '',
    category: 'Road Construction',
    status: 'In Progress',
    location: '',
    budget: '',
    completionDate: 'Q2 2027',
    image: '/images/project-road-photo.jpg',
    description: '',
    highlight1: '',
    highlight2: ''
  });

  const [notification, setNotification] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const newProject = {
      id: `proj-${Date.now()}`,
      title: formData.title,
      category: formData.category,
      status: formData.status,
      location: formData.location || 'Ejigbo LCDA Corridor',
      budget: formData.budget || '₦150,000,000',
      completionDate: formData.completionDate,
      image: formData.image,
      description: formData.description || 'Comprehensive council municipal development project.',
      keyHighlights: [
        formData.highlight1 || 'Constructed using reinforced civil engineering standards',
        formData.highlight2 || 'Direct community benefit and economic boost'
      ]
    };

    onSaveProject(newProject);
    setNotification('Project successfully added to the portal!');
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#102044] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-white">Council Administration: Publish Project</h3>
            <p className="text-gray-300 text-xs mt-0.5">Add or update civic infrastructure projects</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-left text-xs sm:text-sm">
          {notification && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{notification}</span>
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Project Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Solar Streetlight Illumination Phase 2"
              className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
              >
                <option value="Road Construction">Road Construction</option>
                <option value="Drainage System">Drainage System</option>
                <option value="Healthcare Facilities">Healthcare Facilities</option>
                <option value="Community Development">Community Development</option>
                <option value="Education & Schools">Education & Schools</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
              >
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Planning Phase">Planning Phase</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Location / Ward</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Bucknor / Oke-Afa Corridor"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Allocated Budget</label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="e.g. ₦180,000,000"
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Representative Image</label>
            <select
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
            >
              <option value="/images/project-road-photo.jpg">Road Construction Photo</option>
              <option value="/images/project-drainage-photo.jpg">Drainage System Photo</option>
              <option value="/images/project-health-photo.jpg">Healthcare Facilities Photo</option>
              <option value="/images/project-community-photo.jpg">Community Development Photo</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Project Summary</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the scope, objectives, and community beneficiaries..."
              className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#E83225] hover:bg-red-700 text-white font-semibold text-xs px-5 py-2.5 rounded-lg shadow-sm transition"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Publish to Portal</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
