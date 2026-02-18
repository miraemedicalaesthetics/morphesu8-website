import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SchemaOrg from '@/components/SchemaOrg';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const siteUrl = 'https://www.miraeaesthetics.sg';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MIRAE Medical Aesthetics | Morpheus8 Singapore',
    template: '%s | MIRAE Medical Aesthetics Singapore',
  },
  description:
    'MIRAE Medical Aesthetics — doctor-led aesthetic clinic at Parkroyal Collection Marina Bay, Singapore. Morpheus8 RF microneedling, Pico Laser, PDO Threadlift and more by Dr Cherie Lau.',
  keywords: [
    'Morpheus8 Singapore',
    'MIRAE Medical Aesthetics',
    'Dr Cherie Lau',
    'RF microneedling Singapore',
    'skin tightening Singapore',
    'aesthetic clinic Marina Bay',
    'Pico Laser Singapore',
    'PDO threadlift Singapore',
    'Oligio Singapore',
  ],
  authors: [{ name: 'MIRAE Medical Aesthetics' }],
  creator: 'MIRAE Medical Aesthetics',
  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: siteUrl,
    siteName: 'MIRAE Medical Aesthetics',
    title: 'MIRAE Medical Aesthetics | Morpheus8 Singapore',
    description:
      'Doctor-led aesthetic treatments by Dr Cherie Lau at Parkroyal Collection Marina Bay. Morpheus8, Pico Laser, PDO Threadlift and more.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MIRAE Medical Aesthetics Singapore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MIRAE Medical Aesthetics | Morpheus8 Singapore',
    description:
      'Doctor-led aesthetic treatments by Dr Cherie Lau at Parkroyal Collection Marina Bay, Singapore.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'MedicalBusiness'],
  name: 'MIRAE Medical Aesthetics',
  description:
    'Doctor-led aesthetic clinic at Parkroyal Collection Marina Bay, Singapore. Morpheus8 RF microneedling, Pico Laser, PDO Threadlift and more by Dr Cherie Lau.',
  url: siteUrl,
  telephone: '+65-8971-3116',
  image: `${siteUrl}/og-image.jpg`,
  logo: `${siteUrl}/favicon.ico`,
  priceRange: '$$$$',
  currenciesAccepted: 'SGD',
  paymentAccepted: 'Cash, Credit Card, PayNow, PayLah',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6 Raffles Blvd, Parkroyal Collection Marina Bay, Level 4, #04-00MM PTD',
    addressLocality: 'Singapore',
    postalCode: '039594',
    addressCountry: 'SG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 1.2897,
    longitude: 103.8614,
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
  sameAs: [
    'https://www.instagram.com/miraeaesthetics',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-SG" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <SchemaOrg schema={localBusinessSchema} />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
