import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://constructoradoma.cl'),
  title: 'Constructora DOMA | Gestión inmobiliaria en Concepción y Biobío',
  description: 'Compra, venta y administración de arriendo tradicional y renta corta en Concepción y la Región del Biobío, con el respaldo de nuestro propio equipo de construcción y remodelación.',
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
    description: 'Compra, venta y gestión de arriendo tradicional y renta corta en Concepción y el Biobío. Filtro de arrendatarios, contratos, cobros puntuales y liquidaciones transparentes, con respaldo constructivo propio.',
    url: 'https://constructoradoma.cl',
    siteName: 'Constructora DOMA',
    locale: 'es_CL',
    type: 'website',
  },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f4f1e9' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html> }
