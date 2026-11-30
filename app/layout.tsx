import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://constructoradoma.cl'),
  title: 'DOMA | Administración inmobiliaria en Concepción y Biobío',
  description: 'Administramos propiedades en Concepción y la Región del Biobío. Compra, venta, arriendo tradicional y renta corta, con operación y mantención de equipo propio.',
  keywords: [
    'gestión inmobiliaria Concepción',
    'administración de propiedades Biobío',
    'inversión inmobiliaria Concepción',
    'compra y venta de propiedades Concepción',
    'arriendo tradicional Concepción',
    'administración de arriendos Biobío',
    'renta corta Concepción',
    'alojamiento temporal Biobío',
    'Airbnb Concepción',
    'Booking Concepción',
    'mantención de propiedades Concepción',
    'remodelación de propiedades Biobío',
    'interiorismo y paisajismo Concepción',
    'cámaras de seguridad para propiedades',
    'gestión inmobiliaria Región del Biobío',
  ],
  authors: [{ name: 'Constructora DOMA' }],
  creator: 'Constructora DOMA',
  publisher: 'Constructora DOMA',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'DOMA | Administración inmobiliaria en Concepción y Biobío',
    description: 'Gestión de compra, venta, arriendo tradicional y renta corta en Concepción y la Región del Biobío, con respaldo de equipo propio.',
    url: 'https://constructoradoma.cl',
    siteName: 'Constructora DOMA',
    locale: 'es_CL',
    type: 'website',
  },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f4f1e9' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html> }
