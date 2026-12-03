import type { Metadata, Viewport } from 'next'
import './globals.css'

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
  },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f4f1e9' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html> }
