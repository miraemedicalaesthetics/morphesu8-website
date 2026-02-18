import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Dr Cherie Lau | MIRAE Medical Aesthetics Singapore',
  description:
    'Meet Dr Cherie Lau — Medical Director of MIRAE Medical Aesthetics. SMC & UK GMC registered, Queen Mary University graduate, fellowship in Seoul, 15,000+ aesthetic procedures.',
  alternates: {
    canonical: 'https://www.miraeaesthetics.sg/about',
  },
};

const credentials = [
  { label: 'Medical Registration', value: 'Singapore Medical Council (SMC)' },
  { label: 'International Registration', value: 'UK General Medical Council (GMC)' },
  { label: 'Accreditation', value: "Singapore's Aesthetic Practice Oversight Committee (APOC)" },
  { label: 'Undergraduate', value: 'MBBS with Distinction — Queen Mary University of London' },
  { label: 'Advanced Training', value: 'Fellowship in Seoul — facial assessment, contouring & collagen-stimulating treatments' },
  { label: 'Postgraduate', value: 'Advanced qualifications in medicine, dermatology & aesthetic medicine' },
];

const approach = [
  {
    title: 'Evidence-Based Medicine',
    desc: 'Every treatment protocol at MIRAE is grounded in peer-reviewed clinical evidence. Dr Lau selects only devices and techniques with robust safety and efficacy data.',
  },
  {
    title: 'Korean Aesthetic Artistry',
    desc: 'Trained in Seoul, Dr Lau brings the refinement and precision of Korean aesthetic medicine — known globally for its nuanced approach to facial proportion and skin quality.',
  },
  {
    title: 'Personalised Assessment',
    desc: 'No two faces, skin types, or goals are the same. Dr Lau conducts thorough consultations before every treatment — assessing structure, tone, and concern in detail.',
  },
  {
    title: 'Natural Results First',
    desc: 'Our goal is never dramatic transformation. Dr Lau\'s philosophy is enhancement that looks effortless — skin that glows, features that are balanced, results that complement you.',
  },
];

