import Link from 'next/link';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/treatments', label: 'Treatments' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-2xl font-bold tracking-wide block">
                MIRAE
              </span>
              <span className="text-white/60 text-xs tracking-[0.25em] uppercase">
                Medical Aesthetics
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-3">
              Skin Renewal · Facial Contouring · Body Sculpting
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Doctor-led aesthetic clinic by Dr Cherie Lau at Parkroyal Collection Marina Bay,
              Singapore.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full" />
              <span className="text-white/40 text-xs">MOH Licensed · SMC & UK GMC Registered</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-base font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/60 text-sm hover:text-[#c9a84c] transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-['Playfair_Display',Georgia,serif] text-[#c9a84c] text-base font-semibold mb-4">
              Visit Us
            </h3>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex gap-3">
                <span className="text-[#c9a84c] mt-0.5 flex-shrink-0">📍</span>
                <div>
                  <p className="text-white/80 text-xs font-medium mb-0.5">Marina Bay (Main)</p>
                  <span>
                    6 Raffles Blvd, Parkroyal Collection Marina Bay<br />
                    Level 4, #04-00MM PTD, Singapore 039594
                  </span>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#c9a84c] mt-0.5 flex-shrink-0">📍</span>
                <div>
                  <p className="text-white/80 text-xs font-medium mb-0.5">Toa Payoh (Branch)</p>
                  <Link href="/contact" className="hover:text-[#c9a84c] transition-colors">
                    See branch details →
                  </Link>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-[#c9a84c]">💬</span>
                <a
                  href="https://wa.me/6589713116"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c9a84c] transition-colors"
                >
                  WhatsApp: +65 8971 3116
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-[#c9a84c]">📸</span>
                <a
                  href="https://www.instagram.com/miraeaesthetics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c9a84c] transition-colors"
                >
                  @miraeaesthetics
                </a>
              </li>
            </ul>
            <div className="mt-5">
              <p className="text-white/40 text-xs mb-1">Mon – Fri: 11am – 8pm</p>
              <p className="text-white/40 text-xs mb-1">Sat: 11am – 4pm</p>
              <p className="text-white/40 text-xs">Sun & PH: Closed</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} MIRAE Medical Aesthetics. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/30">
            <span>MOH Licensed Aesthetic Clinic</span>
            <span>·</span>
            <a
              href="https://www.miraeaesthetics.sg"
              className="hover:text-[#c9a84c] transition-colors"
            >
              miraeaesthetics.sg
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
