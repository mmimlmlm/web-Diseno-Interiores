import Image from 'next/image'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, MapPin, Paintbrush, Sofa, Wrench } from 'lucide-react'
import { PropertyChat } from './property-chat'
import { SiteHeader } from './site-header'

const whatsapp = 'https://wa.me/56944544938'
const instagram = 'https://www.instagram.com/cdoma.cl?stkn=MTU1dmNxYmlhNXB0Ng%3D%3D&utm_source=qr'

const serviceCards = [
  {
    number: '01',
    title: 'Home staging',
    description: 'Ordenamos, iluminamos y amueblamos lo justo para que cada ambiente se vea amplio, cálido y listo para fotos y visitas.',
    detail: 'Preparación para venta o arriendo',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Interior luminoso de una propiedad residencial preparado para visitas',
  },
  {
    number: '02',
    title: 'Revoques finos y estucos',
    description: 'Renovamos muros con acabados lisos o texturados, pintura y detalles de superficie. Cambia la imagen del espacio sin tocar la estructura.',
    detail: 'Terminaciones superficiales',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sala de estar con muros renovados y acabados cálidos',
  },
  {
    number: '03',
    title: 'Renta corta y arriendo',
    description: 'Filtramos arrendatarios y gestionamos contratos y cobros, o llevamos reservas en Airbnb y Booking con limpieza y atención a huéspedes.',
    detail: 'Gestión de arriendo',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    alt: 'Espacio residencial preparado para recibir huéspedes',
  },
]

const workflow = [
  { number: '01', title: 'Evaluamos la propiedad', text: 'Revisamos el inmueble, su estado y qué intervenciones rápidas la harían más atractiva para tu objetivo.' },
  { number: '02', title: 'Preparamos el plan', text: 'Definimos terminaciones, home staging y precio de salida o arriendo, con costos claros antes de empezar.' },
  { number: '03', title: 'Publicamos y administramos', text: 'Coordinamos visitas, arrendatarios o reservas de renta corta, cobros, liquidaciones y mantención.' },
]

const finishes = [
  { title: 'Revoques finos y estucos', text: 'Acabados lisos o texturados que renuevan muros sin alterar la estructura.', icon: Paintbrush },
  { title: 'Home staging', text: 'Mobiliario acotado, iluminación y orden para mostrar cada ambiente en su mejor versión.', icon: Sofa },
  { title: 'Reparaciones y pintura', text: 'Pintura, herrajes y reparaciones menores antes de publicar o recibir al arrendatario.', icon: Wrench },
]

