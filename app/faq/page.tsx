import type { Metadata } from 'next';
import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import SchemaOrg from '@/components/SchemaOrg';

export const metadata: Metadata = {
  title: 'FAQ – Morpheus8 & Treatments Singapore | MIRAE Medical Aesthetics',
  description:
    'Answers to your questions about Morpheus8, Pico Laser, PDO Threadlift and more at MIRAE Medical Aesthetics Singapore — downtime, pricing, suitability, aftercare and Dr Cherie Lau.',
  alternates: {
    canonical: 'https://www.miraeaesthetics.sg/faq',
  },
};

const faqs = [
  {
    q: 'What is Morpheus8 and how does it work?',
    a: "Morpheus8 is a minimally invasive skin rejuvenation treatment that combines microneedling with advanced radiofrequency (RF) energy. Tiny needles create micro-channels in the skin while delivering controlled heat deep into the dermis and subdermal tissue. This dual action stimulates the body's natural collagen production — resulting in tighter, firmer, and more youthful skin over the following weeks and months.",
  },
  {
    q: 'How long is the downtime after Morpheus8?',
    a: 'Expect 1–3 days of redness and mild swelling following your Morpheus8 treatment. Most patients find that makeup can be applied after 24–48 hours if the skin is comfortable. By day 3–4, the majority of visible redness has resolved. Dr Lau provides a detailed aftercare guide at every appointment.',
  },
  {
    q: 'How many Morpheus8 sessions do I need?',
    a: 'Dr Lau typically recommends a course of 3 sessions, spaced approximately 4–6 weeks apart, for optimal and long-lasting results. The exact number depends on your skin concerns, age, and goals — which Dr Lau will advise on during your consultation.',
  },
  {
    q: 'Is Morpheus8 safe for Asian skin tones?',
    a: "Yes — this is one of Morpheus8's most important advantages for Singapore patients. Because the RF energy is delivered through needles beneath the skin's surface, there is significantly less risk of post-inflammatory hyperpigmentation (PIH) compared to surface-level lasers. Asian skin is more prone to PIH, and Morpheus8 allows conservative, controlled parameters that reduce this risk. Dr Lau calibrates each treatment specifically for your skin type.",
  },
  {
    q: 'What is the difference between standard Morpheus8 and Morpheus8 + Exosomes?',
    a: 'Standard Morpheus8 is highly effective on its own. The upgraded Morpheus8 + Edelweiss ExoPRO™ Exosomes protocol adds a post-treatment infusion of regenerative exosomes derived from the Edelweiss alpine plant. These exosomes enter the skin through the micro-channels created by Morpheus8, helping to hydrate, soothe, reduce inflammation and accelerate skin repair. The exosome upgrade is particularly beneficial for patients wanting faster recovery, or those targeting pore refinement and acne scar improvement.',
  },
  {
    q: 'What are Edelweiss ExoPRO™ exosomes?',
    a: "Edelweiss ExoPRO™ are exosomes derived from the Edelweiss plant — a rare alpine flower renowned for its exceptional resilience in harsh UV and oxidative environments. Its exosome extract is rich in regenerative compounds that help repair skin at a cellular level. At MIRAE, we apply Edelweiss ExoPRO™ immediately after Morpheus8 treatment, allowing the exosomes to penetrate deeply through the micro-channels and support the skin's recovery process.",
  },
  {
    q: 'What does Morpheus8 feel like? Is it painful?',
    a: 'With topical numbing cream applied 45–60 minutes before treatment, most patients describe the sensation as mild warmth and pressure. Some patients feel short bursts of heat at deeper treatment depths. Pain tolerance varies, but the majority of Dr Lau\'s patients find the procedure comfortable. Your comfort is monitored throughout the session.',
  },
  {
    q: 'How deep does Morpheus8 penetrate?',
    a: 'For facial treatments, Morpheus8 can reach depths of up to 4mm — penetrating through the dermis into the superficial fat compartments. This allows it to target the deeper structural causes of jowling and skin laxity, rather than just surface-level concerns. Treatment depth is precisely calibrated by Dr Lau based on the treatment area and your individual skin characteristics.',
  },
  {
    q: 'Can Morpheus8 treat jowls and sagging along the jawline?',
    a: "Yes. Morpheus8 is particularly effective for jowl tightening. It enables RF heat to reach deeper layers — including the dermis and superficial fat compartments — where early jowling forms. The thermal energy stimulates collagen and tightens the overlying skin, resulting in a firmer, more defined jawline. Dr Lau has extensive experience with jawline and lower face protocols.",
  },
  {
    q: 'Can Morpheus8 treat acne scars?',
    a: 'Yes, Morpheus8 is effective for atrophic acne scars including rolling, boxcar, and shallow ice-pick scars. The combination of micro-needling (which breaks down scar tissue) and RF energy (which stimulates new collagen to fill in the depressions) makes it a strong option for scar remodelling. The addition of Edelweiss ExoPRO™ exosomes further supports skin regeneration after treatment.',
  },
  {
    q: 'What is PDO Liquid Threadlift and how is it different from regular fillers?',
    a: "PDO Liquid Threadlift delivers PDO (polydioxanone) mono threads in liquid form beneath the skin to provide structural lifting and support, while stimulating collagen production. Unlike dermal fillers — which add volume — the PDO Liquid Threadlift works by triggering your own collagen to strengthen skin structure. It's ideal for patients who want lifting without looking 'filled'. Results last up to 1.5 years and treatment starts from S$588.",
  },
  {
    q: 'What is Oligio and how is it different from HIFU or other RF treatments?',
    a: "Oligio is a Korean monopolar radiofrequency device — sometimes called 'Korean Thermage'. It delivers RF energy needle-free to the deep dermis and SMAS layer, stimulating collagen remodelling for lifting and tightening. Unlike HIFU (which targets the SMAS layer with ultrasound), Oligio uses RF energy and tends to be more comfortable. Starting from S$1,800, it's a no-downtime option for facial lifting and V-line contouring.",
  },
  {
    q: 'Who is not suitable for Morpheus8?',
    a: 'Morpheus8 is not recommended for: pregnant or breastfeeding women, those with active skin infections or open wounds in the treatment area, individuals with pacemakers or metal implants, patients on blood thinners (unless medically cleared), and those with a history of keloid scarring. Dr Lau screens for all contraindications during your consultation.',
  },
  {
    q: 'How much do treatments at MIRAE cost?',
    a: "Pricing at MIRAE varies by treatment, area and protocol. As a guide: PDO Liquid Threadlift starts from S$588, and Oligio starts from S$1,800. Morpheus8 pricing is provided after consultation, as it is personalised to your specific treatment plan. Dr Lau does not believe in standardised pricing for individualised treatments — your quote will be tailored to what's needed for your goals.",
  },
  {
    q: 'What skincare should I avoid before and after treatment?',
    a: 'Before Morpheus8: avoid retinoids (retinol, tretinoin), active exfoliants (AHAs, BHAs), and blood-thinning supplements (fish oil, vitamin E) for 1 week prior. After treatment: use gentle, fragrance-free moisturiser and SPF50+ daily. Avoid retinoids, active exfoliants, and intense heat (saunas, hot yoga) for 5–7 days. A full aftercare guide is provided at your appointment.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: a,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <SchemaOrg schema={faqSchema} />

      {/* Header */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Your Questions Answered
          </span>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about Morpheus8, our treatments, and what to expect
            at MIRAE Medical Aesthetics — answered by Dr Cherie Lau.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1a1a2e]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl md:text-3xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            WhatsApp us for the fastest response, or book a consultation and ask Dr Lau directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6589713116"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#c9a84c] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#e2c97e] transition-colors text-sm tracking-wide"
            >
              💬 WhatsApp +65 8971 3116
            </a>
            <Link
              href="/contact"
              className="px-8 py-4 border border-[#c9a84c]/50 text-white font-medium rounded-lg hover:border-[#c9a84c] hover:bg-[#c9a84c]/10 transition-colors text-sm"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
