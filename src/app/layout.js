import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google';
import './globals.css';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sanad-erp-two.vercel.app').replace(
  /\/+$/,
  ''
);
const OG_IMAGE_URL = `${SITE_URL}/og-sanad.jpg`;

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#146248',
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'سند ERP | نظام إدارة المبيعات والمخزون والحسابات والصيانة لسطح المكتب',
    template: '%s | سند ERP',
  },
  description:
    'سند ERP هو نظام ديسكتوب متكامل لإدارة المبيعات والمخزون والحسابات والصيانة، يعمل بدون إنترنت وبترخيص شراء لمرة واحدة (1,499 ج.م للجهاز الواحد) بدون اشتراكات شهرية.',
  keywords: [
    'سند ERP',
    'SANAD ERP',
    'برنامج إدارة المبيعات والصيانة',
    'برنامج مبيعات وإدارة محلات',
    'برنامج كاشير بدون إنترنت',
    'برنامج إدارة المخزون والحسابات',
    'برنامج مراكز صيانة كمبيوتر وموبايل',
    'نظام نقاط البيع POS',
  ],
  authors: [{ name: 'SANAD ERP', url: `${SITE_URL}/` }],
  creator: 'SANAD ERP',
  publisher: 'SANAD ERP',
  category: 'business',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: 'سند ERP | إدارة شغلك بالكامل. من مكان واحد.',
    description:
      'نظام ديسكتوب متكامل لإدارة المبيعات (POS) والمخزون والحسابات ومراكز الصيانة. يعمل بدون إنترنت بترخيص شراء لمرة واحدة (1,499 ج.م) بدون اشتراكات شهرية.',
    url: `${SITE_URL}/`,
    siteName: 'سند ERP | SANAD ERP',
    locale: 'ar_EG',
    type: 'website',
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'سند ERP — نظام إدارة المبيعات والمخزون والحسابات والصيانة بدون إنترنت',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'سند ERP | إدارة شغلك بالكامل. من مكان واحد.',
    description:
      'نظام ديسكتوب متكامل لإدارة المبيعات والمخزون والحسابات والصيانة. يعمل بدون إنترنت وبترخيص شراء لمرة واحدة.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'سند ERP — نظام إدارة المبيعات والمخزون والحسابات والصيانة بدون إنترنت',
      },
    ],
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
    icon: '/logo.jpg',
    shortcut: '/logo.jpg',
    apple: '/logo.jpg',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'سند ERP (SANAD ERP)',
        operatingSystem: 'Windows',
        applicationCategory: 'BusinessApplication',
        description:
          'نظام سطح مكتب متكامل لإدارة المبيعات ونقاط البيع (POS) والمخزون والحسابات والصيانة، يعمل محلياً بدون إنترنت بترخيص شراء لمرة واحدة.',
        url: `${SITE_URL}/`,
        image: OG_IMAGE_URL,
        screenshot: [
          `${SITE_URL}/screenshots/dashboard.jpg`,
          `${SITE_URL}/screenshots/pos.jpg`,
          `${SITE_URL}/screenshots/inventory.jpg`,
          `${SITE_URL}/screenshots/repairs.jpg`,
          `${SITE_URL}/screenshots/customers.jpg`,
          `${SITE_URL}/screenshots/reports.jpg`,
        ],
        softwareVersion: '1.0.0',
        inLanguage: 'ar',
        offers: {
          '@type': 'Offer',
          price: '1499',
          priceCurrency: 'EGP',
          availability: 'https://schema.org/InStock',
          description: 'ترخيص شراء لمرة واحدة لجهاز كمبيوتر واحد بدون اشتراكات شهرية إلزامية.',
        },
      },
      {
        '@type': 'Organization',
        name: 'سند ERP | SANAD ERP',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.jpg`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+20-100-240-3727',
          contactType: 'sales',
          email: 'sanad.erp@outlook.com',
          availableLanguage: ['Arabic'],
        },
      },
    ],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${inter.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
