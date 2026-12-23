import ScrollFocus from '@/components/ScrollFocus';
import CookieConsent from '@/components/CookieConsent';
import VisitorStats from '@/components/VisitorStats';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Banner from '@/components/Banner';
import JsonLd from '@/components/JsonLd';
import { SITE_URL, company, social, contact } from '@/data/site';

// Quicksand (SIL Open Font Licence), self-hosted from the EVO brand pack.
const quicksand = localFont({
  src: './fonts/Quicksand-Variable.ttf',
  variable: '--font-quicksand',
  weight: '300 700',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'EVO | Fully managed, fixed-price repairs for housing landlords',
    template: '%s',
  },
  description:
    'EVO is a fully managed, fixed-price repairs service for housing associations, local authorities and Build to Rent, with its own technology, helpdesk and vetted trades.',
  openGraph: {
    type: 'website',
    siteName: 'EVO',
    locale: 'en_GB',
    images: [
      {
        url: '/images/photos/evo-operative-arriving-terraced-street.webp',
        width: 1600,
        height: 685,
        alt: 'An EVO operative arriving at a terraced street to carry out a repair',
      },
    ],
  },
  twitter: { card: 'summary_large_image', site: '@evo_pm' },
};

export const viewport = {
  themeColor: '#1f2d3d',
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EVO',
  legalName: company.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/evo-logo-horizontal.svg`,
  email: contact.salesEmail,
  telephone: '+44 20 8691 9293',
  vatID: company.vatNumber,
  // Schema.org's `address` is the business address, so the head office is right here.
  // The registered office is a filing address and belongs in the footer text, not in
  // structured data that feeds a Google knowledge panel.
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'STC House, 7 Elmfield Road',
    addressLocality: 'Bromley',
    postalCode: 'BR1 1LT',
    addressCountry: 'GB',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+44 20 8691 9293',
      contactType: 'customer service',
      areaServed: 'GB',
      availableLanguage: 'English',
    },
  ],
  sameAs: social.map((s) => s.href),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={quicksand.variable}>
      <body>
        <ScrollFocus />
        {process.env.VERCEL_ENV === 'production' && <VisitorStats />}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CookieConsent live={process.env.VERCEL_ENV === 'production'} />
        <Banner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
