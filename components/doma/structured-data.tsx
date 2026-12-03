import { instagramUrl, phoneHref, phoneLabel } from './contact-links'

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'DOMA',
  description:
    'Gestión inmobiliaria, home staging, revoques finos y terminaciones superficiales para vender, arrendar o rentabilizar propiedades en Concepción y la Región del Biobío.',
  url: 'https://constructoradoma.cl/',
  telephone: phoneLabel,
  areaServed: [
    { '@type': 'City', name: 'Concepción' },
    { '@type': 'AdministrativeArea', name: 'Región del Biobío' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Concepción',
    addressRegion: 'Región del Biobío',
    addressCountry: 'CL',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: phoneHref.replace('tel:', ''),
    contactType: 'customer service',
    availableLanguage: 'es',
  },
  sameAs: [instagramUrl],
  knowsAbout: [
    'Home staging',
    'Revoques finos',
    'Estucos',
    'Terminaciones superficiales',
    'Administración de arriendos',
    'Renta corta',
    'Compra y venta de propiedades',
  ],
  image: 'https://constructoradoma.cl/images/doma-interior-hero.png',
  logo: 'https://constructoradoma.cl/images/doma-logo.jpeg',
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
    />
  )
}
