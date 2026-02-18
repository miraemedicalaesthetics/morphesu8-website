import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Treatments – Morpheus8, Pico Laser, PDO Threadlift | MIRAE Medical Aesthetics',
  description:
    'Explore MIRAE Medical Aesthetics treatments in Singapore: Morpheus8 RF microneedling (with Edelweiss exosomes), Pico Laser, PDO Liquid Threadlift, Oligio, CO₂ Laser and more by Dr Cherie Lau.',
  alternates: {
    canonical: 'https://www.miraeaesthetics.sg/treatments',
  },
};

const mainTreatments = [
  {
    id: 'morpheus8',
    tag: 'Signature Treatment',
    title: 'Morpheus8 RF Microneedling',
    subtitle: 'Lift · Firm · Renew',
    desc: 'Morpheus8 is a minimally invasive fractional RF microneedling treatment that lifts, firms, and restores youthful skin by stimulating natural collagen production. Tiny needles create micro-channels in the skin while simultaneously delivering controlled RF energy deep into the dermis — targeting depths up to 4mm to reach the dermis and superficial fat compartments.',
    concerns: [
      'Sagging skin & jowls',
      'Fine lines & wrinkles',
      'Acne scars & enlarged pores',
      'Uneven skin texture',
      'Skin laxity (face, neck, body)',
    ],
    details: [
      { label: 'Sessions', value: '3 sessions recommended, spaced 4–6 weeks apart' },
      { label: 'Downtime', value: '1–3 days of redness; makeup typically wearable after 24–48 hrs' },
      { label: 'Treatment depth', value: 'Up to 4mm — reaching dermis and superficial fat compartments' },
      { label: 'Skin tones', value: 'Safe for all Fitzpatrick skin types including Asian skin (low PIH risk)' },
      { label: 'Results', value: 'Initial improvement at 2–4 weeks; full collagen remodelling at 3–6 months' },
    ],
    note: 'Safe for Asian skin: because RF energy is delivered beneath the skin surface, the risk of post-inflammatory hyperpigmentation (PIH) — more common with surface lasers — is significantly reduced.',
  },
  {
    id: 'morpheus8-exosomes',
    tag: 'Premium Protocol',
    title: 'Morpheus8 + Edelweiss ExoPRO™ Exosomes',
    subtitle: 'Deeper Repair · Faster Recovery · Enhanced Results',
    desc: 'Our upgraded Morpheus8 protocol pairs fractional RF microneedling with a post-treatment infusion of Edelweiss ExoPRO™ exosomes — a regenerative complex derived from the Edelweiss alpine plant, renowned for its exceptional resilience against UV radiation and oxidative stress. The exosomes are gently applied to the skin immediately after treatment, entering through the micro-channels to hydrate, soothe, and accelerate recovery.',
    concerns: [
      'Acne scars (rolling, boxcar, atrophic)',
      'Enlarged pores',
      'Fine lines & skin laxity',
      'Skin texture and radiance',
      'Sensitive skin seeking gentler recovery',
    ],
    details: [
      { label: 'Sessions', value: '3 sessions recommended, spaced 4–6 weeks apart' },
      { label: 'Downtime', value: 'Typically less downtime than standard Morpheus8 due to exosome recovery support' },
      { label: 'Exosomes used', value: 'Edelweiss ExoPRO™ — derived from alpine Edelweiss plant' },
      { label: 'Exosome benefit', value: 'Hydrates, soothes, anti-inflammatory, and supports skin repair post-RF' },
      { label: 'Ideal for', value: 'Patients seeking faster recovery or enhanced pore/scar results' },
    ],
    note: 'The Edelweiss plant survives extreme UV and oxidative environments — making its exosome extract a powerful regenerative agent for post-treatment skin repair.',
  },
  {
    id: 'pico-exosomes',
    tag: 'Laser + Regeneration',
    title: 'Pico Laser + Exosomes',
    subtitle: 'Brighten · Clarify · Rejuvenate',
    desc: 'Advanced picosecond laser technology delivers ultra-short energy pulses to target pigmentation, stimulate collagen, and refine pores — with minimal thermal damage to surrounding tissue. Paired with regenerative exosomes for enhanced skin repair and radiance post-treatment.',
    concerns: [
      'Pigmentation & melasma',
      'Enlarged pores',
      'Dullness & uneven skin tone',
      'Fine lines',
      'Post-inflammatory hyperpigmentation',
    ],
    details: [
      { label: 'Sessions', value: 'Course of sessions recommended; spaced 2–4 weeks apart' },
      { label: 'Downtime', value: 'Minimal — mild redness typically resolves within 24 hours' },
      { label: 'Technology', value: 'Picosecond laser — ultra-short pulses for precision targeting' },
      { label: 'Exosome add-on', value: 'Regenerative exosomes applied post-laser for enhanced repair' },
      { label: 'Suitable for', value: 'Most skin types; particularly effective for Asian skin concerns' },
    ],
    note: 'Pico laser uses ultra-short pulses measured in picoseconds (trillionths of a second), which shatter pigment more precisely and with less heat than nanosecond lasers.',
  },
  {
    id: 'pdo-threadlift',
    tag: 'Structural Lifting',
    title: 'PDO Liquid Threadlift',
    subtitle: 'Lift · Support · Stimulate',
    desc: 'A collagen-stimulating injectable designed to strengthen skin support, improve firmness and elasticity, and achieve facial lifting without adding volume. PDO (polydioxanone) mono threads are delivered in liquid form beneath the skin, providing structural support while triggering the body\'s natural collagen production. Results last up to 1.5 years.',
    concerns: [
      'Under-eyes & tear trough',
      'Temple hollowing',
      'Cheek volume loss',
      'Jawline & smile lines',
      'Marionette lines & neck',
    ],
    details: [
      { label: 'Starting from', value: 'S$588' },
      { label: 'Results duration', value: 'Up to 1.5 years' },
      { label: 'Downtime', value: 'Minimal; mild swelling/bruising possible' },
      { label: 'Mechanism', value: 'PDO mono threads in liquid form — collagen stimulation without volume addition' },
      { label: 'Areas treated', value: 'Under-eyes, temples, cheeks, jawline, smile lines, marionette lines, neck' },
    ],
    note: 'Unlike fillers which add volume, PDO Liquid Threadlift works by stimulating your skin\'s own collagen — ideal for patients who want lifting without looking "filled".',
  },
  {
    id: 'oligio',
    tag: 'Korean Thermage',
    title: 'Oligio',
    subtitle: 'Tighten · Lift · Define',
    desc: 'Oligio is a needle-free monopolar radiofrequency treatment — often called the Korean Thermage — that stimulates deep collagen remodelling for non-surgical lifting, tightening, and V-shape facial contouring. It delivers RF energy to the deeper layers of the skin without needles, making it a comfortable option for patients seeking skin tightening with no downtime.',
    concerns: [
      'Skin laxity & sagging',
      'Facial contouring & V-line',
      'Jowls & jawline definition',
      'Neck tightening',
      'Brow lifting',
    ],
    details: [
      { label: 'Starting from', value: 'S$1,800' },
      { label: 'Results duration', value: 'Approximately 1 year' },
      { label: 'Downtime', value: 'None — return to activities immediately' },
      { label: 'Technology', value: 'Monopolar RF — needle-free deep tissue heating' },
      { label: 'Sessions', value: 'Single session often effective; repeat annually for maintenance' },
    ],
    note: 'Oligio is imported from Korea and has a strong clinical track record for skin lifting across all skin tones. No needles, no anaesthetic required.',
  },
];

