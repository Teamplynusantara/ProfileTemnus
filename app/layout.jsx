import './globals.css';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import ScrollBehavior from '@/components/ScrollBehavior';
import { WaModal } from '@/components/WaModal';
import { WaProvider } from '@/components/WaProvider';
import { SITE } from '@/data/site';
import { KEYWORDS } from '@/data/keywords';

/**
 * Font di-self-host lewat next/font (tanpa request ke fonts.googleapis.com).
 * `display: 'swap'` menjaga teks tetap tampil saat font dimuat, dan
 * `variable` membuat keluarga font bisa dipakai dari Tailwind/CSS.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

/** SEO default — halaman lain menimpa lewat `export const metadata`. */
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: '%s — Teamply Nusantara',
  },
  description: SITE.description,
  keywords: KEYWORDS,
  category: 'Jasa Pembuatan Website',
  classification: 'Teknologi, Web Development, Desain Website',
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [{ url: SITE.logoPng, type: 'image/png' }],
    apple: [{ url: SITE.appleIcon, sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: '/',
    images: [{ url: SITE.logoPng, width: 500, height: 500, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.logoPng],
  },
  alternates: {
    canonical: '/',
  },
};

export const viewport = {
  themeColor: '#e9e8fc',
};

/** Structured data global (WebSite + Organization + layanan). */
const SERVICES = [
  'Pembuatan Website Bisnis',
  'Pembuatan Landing Page',
  'Website UMKM',
  'Website Portofolio',
  'Toko Online',
  'Aplikasi Web',
  'Maintenance Website',
  'Template Website Siap Pakai',
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: SITE.shortName,
      description: SITE.description,
      inLanguage: 'id-ID',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: `${SITE.url}/`,
      description: SITE.description,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}${SITE.logoPng}`,
      },
      image: `${SITE.url}${SITE.logoPng}`,
      email: SITE.email,
      telephone: SITE.phoneHref,
      foundingDate: SITE.establishedSince,
      priceRange: 'Rp 500.000 - Rp 7.000.000',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bogor',
        addressRegion: 'Jawa Barat',
        addressCountry: 'ID',
      },
      areaServed: [
        { '@type': 'City', name: 'Bogor' },
        { '@type': 'City', name: 'Jakarta' },
        { '@type': 'City', name: 'Depok' },
        { '@type': 'City', name: 'Tangerang' },
        { '@type': 'City', name: 'Bekasi' },
        { '@type': 'City', name: 'Bandung' },
        { '@type': 'Country', name: 'Indonesia' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
          ],
          opens: '09:00',
          closes: '19:00',
        },
      ],
      sameAs: [SITE.instagram, SITE.tiktok],
      knowsAbout: KEYWORDS,
      serviceType: SERVICES,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Layanan Teamply Nusantara',
        itemListElement: SERVICES.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service },
        })),
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <head>
        {/* Konten tetap tampil walau JavaScript mati */}
        <noscript>
          <style>{`.reveal,.reveal-left,.reveal-right,.reveal-scale{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      {/* suppressHydrationWarning: extension browser (mis. ColorZilla)
          menyuntik atribut ke <body> sebelum React hydrate. */}
      <body
        suppressHydrationWarning
        className="bg-body text-primary font-body leading-relaxed antialiased"
      >
        <WaProvider>
          {children}
          <WaModal />
        </WaProvider>
        <ScrollBehavior />
      </body>
    </html>
  );
}
