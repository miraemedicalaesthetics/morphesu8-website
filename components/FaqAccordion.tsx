'use client';

import { useState } from 'react';

interface FaqItem {
  q: string;
  a: string;
}

function FaqItem({ q, a }: FaqItem) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#1a1a2e]/10 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between py-5 text-left gap-4 group"
        aria-expanded={open}
      >
        <span className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold text-base md:text-lg leading-snug group-hover:text-[#c9a84c] transition-colors">
          {q}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border border-[#1a1a2e]/20 flex items-center justify-center text-[#c9a84c] transition-transform duration-300 text-sm ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-[500px] pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-[#1a1a2e]/70 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#1a1a2e]/5 px-6 md:px-10 divide-y divide-[#1a1a2e]/10">
      {faqs.map(({ q, a }) => (
        <FaqItem key={q} q={q} a={a} />
      ))}
    </div>
  );
}
