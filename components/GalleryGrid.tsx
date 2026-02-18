'use client';

import { useState } from 'react';
import Link from 'next/link';

const categories = ['All', 'Face', 'Body', 'Neck'] as const;
type Category = (typeof categories)[number];

interface GalleryItem {
  id: number;
  category: Exclude<Category, 'All'>;
  title: string;
  sessions: string;
  detail: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, category: 'Face', title: 'Lower Face Tightening', sessions: '3 sessions', detail: 'Jowl reduction & jawline definition' },
  { id: 2, category: 'Face', title: 'Acne Scar Treatment', sessions: '2 sessions', detail: 'Textural improvement across cheeks' },
  { id: 3, category: 'Body', title: 'Abdominal Tightening', sessions: '3 sessions', detail: 'Post-pregnancy skin laxity' },
  { id: 4, category: 'Face', title: 'Mid-Face Lift', sessions: '3 sessions', detail: 'Cheek lifting & wrinkle reduction' },
  { id: 5, category: 'Neck', title: 'Neck & Jawline', sessions: '2 sessions', detail: 'Platysmal band reduction' },
  { id: 6, category: 'Body', title: 'Inner Thigh Tightening', sessions: '2 sessions', detail: 'Skin laxity & texture improvement' },
  { id: 7, category: 'Face', title: 'Full Face Rejuvenation', sessions: '3 sessions', detail: 'Overall skin quality & tightness' },
  { id: 8, category: 'Neck', title: 'Décolletage Smoothing', sessions: '2 sessions', detail: 'Crepey skin & wrinkle reduction' },
  { id: 9, category: 'Body', title: 'Upper Arm Tightening', sessions: '2 sessions', detail: 'Bat wing reduction' },
  { id: 10, category: 'Face', title: 'Under Eye Treatment', sessions: '2 sessions', detail: 'Fine lines & skin laxity' },
  { id: 11, category: 'Body', title: 'Stretch Mark Reduction', sessions: '3 sessions', detail: 'Abdomen & flank area' },
  { id: 12, category: 'Neck', title: 'Full Neck Tightening', sessions: '3 sessions', detail: 'Sagging neck skin & definition' },
];

const placeholderColors = ['#1a1a2e', '#16213e', '#0f0f23', '#1e1e3a'];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Filter */}
      <div className="py-10">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-[#1a1a2e] text-[#c9a84c]'
                  : 'bg-white border border-[#1a1a2e]/20 text-[#1a1a2e]/70 hover:border-[#1a1a2e]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="pb-20 md:pb-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden shadow-sm border border-[#1a1a2e]/5 card-hover bg-white"
            >
              <div
                className="relative h-56 flex items-end"
                style={{ background: placeholderColors[item.id % placeholderColors.length] }}
              >
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2 py-0.5 bg-black/50 text-white text-xs rounded">Before</span>
                  <span className="px-2 py-0.5 bg-[#c9a84c] text-[#1a1a2e] text-xs rounded font-medium">After</span>
                </div>
                <div className="absolute inset-y-0 left-1/2 w-px bg-white/30" />
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 bg-[#c9a84c]/20 border border-[#c9a84c]/40 text-[#c9a84c] text-xs rounded">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 w-full">
                  <p className="text-white/50 text-xs">Photo available during consultation</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold text-base">
                  {item.title}
                </h3>
                <p className="text-[#1a1a2e]/50 text-xs mt-1">{item.detail}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[#c9a84c] text-xs font-medium">{item.sessions}</span>
                  <span className="text-[#1a1a2e]/30 text-xs">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[#1a1a2e]/40 py-16">No results in this category.</p>
        )}
      </div>

      {/* Photo Policy Note */}
      <section className="py-12 bg-[#1a1a2e] rounded-2xl">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl font-bold text-white mb-4">
            View Full Before &amp; After Photos
          </h2>
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            To protect patient privacy, our complete before &amp; after photo library is available
            for viewing during your in-clinic consultation. Our patient coordinator will be happy
            to show you results relevant to your specific concern.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] transition-colors text-sm tracking-wide"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
