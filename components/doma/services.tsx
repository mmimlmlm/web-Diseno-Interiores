import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from './contact-links'

const services = [
  {
    title: 'Mantención interior',
    detail: 'Terminaciones y estucos',
    text: 'Revoques finos, estucos, pintura y reparaciones superficiales para dejar muros y ambientes impecables sin obra gruesa.',
    image: '/images/doma-mantencion-interior.png',
    alt: 'Living luminoso con muros recién pintados, estuco fino y molduras de nogal',
  },
  {
    title: 'Mantención exterior y jardines',
    detail: 'Fachadas y áreas verdes',
    text: 'Pintura de fachadas, mantención de jardines, podas y limpieza de exteriores para que la propiedad se vea cuidada desde la calle.',
    image: '/images/doma-jardin-exterior.png',
    alt: 'Jardín exterior ordenado con césped cuidado, arbustos nativos y sendero de madera',
  },
  {
    title: 'Diseño de ambientes',
    detail: 'Interiorismo a medida',
    text: 'Distribución, paleta, iluminación y selección de mobiliario para que cada ambiente tenga una función clara y se sienta habitable.',
    image: '/images/doma-interior-hero.png',
    alt: 'Living diseñado con sofá de lino, mesa de madera y lámpara colgante',
  },
  {
    title: 'Home staging y fotografía comercial',
    detail: 'Presentación para venta o arriendo',
    text: 'Mobiliario acotado, ambientación y orden para que cada ambiente se vea amplio y cálido en fotos y visitas.',
    image: '/images/doma-despues.png',
    alt: 'Living ambientado con sofá de lino, madera de roble y luz cálida',
  },
  {
    title: 'Compra y venta',
    detail: 'Acompañamiento inmobiliario',
    text: 'Te acompañamos a comprar o vender con una estrategia de precio, preparación del inmueble y coordinación de visitas y documentos.',
    image: '/images/doma-compra-venta.png',
    alt: 'Fachada de casa contemporánea de madera y piedra al atardecer',
  },
  {
    title: 'Administración para rentabilizar',
    detail: 'Arriendo tradicional y renta corta',
    text: 'Administramos tu propiedad para generar renta: filtro de arrendatarios, reservas en Airbnb y Booking, cobros, liquidaciones y limpieza.',
    image: '/images/doma-dormitorio-renta.png',
    alt: 'Dormitorio preparado para huéspedes con ropa de cama de lino y latón dorado',
  },
]

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Servicios</p>
        <h2 id="servicios-titulo" className="mt-5 max-w-3xl font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-foreground">
          Mantención, diseño y gestión para <span className="italic text-gold">vender, arrendar o rentabilizar.</span>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="flex flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-surface transition-all duration-700 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_0_40px_-18px_var(--gold)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 1023px) 100vw, 33vw" className="doma-ken-burns object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-walnut">{service.detail}</p>
                <h3 className="font-serif text-3xl leading-tight text-foreground">{service.title}</h3>
                <p className="text-sm leading-7 text-muted">{service.text}</p>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="group mt-auto inline-flex items-center gap-2 pt-4 text-xs font-semibold uppercase tracking-[.14em] text-gold transition-colors duration-700 hover:text-foreground">
                  Hablemos
                  <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