const otherTreatments = [
  { name: 'CO₂ Laser', desc: 'Resurfacing and scar remodelling' },
  { name: 'Eye Bag Treatment', desc: 'Non-surgical eye rejuvenation' },
  { name: 'Enlarged Pores Treatment', desc: 'Targeted pore reduction protocols' },
  { name: 'Acne & Scar Treatment', desc: 'Medical-grade acne management and scar renewal' },
  { name: 'Skin Boosters', desc: 'Deep hydration and collagen stimulation injectables' },
  { name: 'Injectables (Botox & Fillers)', desc: 'Wrinkle relaxation and facial enhancement' },
];

export default function TreatmentsPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Our Services
          </span>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Treatments
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            A curated selection of clinically proven, doctor-performed aesthetic treatments —
            each chosen for safety, efficacy, and suitability for Asian skin tones.
          </p>
        </div>
      </section>

      {/* Main Treatments */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {mainTreatments.map(({ id, tag, title, subtitle, desc, concerns, details, note }, idx) => (
            <div
              key={id}
              id={id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start ${
                idx % 2 === 1 ? '' : ''
              }`}
            >
              <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="inline-block px-3 py-1 bg-[#c9a84c]/15 text-[#c9a84c] text-xs font-medium rounded-full mb-4">
                  {tag}
                </span>
                <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-1">
                  {title}
                </h2>
                <p className="text-[#c9a84c] text-sm font-medium tracking-wide mb-5">{subtitle}</p>
                <p className="text-[#1a1a2e]/70 leading-relaxed mb-6">{desc}</p>

                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold mb-3 text-base">
                  Skin Concerns Addressed
                </h3>
                <ul className="space-y-2 mb-6">
                  {concerns.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[#1a1a2e]/70">
                      <span className="text-[#c9a84c] mt-0.5 flex-shrink-0">✓</span>
                      {c}
                    </li>
                  ))}
                </ul>

                {note && (
                  <div className="bg-[#c9a84c]/10 border-l-2 border-[#c9a84c] pl-4 py-3 rounded-r-lg">
                    <p className="text-[#1a1a2e]/70 text-xs leading-relaxed">{note}</p>
                  </div>
                )}

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-block px-6 py-3 bg-[#1a1a2e] text-[#c9a84c] font-semibold rounded-lg hover:bg-[#16213e] transition-colors text-sm"
                  >
                    Book a Consultation
                  </Link>
                </div>
              </div>

              <div className={`bg-[#1a1a2e] rounded-2xl p-7 md:p-8 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-lg font-semibold mb-5">
                  Treatment Details
                </h3>
                <div className="space-y-4">
                  {details.map(({ label, value }) => (
                    <div
                      key={label}
                      className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="text-white/40 text-xs uppercase tracking-wider mb-1">{label}</div>
                      <div className="text-white/80 text-sm leading-relaxed">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-white/30 text-xs">
                    Individual results may vary. Dr Lau will advise the most appropriate protocol during your consultation.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Other Treatments */}
      <section className="py-20 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              More at MIRAE
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl md:text-3xl font-bold text-white mt-3">
              Additional Treatments
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherTreatments.map(({ name, desc }) => (
              <div
                key={name}
                className="bg-white/5 border border-white/10 rounded-xl p-5"
              >
                <h3 className="font-['Playfair_Display',Georgia,serif] text-white font-semibold mb-1">
                  {name}
                </h3>
                <p className="text-white/50 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-xs mt-8">
            Full treatment menu available during consultation. Contact us to enquire about a specific concern.
          </p>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
              Your Visit
            </span>
            <h2 className="font-['Playfair_Display',Georgia,serif] text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3">
              What to Expect at MIRAE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Consultation with Dr Lau',
                points: [
                  'In-depth skin assessment by Dr Cherie Lau personally',
                  'Discussion of your concerns, goals and medical history',
                  'Personalised treatment plan — no one-size-fits-all',
                  'Honest advice about expected outcomes and timelines',
                ],
              },
              {
                title: 'Before Your Treatment',
                points: [
                  'Arrive with clean, makeup-free skin',
                  'Numbing cream applied 45–60 min before (for Morpheus8)',
                  'Pre-treatment care instructions provided in advance',
                  'Contraindications screened during consultation',
                ],
              },
              {
                title: 'During Treatment',
                points: [
                  'All procedures performed by Dr Lau directly',
                  'Morpheus8 session: approximately 30–60 minutes',
                  'Mild warmth and pressure sensation with numbing cream',
                  'Your comfort is monitored throughout',
                ],
              },
              {
                title: 'Aftercare & Recovery',
                points: [
                  'Morpheus8: 1–3 days redness; makeup after 24–48 hrs',
                  'Avoid direct sun for 5–7 days; SPF50+ daily',
                  'Avoid retinoids and active exfoliants for 5–7 days',
                  'Written aftercare guide provided at each appointment',
                ],
              },
            ].map(({ title, points }) => (
              <div key={title} className="bg-white rounded-xl p-6 shadow-sm border border-[#1a1a2e]/5">
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-lg font-semibold mb-4">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-[#1a1a2e]/60">
                      <span className="text-[#c9a84c] mt-0.5 flex-shrink-0">·</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1a1a2e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl md:text-3xl font-bold text-white mb-4">
            Not Sure Which Treatment Is Right for You?
          </h2>
          <p className="text-white/60 mb-8">
            Dr Lau will assess your skin and recommend the most suitable protocol at your
            consultation — no pressure, no obligation.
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
