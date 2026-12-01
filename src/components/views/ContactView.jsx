import React, { useState } from 'react';
import { ChevronRight, MapPin, Phone, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { councilInfo } from '../../data/ejigboData';

export default function ContactView({ onOpenReportModal }) {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="py-12 bg-white animate-in fade-in duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="mb-10 text-left">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E83225] font-semibold">Contact Secretariat</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102044]">
            Contact Ejigbo LCDA Secretariat
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Get in touch with council officials or submit official administrative inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left Column: Contact Cards & Office Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F4F6FA] p-6 rounded-2xl border border-gray-200 space-y-5">
              <h2 className="text-lg font-bold text-[#102044]">
                Secretariat Headquarters
              </h2>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                <MapPin className="w-5 h-5 text-[#E83225] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102044]">Official Council Address</div>
                  <p className="text-gray-600 mt-0.5">{councilInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                <Phone className="w-5 h-5 text-[#E83225] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102044]">Telephone Inquiries</div>
                  <p className="text-gray-600 mt-0.5">{councilInfo.phone}</p>
                  <p className="text-gray-500 text-xs">{councilInfo.altPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                <Mail className="w-5 h-5 text-[#E83225] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102044]">Official Email Correspondence</div>
                  <p className="text-gray-600 mt-0.5">{councilInfo.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-gray-700">
                <Clock className="w-5 h-5 text-[#E83225] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#102044]">Working Hours</div>
                  <p className="text-gray-600 mt-0.5">{councilInfo.hours}</p>
                  <p className="text-gray-400 text-xs">Closed on public holidays & weekends</p>
                </div>
              </div>
            </div>

            {/* Emergency Hotlines Box */}
            <div className="bg-[#102044] text-white p-5 rounded-2xl">
              <h3 className="font-bold text-sm text-white mb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E83225]" />
                Lagos Emergency Toll-Free Lines
              </h3>
              <p className="text-xs text-gray-300 mb-3">
                For urgent life-threatening emergencies, ambulance, or police intervention:
              </p>
              <div className="flex gap-4">
                <a href="tel:767" className="bg-[#E83225] text-white font-black text-sm px-4 py-2 rounded-lg">
                  Dial 767
                </a>
                <a href="tel:112" className="bg-white/20 hover:bg-white/30 text-white font-black text-sm px-4 py-2 rounded-lg">
                  Dial 112
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive General Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm">
              <h2 className="text-xl font-bold text-[#102044] mb-2">
                Send an Official Message
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Have a question, feedback, or administrative inquiry? Fill out the form below.
              </p>

              {sent ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-base font-bold text-emerald-900">Message Dispatched</h3>
                  <p className="text-xs text-emerald-700">
                    Your inquiry has been routed to the Council Information Bureau. Our desk will contact you via email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Adeola Johnson"
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 0802 000 0000"
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-1">Inquiry Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. Business Premises License"
                        className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please write your detailed message or enquiry..."
                      className="w-full border border-gray-300 rounded-lg p-2.5 text-xs sm:text-sm focus:ring-2 focus:ring-[#E83225] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={onOpenReportModal}
                      className="text-xs font-semibold text-[#E83225] hover:underline"
                    >
                      Need to lodge a community complaint instead?
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#E83225] hover:bg-[#c92419] text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-sm transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
