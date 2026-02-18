import type { Metadata } from 'next';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Before & After Gallery – Morpheus8 Results | Mirae Medical Aesthetics',
  description:
    'View real Morpheus8 before and after results at Mirae Medical Aesthetics Singapore. Browse results for face lifting, acne scars, body tightening and neck rejuvenation.',
  alternates: {
    canonical: 'https://www.miraemedicalaesthetics.com.sg/gallery',
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Patient Results
          </span>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Before &amp; After Gallery
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            Real results from real patients at Mirae Medical Aesthetics. All photos are
            unretouched and shared with patient consent.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-[#c9a84c]/10 border-y border-[#c9a84c]/20 py-3">
        <p className="text-center text-[#1a1a2e]/60 text-xs px-4">
          Individual results vary. Photos shared with written patient consent. Treatments performed by MOH-licensed physicians.
        </p>
      </div>

      {/* Gallery */}
      <section className="bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
