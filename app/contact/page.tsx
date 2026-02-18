import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import SchemaOrg from '@/components/SchemaOrg';

export const metadata: Metadata = {
  title: 'Contact & Book a Consultation | MIRAE Medical Aesthetics Singapore',
  description:
    'Contact MIRAE Medical Aesthetics at Parkroyal Collection Marina Bay, Singapore. Book a consultation with Dr Cherie Lau — WhatsApp +65 8971 3116 or use our enquiry form.',
  alternates: {
    canonical: 'https://www.miraeaesthetics.sg/contact',
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact MIRAE Medical Aesthetics',
  url: 'https://www.miraeaesthetics.sg/contact',
  mainEntity: {
    '@type': ['LocalBusiness', 'MedicalBusiness'],
    name: 'MIRAE Medical Aesthetics',
    telephone: '+65-8971-3116',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6 Raffles Blvd, Parkroyal Collection Marina Bay, Level 4, #04-00MM PTD',
      addressLocality: 'Singapore',
      postalCode: '039594',
      addressCountry: 'SG',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '11:00',
        closes: '20:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '11:00',
        closes: '16:00',
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <SchemaOrg schema={contactSchema} />

      {/* Header */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#1a1a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase font-medium">
            Get in Touch
          </span>
          <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Book a Consultation
          </h1>
          <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto">
            Ready to meet Dr Lau? Reach out via WhatsApp for the fastest response, or fill in
            our enquiry form and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 md:py-28 bg-[#faf8f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Contact Info */}
            <div>
              <h2 className="font-['Playfair_Display',Georgia,serif] text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-8">
                Find Us
              </h2>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/6589713116"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-[#1a1a2e] rounded-xl mb-6 group hover:bg-[#16213e] transition-colors"
              >
                <div className="w-12 h-12 bg-[#c9a84c]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">💬</span>
                </div>
                <div>
                  <div className="text-[#c9a84c] font-semibold">WhatsApp +65 8971 3116</div>
                  <div className="text-white/60 text-sm">Fastest way to reach us — typically reply within 1 hour</div>
                </div>
                <span className="ml-auto text-[#c9a84c] text-xl group-hover:translate-x-1 transition-transform">→</span>
              </a>

              {/* Main clinic */}
              <div className="mb-5">
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold text-base mb-3">
                  Marina Bay (Main Clinic)
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      icon: '📍',
                      label: 'Address',
                      value: '6 Raffles Blvd, Parkroyal Collection Marina Bay\nLevel 4, #04-00MM PTD\nSingapore 039594',
                    },
                    {
                      icon: '📞',
                      label: 'Phone / WhatsApp',
                      value: '+65 8971 3116',
                      link: 'tel:+6589713116',
                    },
                    {
                      icon: '📸',
                      label: 'Instagram',
                      value: '@miraeaesthetics',
                      link: 'https://www.instagram.com/miraeaesthetics',
                      external: true,
                    },
                  ].map(({ icon, label, value, link, external }) => (
                    <div key={label} className="flex gap-4 p-4 bg-white rounded-xl border border-[#1a1a2e]/5">
                      <span className="text-xl flex-shrink-0">{icon}</span>
                      <div>
                        <div className="text-[#1a1a2e]/40 text-xs uppercase tracking-wider mb-0.5">{label}</div>
                        {link ? (
                          <a
                            href={link}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener noreferrer' : undefined}
                            className="text-[#1a1a2e] text-sm font-medium hover:text-[#c9a84c] transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-[#1a1a2e] text-sm font-medium whitespace-pre-line">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Toa Payoh */}
              <div className="mb-5 p-4 bg-white rounded-xl border border-[#1a1a2e]/5">
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold text-base mb-1">
                  Toa Payoh (Branch)
                </h3>
                <p className="text-[#1a1a2e]/60 text-sm">
                  WhatsApp us for the Toa Payoh branch address and availability.
                </p>
              </div>

              {/* Opening Hours */}
              <div className="p-5 bg-white rounded-xl border border-[#1a1a2e]/5">
                <h3 className="font-['Playfair_Display',Georgia,serif] text-[#1a1a2e] font-semibold mb-4">
                  Opening Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday – Friday', hours: '11:00 am – 8:00 pm' },
                    { day: 'Saturday', hours: '11:00 am – 4:00 pm' },
                    { day: 'Sunday & Public Holidays', hours: 'Closed' },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-[#1a1a2e]/60">{day}</span>
                      <span className={`font-medium ${hours === 'Closed' ? 'text-[#1a1a2e]/40' : 'text-[#1a1a2e]'}`}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className="mt-5 rounded-xl overflow-hidden border border-[#1a1a2e]/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8224!2d103.8614!3d1.2897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da190dd0d00001%3A0x1!2sParkroyal+Collection+Marina+Bay+Singapore!5e0!3m2!1sen!2ssg!4v1700000000000!5m2!1sen!2ssg"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MIRAE Medical Aesthetics – Parkroyal Collection Marina Bay"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
