import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'MIRAE Medical Aesthetics | Morpheus8 & Skin Renewal Singapore',
  description:
    'Doctor-led aesthetic clinic at Parkroyal Collection Marina Bay, Singapore. Morpheus8 RF Microneedling, Pico Laser, PDO Threadlift and more by Dr Cherie Lau — SMC & UK GMC registered.',
  alternates: {
    canonical: 'https://www.miraeaesthetics.sg',
  },
};

const treatments = [
  {
    icon: '◈',
    title: 'Morpheus8 RF Microneedling',
    desc: 'Minimally invasive fractional RF microneedling that lifts, firms, and renews skin. Available with Edelweiss ExoPRO™ exosomes for enhanced recovery.',
    href: '/treatments',
  },
  {
    icon: '✦',
    title: 'Pico Laser + Exosomes',
    desc: 'Advanced picosecond laser for pigmentation, pores, and skin rejuvenation. Paired with regenerative exosomes for deeper repair.',
    href: '/treatments',
  },
  {
    icon: '〜',
    title: 'PDO Liquid Threadlift',
    desc: 'Collagen-stimulating PDO mono threads delivered in liquid form for structural lifting and support — without adding volume. From S$588.',
    href: '/treatments',
  },
  {
    icon: '○',
    title: 'Oligio (Korean Thermage)',
    desc: 'Needle-free monopolar radiofrequency for non-surgical lifting, tightening and V-shape facial contouring. From S$1,800.',
    href: '/treatments',
  },
];

