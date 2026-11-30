import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://constructoradoma.cl'),
  title: 'Constructora DOMA | Gestión inmobiliaria integral en Concepción y Biobío',
  description: 'Maximiza el retorno de tu propiedad con DOMA: compra, venta, arriendo tradicional y renta corta, con gestión integral y respaldo propio de construcción y mantención en Concepción y la Región del Biobío.',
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
    title: 'Constructora DOMA | Tu propiedad, su mejor retorno',
    description: 'Gestión integral de compra, venta, arriendo tradicional y renta corta en Concepción y la Región del Biobío. Tu inmueble protegido, valorizado y mantenido por nuestro propio equipo.',
    url: 'https://constructoradoma.cl',
    siteName: 'Constructora DOMA',
    locale: 'es_CL',
    type: 'website',
  },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, maximumScale: 1, themeColor: '#f4f2ed' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html> }