const treatments = [
  'Morpheus8 RF Microneedling',
  'Morpheus8 + Edelweiss ExoPRO™ Exosomes',
  'Pico Laser + Exosomes',
  'PDO Liquid Threadlift',
  'Oligio (Korean Thermage)',
  'CO₂ Laser',
  'Eye Bag Treatment',
  'Enlarged Pores Treatment',
  'Skin Boosters & Injectables',
  'Acne & Scar Treatments',
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Our Story
          </span>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            About MIRAE Medical Aesthetics
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            MIRAE — a clinic built on the belief that effective aesthetic medicine should be
            doctor-led, evidence-based, and tailored to the individual. Located at Parkroyal
            Collection Marina Bay, Singapore.
          </p>
        </div>
      </section>

      {/* Dr Cherie Lau */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                Medical Director
              </span>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-2">
                Dr Cherie Lau
              </h2>
              <p className="text-[#c9a84c] font-medium text-sm mb-6">
                MBBS (Distinction) · SMC · UK GMC · APOC Accredited
              </p>

              <div className="space-y-4 text-[#1a1a2e]/70 leading-relaxed">
                <p>
                  Dr Cherie Lau is a Singapore MOH-licensed aesthetic doctor with over a decade
                  of clinical experience and a portfolio of more than{' '}
                  <strong className="text-[#1a1a2e]">15,000 aesthetic procedures</strong>. She is
                  dually registered with the Singapore Medical Council (SMC) and the UK General
                  Medical Council (GMC), combining international medical training with a deeply
                  patient-centred approach.
                </p>
                <p>
                  A graduate with <strong className="text-[#1a1a2e]">Distinction from Queen Mary
                  University of London</strong>, Dr Lau completed a fellowship in Seoul where she
                  refined her expertise in facial assessment, contouring strategies, and
                  collagen-stimulating treatments. She holds advanced postgraduate qualifications
                  in medicine, dermatology and aesthetic medicine, and is fully accredited by
                  Singapore&apos;s Aesthetic Practice Oversight Committee.
                </p>
                <p>
                  Her practice distinctively integrates{' '}
                  <strong className="text-[#1a1a2e]">
                    Western evidence-based medicine with the refinement of Korean aesthetic artistry
                  </strong>{' '}
                  — focusing on skin quality, collagen regeneration, and facial balance. She is
                  known for her precision, her commitment to procedural safety, and for results
                  that look natural, not overdone.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] text-xl font-semibold mb-5">
                Credentials & Training
              </h3>
              {credentials.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex gap-4 p-4 bg-white rounded-xl border border-[#1a1a2e]/5 shadow-sm"
                >
                  <span className="text-[#c9a84c] flex-shrink-0 mt-0.5">✓</span>
                  <div>
                    <div className="text-[#1a1a2e]/40 text-xs uppercase tracking-wider mb-0.5">{label}</div>
                    <div className="text-[#1a1a2e] text-sm font-medium leading-snug">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 md:py-28 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              How We Work
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-white mt-3">
              Our Philosophy
            </h2>
            <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              Dr Lau&apos;s practice is defined by four core principles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {approach.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8"
              >
                <div className="w-8 h-px bg-[#c9a84c] mb-5" />
                <h3 className="font-['Playfair_Display',Georgia,serif] text-white text-xl font-semibold mb-3">
                  {title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments list */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                What We Treat
              </span>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-6">
                Treatments at MIRAE
              </h2>
              <p className="text-[#1a1a2e]/70 leading-relaxed mb-8">
                Our treatment menu is deliberately curated — only devices and techniques that
                Dr Lau has personally vetted for safety, clinical evidence, and suitability
                for Singapore&apos;s diverse skin tones.
              </p>
              <ul className="space-y-3">
                {treatments.map((t) => (
                  <li key={t} className="flex items-center gap-3 text-sm text-[#1a1a2e]/80">
                    <span className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/treatments"
                  className="inline-block px-6 py-3 bg-[#1a1a2e] text-[#c9a84c] font-semibold rounded-lg hover:bg-[#16213e] transition-colors text-sm"
                >
                  View Treatment Details
                </Link>
              </div>
            </div>

            <div className="bg-[#1a1a2e] rounded-2xl p-8 md:p-10">
              <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-xl font-semibold mb-6">
                Visit Us
              </h3>
              <div className="space-y-6">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Main Clinic</p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    6 Raffles Blvd, Parkroyal Collection Marina Bay<br />
                    Level 4, #04-00MM PTD<br />
                    Singapore 039594
                  </p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Branch</p>
                  <p className="text-white/80 text-sm">Toa Payoh — see contact page for details</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Opening Hours</p>
                  <p className="text-white/80 text-sm">Mon – Fri: 11am – 8pm</p>
                  <p className="text-white/80 text-sm">Sat: 11am – 4pm</p>
                  <p className="text-white/40 text-sm">Sun & PH: Closed</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">WhatsApp / Phone</p>
                  <a
                    href="https://wa.me/6589713116"
                    className="text-[#c9a84c] text-sm font-medium hover:underline"
                  >
                    +65 8971 3116
                  </a>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Instagram</p>
                  <a
                    href="https://www.instagram.com/miraeaesthetics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#c9a84c] text-sm font-medium hover:underline"
                  >
                    @miraeaesthetics
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1a1a2e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl md:text-3xl font-bold text-white mb-4">
            Consult Dr Lau Directly
          </h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Every treatment at MIRAE starts with a thorough one-on-one consultation. Book yours today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] transition-colors text-sm tracking-wide"
            >
              Book a Consultation
            </Link>
            <a
              href="https://wa.me/6589713116"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-[#c9a84c]/50 text-white font-medium rounded-lg hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-sm"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