const pillars = [
  {
    title: 'Western Medicine × Korean Artistry',
    desc: 'Dr Lau integrates evidence-based Western clinical practice with the refined aesthetic sensibility of Korean medicine — trained across the UK, Seoul, and Singapore.',
  },
  {
    title: 'Doctor-Led, Every Treatment',
    desc: 'Every consultation and procedure is performed personally by Dr Cherie Lau. No delegation to unqualified staff.',
  },
  {
    title: '15,000+ Procedures',
    desc: 'A portfolio built on precision. Dr Lau brings over a decade of clinical experience and 15,000+ aesthetic procedures to every patient.',
  },
  {
    title: 'Safe for Asian Skin',
    desc: 'Our protocols are carefully calibrated for Asian skin tones — minimising risks like PIH while maximising visible, natural results.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-[#1a1a2e] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f0f23]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 70% 40%, #c9a84c33 0%, transparent 60%)',
          }}
        />
        <div className="absolute top-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-[#c9a84c]/40 to-transparent" />
        <div className="absolute bottom-1/4 left-0 w-px h-48 bg-gradient-to-b from-transparent via-[#c9a84c]/30 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-[#c9a84c]/40 rounded-full">
              <span className="w-1.5 h-1.5 bg-[#c9a84c] rounded-full" />
              <span className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase font-medium">
                Parkroyal Collection Marina Bay · Singapore
              </span>
            </div>

            <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              Skin Renewal.{' '}
              <span className="text-[#c9a84c]">Facial</span>
              <br />
              <span className="text-[#c9a84c]">Contouring.</span> Body Sculpting.
            </h1>

            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-3 max-w-2xl">
              Doctor-led aesthetic treatments by{' '}
              <span className="text-white font-medium">Dr Cherie Lau</span> — Singapore and
              UK-registered aesthetic doctor with over 15,000 procedures and advanced training
              in London and Seoul.
            </p>
            <p className="text-white/50 text-sm mb-8">
              MOH Licensed · SMC & UK GMC Registered · Accredited by Singapore&apos;s Aesthetic Practice Oversight Committee
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] transition-colors text-center text-sm tracking-wide"
              >
                Book a Consultation
              </Link>
              <a
                href="https://wa.me/6589713116"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-[#c9a84c]/50 text-white font-medium rounded-lg hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-center text-sm"
              >
                💬 WhatsApp Us
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { num: '15,000+', label: 'Aesthetic Procedures' },
                { num: '10+', label: 'Years Experience' },
                { num: '2', label: 'Clinic Locations' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-3xl font-bold">
                    {num}
                  </div>
                  <div className="text-white/50 text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Dr Cherie Lau */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                Meet Your Doctor
              </span>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mt-3 mb-6">
                Dr Cherie Lau
              </h2>
              <p className="text-[#c9a84c] text-sm font-medium tracking-wide mb-5">
                Medical Director · MIRAE Medical Aesthetics
              </p>
              <div className="space-y-4 text-[#1a1a2e]/70 leading-relaxed">
                <p>
                  Dr Cherie Lau is a Singapore MOH-licensed aesthetic doctor with over a decade
                  of clinical experience and a portfolio of more than{' '}
                  <strong className="text-[#1a1a2e]">15,000 aesthetic procedures</strong>.
                  She is dually registered with the Singapore Medical Council (SMC) and the
                  UK General Medical Council (GMC).
                </p>
                <p>
                  A graduate with <strong className="text-[#1a1a2e]">Distinction from Queen Mary
                  University of London</strong>, Dr Lau completed advanced clinical training in
                  Seoul — where she developed her expertise in facial assessment, contouring
                  strategies, and collagen-stimulating treatments.
                </p>
                <p>
                  Her practice integrates{' '}
                  <strong className="text-[#1a1a2e]">
                    Western evidence-based medicine with the refinement of Korean aesthetic artistry
                  </strong>{' '}
                  — focusing on skin quality, collagen regeneration, and facial balance.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  'SMC Registered',
                  'UK GMC Registered',
                  'APOC Accredited',
                  'Fellowship in Seoul',
                  'Queen Mary Graduate',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-[#1a1a2e] text-[#c9a84c] text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="text-[#c9a84c] text-sm font-medium hover:underline"
                >
                  Learn more about Dr Lau →
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#1a1a2e] rounded-2xl p-8 md:p-10">
                <div className="text-[#c9a84c] text-4xl font-serif mb-5">&ldquo;</div>
                <blockquote className="text-white/80 text-base leading-relaxed italic mb-6">
                  My approach is built on two foundations: clinical rigour and aesthetic
                  intuition. Every treatment is tailored — I don&apos;t believe in a
                  one-size-fits-all approach to skin.
                </blockquote>
                <div>
                  <div className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] font-semibold">
                    Dr Cherie Lau
                  </div>
                  <div className="text-white/40 text-xs mt-1">Medical Director, MIRAE Medical Aesthetics</div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                  {[
                    { num: '15,000+', label: 'Procedures Performed' },
                    { num: '10+', label: 'Years in Practice' },
                  ].map(({ num, label }) => (
                    <div key={label}>
                      <div className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-2xl font-bold">
                        {num}
                      </div>
                      <div className="text-white/40 text-xs mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#c9a84c]/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-20 md:py-28 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              What We Offer
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3">
              Our Treatments
            </h2>
            <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              Scientifically proven, clinically selected treatments — chosen for efficacy,
              safety, and suitability for Asian skin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {treatments.map(({ icon, title, desc, href }) => (
              <Link
                key={title}
                href={href}
                className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8 card-hover block group"
              >
                <span className="text-[#c9a84c] text-2xl">{icon}</span>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-white text-xl font-semibold mt-4 mb-3 group-hover:text-[#c9a84c] transition-colors">
                  {title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                <span className="mt-4 block text-[#c9a84c] text-xs font-medium">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/treatments"
              className="inline-block px-8 py-4 border border-[#c9a84c]/50 text-white font-medium rounded-lg hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-sm"
            >
              View All Treatments
            </Link>
          </div>
        </div>
      </section>

      {/* Morpheus8 spotlight */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="bg-[#1a1a2e] rounded-2xl p-8 md:p-10">
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                  Signature Treatment
                </span>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-white text-2xl md:text-3xl font-bold mt-3 mb-5">
                  Morpheus8 RF Microneedling
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Downtime', value: '1–3 days redness; makeup after 24–48 hrs' },
                    { label: 'Sessions', value: '3 sessions recommended, 4–6 weeks apart' },
                    { label: 'Treatment depth', value: 'Up to 4mm — reaches dermis & superficial fat' },
                    { label: 'Skin tones', value: 'Safe for all Fitzpatrick types including Asian skin' },
                    { label: 'Upgrade available', value: 'Add Edelweiss ExoPRO™ exosomes post-treatment' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-3 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                      <span className="text-[#c9a84c] flex-shrink-0 mt-0.5">✓</span>
                      <div>
                        <span className="text-white/40 text-xs uppercase tracking-wider block mb-0.5">{label}</span>
                        <span className="text-white/80 text-sm">{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-[#c9a84c]/10 rounded-2xl -z-10" />
            </div>

            <div>
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
                How It Works
              </span>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-6">
                Lift, Firm & Renew — Without Surgery
              </h2>
              <div className="space-y-4 text-[#1a1a2e]/70 leading-relaxed">
                <p>
                  Morpheus8 combines fractional microneedling with radiofrequency (RF) energy to
                  remodel skin from the inside out. Tiny needles create controlled micro-channels
                  in the skin while simultaneously delivering precisely calibrated heat deep into
                  the dermis and subdermal tissue.
                </p>
                <p>
                  At MIRAE, we use Morpheus8 to target jowls, acne scars, enlarged pores, fine
                  lines and skin laxity. Because the RF energy is delivered beneath the skin
                  surface, the risk of post-inflammatory hyperpigmentation (PIH) — a common
                  concern in Asian skin — is significantly reduced.
                </p>
                <p>
                  We also offer an upgraded protocol pairing Morpheus8 with{' '}
                  <strong className="text-[#1a1a2e]">Edelweiss ExoPRO™ exosomes</strong> — a
                  regenerative infusion that soothes, hydrates and accelerates skin repair
                  post-treatment.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/treatments"
                  className="px-6 py-3 bg-[#1a1a2e] text-[#c9a84c] font-semibold rounded-lg hover:bg-[#16213e] transition-colors text-sm text-center"
                >
                  Morpheus8 Treatment Details
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 border border-[#1a1a2e]/30 text-[#1a1a2e] font-medium rounded-lg hover:border-[#1a1a2e] transition-colors text-sm text-center"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              Our Approach
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3">
              The MIRAE Difference
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map(({ title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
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

      {/* Location strip */}
      <section className="py-12 bg-[#faf8f3] border-y border-[#1a1a2e]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                branch: 'Marina Bay (Main Clinic)',
                address: '6 Raffles Blvd, Parkroyal Collection Marina Bay, Level 4, #04-00MM PTD, Singapore 039594',
                hours: 'Mon–Fri: 11am–8pm  ·  Sat: 11am–4pm',
              },
              {
                branch: 'Toa Payoh (Branch)',
                address: 'Details available on our contact page',
                hours: 'Contact us for Toa Payoh hours',
              },
            ].map(({ branch, address, hours }) => (
              <div key={branch} className="flex gap-4 p-5 bg-white rounded-xl border border-[#1a1a2e]/5 shadow-sm">
                <span className="text-[#c9a84c] text-xl flex-shrink-0">📍</span>
                <div>
                  <div className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold text-base mb-1">{branch}</div>
                  <p className="text-[#1a1a2e]/60 text-sm mb-1">{address}</p>
                  <p className="text-[#1a1a2e]/40 text-xs">{hours}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#1a1a2e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Begin Your Journey
          </span>
          <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Ready to Meet Dr Lau?
          </h2>
          <p className="text-white/60 text-lg mb-10 leading-relaxed">
            Book a personalised consultation and find out which treatment is right for
            your skin. No pressure, no obligation.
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
              💬 WhatsApp +65 8971 3116
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
