'use client';

import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission — replace with actual API call or form handler
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <div className="bg-[#1a1a2e] rounded-2xl p-8 md:p-10 text-center">
        <div className="text-5xl mb-4">✨</div>
        <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-2xl font-bold mb-3">
          Thank You!
        </h3>
        <p className="text-white/70 leading-relaxed mb-6">
          We&apos;ve received your enquiry and will be in touch within 24 hours. For a faster
          response, WhatsApp Dr Lau&apos;s team directly.
        </p>
        <a
          href="https://wa.me/6589713116"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] transition-colors"
        >
          💬 WhatsApp +65 8971 3116
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#1a1a2e] rounded-2xl p-8 md:p-10 space-y-5">
      <div className="mb-2">
        <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-xl font-semibold">
          Send Us an Enquiry
        </h3>
        <p className="text-white/40 text-xs mt-1">
          Dr Lau&apos;s team will respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-white/70 text-sm mb-1.5" htmlFor="name">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Jane Tan"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors text-sm"
          />
        </div>
        <div>
          <label className="block text-white/70 text-sm mb-1.5" htmlFor="phone">
            WhatsApp / Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+65 9123 4567"
            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-white/70 text-sm mb-1.5" htmlFor="email">
          Email Address *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="jane@email.com"
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors text-sm"
        />
      </div>

      <div>
        <label className="block text-white/70 text-sm mb-1.5" htmlFor="treatment">
          Treatment of Interest
        </label>
        <select
          id="treatment"
          name="treatment"
          value={formData.treatment}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg bg-[#1a1a2e] border border-white/20 text-white focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors text-sm"
        >
          <option value="">Select a treatment</option>
          <option value="morpheus8">Morpheus8 RF Microneedling</option>
          <option value="morpheus8-exosomes">Morpheus8 + Edelweiss Exosomes</option>
          <option value="pico-exosomes">Pico Laser + Exosomes</option>
          <option value="pdo-threadlift">PDO Liquid Threadlift</option>
          <option value="oligio">Oligio (Korean Thermage)</option>
          <option value="other">Other / Not Sure</option>
        </select>
      </div>

      <div>
        <label className="block text-white/70 text-sm mb-1.5" htmlFor="message">
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your skin concerns or any questions you have..."
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c] transition-colors text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3.5 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] disabled:opacity-60 transition-colors text-sm tracking-wide"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Enquiry'}
      </button>

      <p className="text-white/30 text-xs text-center">
        Prefer to chat? WhatsApp us at{' '}
        <a href="https://wa.me/6589713116" className="text-[#c9a84c] hover:underline">
          +65 8971 3116
        </a>
      </p>
    </form>
  );
}
