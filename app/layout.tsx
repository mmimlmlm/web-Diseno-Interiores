import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { StructuredData } from '../components/doma/structured-data'

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://constructoradoma.cl'),
  title: 'DOMA | Gestión inmobiliaria e interiorismo en Concepción y Biobío',
  description: 'Home staging, revoques finos, terminaciones superficiales y gestión de venta, arriendo tradicional y renta corta en Concepción y la Región del Biobío.',
  keywords: [
    'gestión inmobiliaria Concepción',
    'interiorismo Concepción',
    'home staging Concepción',
    'home staging Biobío',
    'revoques finos Concepción',
    'estucos Concepción',
    'terminaciones superficiales Concepción',
    'puesta en valor de propiedades Concepción',
    'venta de propiedades Concepción',
    'arriendo tradicional Concepción',
    'administración de arriendos Biobío',
    'renta corta Concepción',
    'alojamiento temporal Biobío',
    'Airbnb Concepción',
    'Booking Concepción',
    'gestión inmobiliaria Región del Biobío',
  ],
  authors: [{ name: 'DOMA' }],
  creator: 'DOMA',
  publisher: 'DOMA',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'DOMA | Gestión inmobiliaria e interiorismo en Concepción',
    description: 'Home staging, revoques finos y terminaciones para vender o arrendar con mejor presentación, con gestión de arriendo y renta corta en Concepción y el Biobío.',
    url: 'https://constructoradoma.cl',
    siteName: 'DOMA',
    locale: 'es_CL',
    type: 'website',
    images: [
      {
        url: '/images/doma-interior-hero.png',
        alt: 'Living luminoso de una propiedad preparada por DOMA para vender o arrendar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DOMA | Gestión inmobiliaria e interiorismo en Concepción',
    description: 'Home staging, revoques finos y gestión de arriendo y renta corta en Concepción y el Biobío.',
    images: ['/images/doma-interior-hero.png'],
  },
  icons: { icon: '/images/doma-logo.jpeg', apple: '/images/doma-logo.jpeg' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f0f0f',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${displayFont.variable} ${bodyFont.variable} bg-background`}>
      <body className="font-sans antialiased">
        <StructuredData />
        {children}
      </body>
    </html>
  )
}
