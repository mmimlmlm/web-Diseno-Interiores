import { BeforeAfterSection } from './before-after-slider'
import { ContactSection } from './contact-form'
import { Hero } from './hero'
import { Process } from './process'
import { PropertyChat } from './property-chat'
import { Services } from './services'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { ValuePillars } from './value-pillars'
import { instagramUrl, whatsappUrl } from './contact-links'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'DOMA',
  description: 'Gestión inmobiliaria e interiorismo en Concepción y la Región del Biobío: home staging, revoques finos y terminaciones superficiales para vender, arrendar o poner en renta corta cada propiedad.',
  url: 'https://constructoradoma.cl',
  telephone: '+56944544938',
  areaServed: [
    { '@type': 'City', name: 'Concepción' },
    { '@type': 'City', name: 'San Pedro de la Paz' },
    { '@type': 'AdministrativeArea', name: 'Región del Biobío' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Concepción', addressRegion: 'Biobío', addressCountry: 'CL' },
  sameAs: [instagramUrl, whatsappUrl],
}

export function DomaHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader />
      <main>
        <Hero />
        <ValuePillars />
        <BeforeAfterSection />
        <Services />
        <Process />
        <ContactSection />
      </main>
      <SiteFooter />
      <PropertyChat />
    </>
  )
}