function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[var(--doma-forest)] text-white">
      <Image src="/images/doma-hero-living.png" alt="Visualización arquitectónica 3D de una casa contemporánea, luminosa y rodeada de vegetación nativa del Biobío" fill priority sizes="100vw" className="doma-slow-drift object-cover object-[58%_center]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10231e]/95 via-[#10231e]/45 to-[#10231e]/10" />
      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1600px] flex-col justify-between px-5 pb-8 pt-7 sm:px-8 sm:pb-12 sm:pt-9 lg:px-14 lg:pb-16 lg:pt-12">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col items-start gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#10231e]/25 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[.17em] text-white/90 backdrop-blur-md sm:text-[10px]">
              <MapPin size={12} className="text-[#e5bd8e]" /> Concepción · Región del Biobío
            </p>
            <span className="rounded-full border border-white/20 bg-[#10231e]/35 px-2.5 py-1 text-[8px] font-medium uppercase tracking-[.12em] text-white/85 backdrop-blur-md sm:hidden">Visualización 3D · imagen referencial</span>
          </div>
          <div className="hidden flex-col items-end gap-1 text-right sm:flex">
            <span className="text-[9px] font-medium uppercase tracking-[.2em] text-white/80">Gestión inmobiliaria · Interiorismo</span>
            <span className="text-[8px] font-medium uppercase tracking-[.16em] text-white/75">Visualización 3D · imagen referencial</span>
          </div>
        </div>

        <div className="max-w-5xl pb-1 sm:pb-2">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.22em] text-[#e5bd8e] sm:mb-5 sm:text-[11px]">Venta · arriendo · renta corta · Concepción y Biobío</p>
          <h1 className="max-w-5xl font-display text-[clamp(3rem,8.5vw,7.6rem)] font-medium leading-[.9] tracking-[-.07em] text-white">
            Tu propiedad, lista para destacar.
            <span className="mt-2 block font-normal italic text-[#e5bd8e]">Cambios rápidos, sin obra gruesa.</span>
          </h1>
          <div className="mt-5 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div className="max-w-[470px]">
              <p className="text-[13px] leading-6 text-white/90 sm:text-[15px] sm:leading-7">Home staging, revoques finos y terminaciones superficiales para mejorar la estética de tu propiedad, acelerar su venta o arriendo y elevar su valor.</p>
              <a href="tel:+56944544938" className="mt-3 inline-flex min-h-8 items-center gap-2 text-xs font-medium text-white/90 transition-colors hover:text-[#e5bd8e]">Atención directa <span className="text-white/55">·</span> +56 9 4454 4938</a>
            </div>
            <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#f4f1e9] px-6 text-[10px] font-semibold uppercase tracking-[.12em] text-[#1d302b] shadow-[0_8px_30px_rgba(0,0,0,.16)] transition-all hover:-translate-y-0.5 hover:bg-white sm:px-7">Conversemos por WhatsApp <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
              <a href="#servicios" className="inline-flex min-h-11 items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-white/90 transition-colors hover:text-[#e5bd8e]">Ver cómo funciona <ArrowDownRight size={14} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProofBar() {
  const proof = ['Home staging para venta o arriendo', 'Revoques finos y estucos', 'Terminaciones superficiales', 'Filtro riguroso de arrendatarios']
  return (
    <div className="border-y border-[#ded9cf] bg-[#fbfaf6]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 sm:px-8 lg:px-12">
        <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#7b8076]">Así elevamos tu propiedad</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3">{proof.map((item) => <p key={item} className="flex items-center gap-2 text-xs text-[#35463d]"><Check size={14} className="text-[#bd8958]" />{item}</p>)}</div>
        <p className="text-[10px] text-[#7b8076]">Imágenes referenciales; no representan proyectos ejecutados por DOMA.</p>
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="servicios" className="bg-[#22352f] px-5 py-20 text-[#f4f1e9] sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#d6b78f]">01 / Servicios</p><h2 className="max-w-4xl font-display text-[clamp(2.55rem,5vw,5.1rem)] font-medium leading-[1.02] tracking-[-.055em]">Una propiedad. <span className="font-normal italic text-[#d6b78f]">Lista para vender o arrendar.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-[#c1c7bb] lg:col-span-4 lg:justify-self-end">Estética, presentación y gestión en un mismo equipo. Una propiedad bien presentada recibe mejores visitas y ofertas.</p>
        </div>
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {serviceCards.map((service) => (
            <article key={service.number} className="overflow-hidden rounded-[22px] bg-[#f4f1e9] text-[#1d302b]">
              <div className="relative aspect-[1.48/1] overflow-hidden bg-[#b9b5a9]">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 767px) 100vw, 33vw" className="doma-slow-drift object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f4f1e9]/90 px-3 py-1.5 text-[9px] font-semibold tracking-[.12em] text-[#46574d] backdrop-blur">{service.number} / 03</span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[9px] font-semibold uppercase tracking-[.17em] text-[#9b7857]">{service.detail}</p>
                <h3 className="mt-2 font-display text-[25px] font-medium tracking-[-.035em]">{service.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#667067]">{service.description}</p>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="group mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#33473d]">Hablemos <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="proceso" className="bg-[#fbfaf6] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9b7857]">02 / Así trabajamos</p><h2 className="font-display text-[clamp(2.6rem,5vw,5rem)] leading-[1.02] tracking-[-.06em] text-[#1d302b]">Claro desde el <span className="font-normal italic text-[#8b735b]">primer día.</span></h2></div>
          <p className="max-w-md self-end text-sm leading-7 text-[#697168] lg:col-span-5 lg:col-start-8">Sin obras grandes ni sorpresas. Un plan de intervenciones con presupuesto claro y una persona de contacto.</p>
        </div>
        <div className="mt-14 grid border-t border-[#dcd6ca] sm:mt-20 md:grid-cols-3">
          {workflow.map((step, index) => (
            <article key={step.number} className={`py-7 md:py-9 ${index > 0 ? 'border-t border-[#dcd6ca] md:border-l md:border-t-0 md:pl-8 lg:pl-12' : ''} ${index < 2 ? 'md:pr-8 lg:pr-12' : ''}`}>
              <span className="font-display text-sm text-[#a17c56]">{step.number}</span>
              <h3 className="mt-8 max-w-xs font-display text-[24px] leading-tight tracking-[-.035em] text-[#24372f]">{step.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-[#697168]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Finishes() {
  return (
    <section id="terminaciones" className="bg-[#e9e5db] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="relative min-h-[390px] overflow-hidden rounded-[22px] sm:min-h-[500px] lg:col-span-6">
          <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" alt="Interior renovado con materiales naturales y luz cálida" fill sizes="(max-width: 1023px) 100vw, 50vw" className="doma-slow-drift object-cover" />
          <div className="absolute bottom-5 left-5 rounded-xl bg-[#f4f1e9]/95 px-4 py-3 text-xs text-[#34463c] backdrop-blur sm:bottom-7 sm:left-7"><span className="block text-[9px] font-semibold uppercase tracking-[.17em] text-[#9b7857]">Terminaciones DOMA</span><span className="mt-1 block font-display text-lg">La estética también vende.</span></div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9b7857]">03 / Terminaciones</p>
          <h2 className="font-display text-[clamp(2.55rem,4.4vw,4.5rem)] leading-[1.03] tracking-[-.055em] text-[#1d302b]">Cambios visibles, <span className="font-normal italic text-[#8b735b]">sin obra gruesa.</span></h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#626c63]">Muchas propiedades se venden o arriendan mejor con intervenciones rápidas: muros renovados, buena luz y orden. Lo que se ve en las fotos y en la visita es lo que cuenta.</p>
          <div className="mt-8 border-t border-[#d0cabe]">
            {finishes.map(({ title, text, icon: Icon }) => (
              <div key={title} className="flex gap-4 border-b border-[#d0cabe] py-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f5f2ea] text-[#9b7857]"><Icon size={17} /></span>
                <div><h3 className="font-display text-lg text-[#283a31]">{title}</h3><p className="mt-1 text-sm leading-6 text-[#697168]">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ValueAdd() {
  const points = ['Pintura y revoques finos', 'Iluminación y ambientación', 'Jardinería liviana y paisajismo', 'Limpieza profunda previa a visitas']
  return (
    <section id="puesta-en-valor" className="overflow-hidden bg-[#fbfaf6] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9b7857]">04 / Más valor</p>
          <h2 className="font-display text-[clamp(2.6rem,4.7vw,4.8rem)] leading-[1.02] tracking-[-.06em] text-[#1d302b]">Pequeños cambios. <span className="font-normal italic text-[#8b735b]">Gran diferencia.</span></h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#697168]">Antes de publicar coordinamos una puesta en valor rápida para que la propiedad se vea cuidada desde la primera foto.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{points.map((point) => <li key={point} className="flex items-center gap-3 text-sm text-[#3c4d43]"><Check size={15} className="shrink-0 text-[#ad825b]" />{point}</li>)}</ul>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 border-b border-[#36483d] pb-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#36483d]">Conversemos sobre tu propiedad <ArrowRight size={14} /></a>
        </div>
        <div className="relative min-h-[350px] overflow-hidden rounded-[22px] sm:min-h-[470px] lg:col-span-6 lg:col-start-7">
          <Image src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=85" alt="Jardín residencial cuidado como parte de la puesta en valor de una propiedad" fill sizes="(max-width: 1023px) 100vw, 50vw" className="doma-slow-drift object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#182a23]/45 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 max-w-[240px] font-display text-2xl leading-tight text-white sm:bottom-8 sm:left-8 sm:text-3xl">Una propiedad bien presentada se vende y se arrienda mejor.</p>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="bg-[#1d302b] px-5 py-20 text-[#f4f1e9] sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <p className="mb-7 text-[10px] font-semibold uppercase tracking-[.22em] text-[#d6b78f]">05 / Hablemos</p>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><h2 className="max-w-4xl font-display text-[clamp(3rem,7vw,7rem)] leading-[.94] tracking-[-.065em]">¿Qué quieres mejorar en <span className="font-normal italic text-[#d6b78f]">tu propiedad?</span></h2></div>
          <div className="lg:col-span-4 lg:justify-self-end"><p className="max-w-sm text-sm leading-7 text-[#c1c7bb]">Cuéntanos si quieres vender, arrendar o entrar en renta corta. Te orientamos sobre las mejoras de mayor impacto y el siguiente paso.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="group mt-7 inline-flex min-h-14 items-center gap-4 rounded-full bg-[#d6b78f] px-6 text-xs font-semibold uppercase tracking-[.12em] text-[#1d302b] transition-colors hover:bg-[#e4cda9]">Escríbenos por WhatsApp <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a></div>
        </div>
        <footer className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[.16em] text-[#c1c7bb] sm:flex-row sm:items-center sm:justify-between">
          <a href="#inicio" className="font-display text-base font-semibold tracking-[.24em] text-[#f4f1e9]">DOMA</a>
          <a href="tel:+56944544938" className="transition-colors hover:text-white">+56 9 4454 4938</a>
          <span>Concepción · Región del Biobío</span>
          <a href={instagram} target="_blank" rel="noreferrer" className="transition-colors hover:text-[#d6b78f]">Instagram <ArrowUpRight className="ml-1 inline" size={12} /></a>
          <span>© {new Date().getFullYear()} DOMA</span>
        </footer>
      </div>
    </section>
  )
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'DOMA',
  description: 'Gestión inmobiliaria e interiorismo en Concepción y la Región del Biobío: venta, arriendo tradicional y renta corta, con home staging, revoques finos y terminaciones superficiales para mejorar la estética y el valor de cada propiedad.',
  url: 'https://constructoradoma.cl',
  telephone: '+56944544938',
  areaServed: [
    { '@type': 'City', name: 'Concepción' },
    { '@type': 'City', name: 'San Pedro de la Paz' },
    { '@type': 'AdministrativeArea', name: 'Región del Biobío' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Concepción', addressRegion: 'Biobío', addressCountry: 'CL' },
  sameAs: [instagram, whatsapp],
}

export function DomaHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader />
      <main>
        <Hero />
        <ProofBar />
        <Services />
        <Process />
        <Finishes />
        <ValueAdd />
        <Contact />
      </main>
      <PropertyChat />
    </>
  )
}
