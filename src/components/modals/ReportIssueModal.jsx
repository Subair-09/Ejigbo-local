import React, { useState } from 'react';
import { X, Send, AlertTriangle, CheckCircle, FileText, MapPin, Phone, User, Mail, ShieldAlert } from 'lucide-react';

export default function ReportIssueModal({
  isOpen,
  onClose,
  initialType = 'complaint',
  targetDepartment = null
}) {
  const [formType, setFormType] = useState(initialType);
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    ward: 'Ward A (Ejigbo Central)',
    category: 'Roads & Potholes',
    location: '',
    description: '',
    urgency: 'Medium'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.description.trim()) {
      return;
    }

    const randomTicket = `EJG-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTicket({
      id: randomTicket,
      date: new Date().toLocaleDateString('en-GB'),
      category: formData.category,
      name: formData.name
    });
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      ward: 'Ward A (Ejigbo Central)',
      category: 'Roads & Potholes',
      location: '',
      description: '',
      urgency: 'Medium'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="bg-[#102044] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E83225] flex items-center justify-center text-white">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                {targetDepartment
                  ? `Message: ${targetDepartment}`
                  : formType === 'complaint'
                    ? 'Citizen Grievance & Issue Portal'
                    : 'Public Assistance Desk'}
              </h3>
              <p className="text-gray-300 text-xs">
                {targetDepartment
                  ? `Direct Departmental Desk — Ejigbo LCDA Secretariat`
                  : 'Ejigbo LCDA Rapid Response System'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab switch between Complaint & Assistance */}
        {!submittedTicket && (
          <div className="flex border-b border-gray-200 bg-gray-50 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFormType('complaint')}
              className={`flex-1 py-3 text-center transition ${
                formType === 'complaint'
                  ? 'bg-white text-[#E83225] border-b-2 border-[#E83225]'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Report an Issue / Complaint
            </button>
            <button
              type="button"
              onClick={() => setFormType('assistance')}
              className={`flex-1 py-3 text-center transition ${
                formType === 'assistance'
                  ? 'bg-white text-[#E83225] border-b-2 border-[#E83225]'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Request Public Assistance
            </button>
          </div>
        )}

        {/* Success Confirmation View */}
        {submittedTicket ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-extrabold text-[#102044]">
              Submission Received Successfully
            </h3>

            <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-gray-900">{submittedTicket.name}</strong>. Your report has been dispatched to the relevant department and Council Rapid Response team.
            </p>

            <div className="bg-[#F4F6FA] p-4 rounded-xl border border-gray-200 inline-block text-left w-full max-w-sm">
              <div className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">
                Official Tracking Reference
              </div>
              <div className="text-lg font-black text-[#E83225] tracking-widest mt-0.5">
                {submittedTicket.id}
              </div>
              <div className="text-xs text-gray-500 mt-2 flex justify-between">
                <span>Date: {submittedTicket.date}</span>
                <span>Category: {submittedTicket.category}</span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400">
              You will receive SMS notifications on progress to your phone number.
            </p>

            <button
              onClick={handleReset}
              className="w-full bg-[#102044] hover:bg-[#1a3164] text-white font-semibold text-xs py-3 rounded-lg transition"
            >
              Done & Return to Website
            </button>
          </div>
        ) : (
          /* Form Body */
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-left text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Babatunde Adeleke"
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Email Address (Optional)</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@email.com"
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Council Ward</label>
                <select
                  value={formData.ward}
                  onChange={(e) => setFormData({ ...formData, ward: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                >
                  <option value="Ward A (Ejigbo Central)">Ward A (Ejigbo Central)</option>
                  <option value="Ward B (Ajao Estate)">Ward B (Ajao Estate)</option>
                  <option value="Ward C (Ilamose)">Ward C (Ilamose)</option>
                  <option value="Ward D (Oke-Afa)">Ward D (Oke-Afa)</option>
                  <option value="Ward E (Bucknor)">Ward E (Bucknor)</option>
                  <option value="Ward F (Fagbile / Low Cost)">Ward F (Fagbile / Low Cost)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                >
                  {formType === 'complaint' ? (
                    <>
                      <option value="Roads & Potholes">Roads & Potholes</option>
                      <option value="Blocked Drain / Flooding">Blocked Drain / Flooding</option>
                      <option value="Street Lighting Issue">Street Lighting Issue</option>
                      <option value="Refuse Evacuation / PSP">Refuse Evacuation / PSP</option>
                      <option value="Health Center Service">Health Center Service</option>
                      <option value="Illegal Construction / Setback">Illegal Construction / Setback</option>
                      <option value="Market Dispute">Market Dispute</option>
                    </>
                  ) : (
                    <>
                      <option value="Vocational Skills Training">Vocational Skills Training</option>
                      <option value="Maternal & Child Health Support">Maternal & Child Health Support</option>
                      <option value="Senior Citizens Welfare">Senior Citizens Welfare</option>
                      <option value="Youth Tech Empowerment">Youth Tech Empowerment</option>
                      <option value="Agricultural Seeds & Support">Agricultural Seeds & Support</option>
                      <option value="Business Permit Guidance">Business Permit Guidance</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Specific Location / Street *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Near NNPC Filling Station"
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Detailed Description of the Issue / Request *
              </label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Please describe the situation, landmark, and any relevant details..."
                className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
              />
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-sm transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Grievance</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
