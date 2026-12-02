'use client';

import React, { useState, useEffect } from 'react';
import { X, Send, Globe, Megaphone, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

export type InquiryType = 'EXPORT' | 'ADVERTISE';

export function openInquiryModal(type: InquiryType) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-inquiry-modal', { detail: { type } }));
  }
}

export default function InquiryModal() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<InquiryType>('EXPORT');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ type?: InquiryType }>;
      setType(customEvent.detail?.type === 'ADVERTISE' ? 'ADVERTISE' : 'EXPORT');
      setFeedback(null);
      setMessage('');
      if (user) {
        setName(`${user.firstName || ''} ${user.lastName || ''}`.trim());
        setEmail(user.email || '');
      }
      setIsOpen(true);
    };

    window.addEventListener('open-inquiry-modal', handler);
    return () => window.removeEventListener('open-inquiry-modal', handler);
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, name, email, message }),
      });

      const data = await res.json();
      if (res.ok) {
        setFeedback({
          kind: 'success',
          text: data.message || 'Thank you! Your details have been sent to the Admin team.',
        });
        setMessage('');
      } else {
        setFeedback({
          kind: 'error',
          text: data.error || 'Failed to send your inquiry.',
        });
      }
    } catch {
      setFeedback({
        kind: 'error',
        text: 'Network error. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const isExport = type === 'EXPORT';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 text-gray-900 space-y-4 animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isExport ? 'bg-blue-50 text-[#0052CC]' : 'bg-amber-50 text-[#B45309]'
              }`}
            >
              {isExport ? <Globe className="w-5 h-5" /> : <Megaphone className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-black text-base text-[#021838]">
                {isExport ? 'Ceylon Export Hub Inquiry' : 'Advertise With Us Inquiry'}
              </h3>
              <p className="text-[11px] text-gray-500 font-medium">
                {isExport
                  ? 'Fill in your details to get full Ceylon Export Hub details.'
                  : 'Fill in your details to inquire about advertising on VENTERPRISE.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
              feedback.kind === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            {feedback.kind === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-bold text-gray-700 block mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:outline-none focus:border-[#0052CC] focus:bg-white"
            />
          </div>

          <div>
            <label className="font-bold text-gray-700 block mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:outline-none focus:border-[#0052CC] focus:bg-white"
            />
          </div>

          <div>
            <label className="font-bold text-gray-700 block mb-1">
              {isExport ? 'Export Inquiry / Details Needed *' : 'Advertising Message / Details *'}
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isExport
                  ? 'Tell us what products or export details you would like to know about...'
                  : 'Tell us about your brand, products, or advertisement requirements...'
              }
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-medium text-gray-900 focus:outline-none focus:border-[#0052CC] focus:bg-white resize-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 bg-[#021838] hover:bg-[#0052CC] text-white rounded-xl font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
