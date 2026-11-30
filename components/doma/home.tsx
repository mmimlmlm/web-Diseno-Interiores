import Image from 'next/image'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, KeyRound, MapPin, ShieldCheck, Wrench } from 'lucide-react'
import { PropertyChat } from './property-chat'
import { SiteHeader } from './site-header'

const whatsapp = 'https://wa.me/56944544938'
const instagram = 'https://www.instagram.com/cdoma.cl?stkn=MTU1dmNxYmlhNXB0Ng%3D%3D&utm_source=qr'

const serviceCards = [
  {
    number: '01',
    title: 'Compra y venta',
    description: 'Decisiones bien acompañadas: evaluamos oportunidades, preparamos tu propiedad y conectamos con las personas adecuadas.',
    detail: 'Asesoría de principio a fin',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
    alt: 'Interior luminoso de una propiedad residencial',
  },
  {
    number: '02',
    title: 'Arriendo tradicional',
    description: 'Encontramos y evaluamos arrendatarios, preparamos contratos y hacemos seguimiento para una renta ordenada.',
    detail: 'Renta estable, gestión cercana',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Sala de estar acogedora, preparada para habitar',
  },
  {
    number: '03',
    title: 'Renta corta',
    description: 'Acondicionamos, gestionamos reservas y atendemos a los huéspedes. Tú recibes una operación cuidada y transparente.',
    detail: 'De la reserva a la mantención',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    alt: 'Espacio residencial preparado para recibir huéspedes',
  },
]

const workflow = [
  { number: '01', title: 'Conocemos tu propiedad', text: 'Conversamos sobre el inmueble, su estado y lo que quieres conseguir.' },
  { number: '02', title: 'Definimos una estrategia', text: 'Te recomendamos compra, venta o la modalidad de arriendo que mejor calza.' },
  { number: '03', title: 'Nos hacemos cargo', text: 'Coordinamos la operación, el cuidado y las mejoras con nuestro equipo.' },
]

const capabilities = [
  { title: 'Construcción y remodelación', text: 'Mejoras y reparaciones coordinadas con respaldo técnico propio.', icon: Wrench },
  { title: 'Interiorismo y paisajismo', text: 'Acondicionamos los espacios para elevar su atractivo y potencial.', icon: KeyRound },
  { title: 'Mantención y seguridad', text: 'Cuidado preventivo y soluciones para proteger el inmueble.', icon: ShieldCheck },
]

function Hero() {
  return (
    <section id="inicio" className="overflow-hidden bg-[#f4f1e9]">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[min(790px,calc(100svh-76px))] lg:grid-cols-[.92fr_1.08fr]">
        <div className="flex flex-col justify-center px-5 pb-12 pt-16 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12 lg:py-20 xl:px-20">
          <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#69756a] sm:text-[11px]"><span className="size-2 rounded-full bg-[#bd8958]" /> Gestión inmobiliaria · Concepción y Biobío</p>
          <h1 className="max-w-[760px] font-display text-[clamp(3.25rem,6.4vw,6.1rem)] font-medium leading-[.97] tracking-[-.065em] text-[#1d302b]">Tu propiedad, <span className="font-normal italic text-[#8b735b]">en buenas manos.</span></h1>
          <p className="mt-7 max-w-[560px] text-[15px] leading-7 text-[#59645c] sm:text-base sm:leading-8">Compra, venta y arriendo tradicional o temporal. Nos ocupamos de la operación y del cuidado de tu inmueble con equipo propio en la Región del Biobío.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#22352f] px-7 text-xs font-medium uppercase tracking-[.13em] text-[#f4f1e9] transition-colors hover:bg-[#344b42]">Quiero gestionar mi propiedad <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
            <a href="#servicios" className="inline-flex min-h-12 items-center justify-center gap-2 px-4 text-xs font-medium uppercase tracking-[.13em] text-[#35463d] transition-colors hover:text-[#bd8958]">Conoce cómo <ArrowDownRight size={15} /></a>
          </div>
          <div className="mt-12 flex items-center gap-3 border-t border-[#dcd6ca] pt-5 text-xs leading-5 text-[#72766e]"><MapPin size={15} className="shrink-0 text-[#bd8958]" /><span>Atención local en Concepción y toda la Región del Biobío</span></div>
        </div>

        <div className="relative min-h-[400px] overflow-hidden bg-[#d6d1c6] sm:min-h-[520px] lg:min-h-full">
          <Image src="/images/doma-hero-3d.png" alt="Visualización arquitectónica 3D de una casa contemporánea integrada al paisaje del Biobío" fill priority sizes="(max-width: 1023px) 100vw, 52vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#162720]/55 via-transparent to-[#162720]/5" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
            <div className="max-w-xs text-white"><p className="text-[10px] uppercase tracking-[.2em] text-white/70">Una sola operación</p><p className="mt-2 font-display text-xl leading-tight sm:text-2xl">Cuidado, gestión y respaldo.</p></div>
            <a href="#proceso" aria-label="Conoce cómo funciona el servicio" className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-colors hover:bg-white hover:text-[#22352f]"><ArrowDownRight size={19} /></a>
          </div>
          <div className="absolute right-5 top-5 rounded-full border border-white/40 bg-[#f4f1e9]/90 px-4 py-2 text-[9px] font-semibold uppercase tracking-[.16em] text-[#263b32] backdrop-blur sm:right-8 sm:top-8">Equipo propio · Biobío</div>
        </div>
      </div>
    </section>
  )
}

function ProofBar() {
  const proof = ['Atención directa', 'Equipo propio', 'Conocimiento local']
  return (
    <div className="border-y border-[#ded9cf] bg-[#fbfaf6]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#7b8076]">Tu inmueble, atendido de verdad</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3">{proof.map((item) => <p key={item} className="flex items-center gap-2 text-xs text-[#35463d]"><Check size={14} className="text-[#bd8958]" />{item}</p>)}</div>
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="servicios" className="bg-[#22352f] px-5 py-20 text-[#f4f1e9] sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#d6b78f]">01 / Servicios</p><h2 className="max-w-4xl font-display text-[clamp(2.55rem,5vw,5.1rem)] font-medium leading-[1.02] tracking-[-.055em]">Una propiedad. <span className="font-normal italic text-[#d6b78f]">Más posibilidades.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-[#c1c7bb] lg:col-span-4 lg:justify-self-end">Elige el camino que buscas. Nosotros ponemos la experiencia local y nos encargamos de los detalles.</p>
        </div>
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {serviceCards.map((service) => (
            <article key={service.number} className="group overflow-hidden rounded-[22px] bg-[#f4f1e9] text-[#1d302b] transition-transform duration-500 hover:-translate-y-1">
              <div className="relative aspect-[1.48/1] overflow-hidden bg-[#b9b5a9]">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 767px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 rounded-full bg-[#f4f1e9]/90 px-3 py-1.5 text-[9px] font-semibold tracking-[.12em] text-[#46574d] backdrop-blur">{service.number} / 03</span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-[9px] font-semibold uppercase tracking-[.17em] text-[#9b7857]">{service.detail}</p>
                <h3 className="mt-2 font-display text-[25px] font-medium tracking-[-.035em]">{service.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#667067]">{service.description}</p>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-[#33473d]">Hablemos <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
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
          <p className="max-w-md self-end text-sm leading-7 text-[#697168] lg:col-span-5 lg:col-start-8">Sin traspasos ni sorpresas. Una persona de contacto y un equipo que conoce tu propiedad.</p>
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

function InHouseCare() {
  return (
    <section id="respaldo" className="bg-[#e9e5db] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="relative min-h-[390px] overflow-hidden rounded-[22px] sm:min-h-[500px] lg:col-span-6">
          <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" alt="Interior renovado con materiales naturales y luz cálida" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 rounded-xl bg-[#f4f1e9]/95 px-4 py-3 text-xs text-[#34463c] backdrop-blur sm:bottom-7 sm:left-7"><span className="block text-[9px] font-semibold uppercase tracking-[.17em] text-[#9b7857]">Respaldo DOMA</span><span className="mt-1 block font-display text-lg">También cuidamos lo que no se ve.</span></div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9b7857]">03 / Nuestro respaldo</p>
          <h2 className="font-display text-[clamp(2.55rem,4.4vw,4.5rem)] leading-[1.03] tracking-[-.055em] text-[#1d302b]">Un equipo que responde, <span className="font-normal italic text-[#8b735b]">en terreno.</span></h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#626c63]">La gestión no termina al encontrar un arrendatario. Tenemos capacidad para mantener, mejorar y preparar el inmueble desde el mismo equipo.</p>
          <div className="mt-8 border-t border-[#d0cabe]">
            {capabilities.map(({ title, text, icon: Icon }) => (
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
  const points = ['Interiorismo y puesta en valor', 'Remodelación y reparaciones', 'Jardinería y paisajismo', 'Mantención y coordinación de limpieza']
  return (
    <section id="puesta-en-valor" className="overflow-hidden bg-[#fbfaf6] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#9b7857]">04 / Más valor</p>
          <h2 className="font-display text-[clamp(2.6rem,4.7vw,4.8rem)] leading-[1.02] tracking-[-.06em] text-[#1d302b]">Pequeños detalles. <span className="font-normal italic text-[#8b735b]">Mejores espacios.</span></h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#697168]">Cuando el inmueble necesita algo más, coordinamos las mejoras para que esté listo para habitar, vender o arrendar.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{points.map((point) => <li key={point} className="flex items-center gap-3 text-sm text-[#3c4d43]"><Check size={15} className="shrink-0 text-[#ad825b]" />{point}</li>)}</ul>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 border-b border-[#36483d] pb-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#36483d]">Conversemos sobre tu propiedad <ArrowRight size={14} /></a>
        </div>
        <div className="relative min-h-[350px] overflow-hidden rounded-[22px] sm:min-h-[470px] lg:col-span-6 lg:col-start-7">
          <Image src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=85" alt="Jardín residencial cuidado como parte de la puesta en valor de una propiedad" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#182a23]/45 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 max-w-[240px] font-display text-2xl leading-tight text-white sm:bottom-8 sm:left-8 sm:text-3xl">Una propiedad bien cuidada se nota.</p>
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
          <div className="lg:col-span-8"><h2 className="max-w-4xl font-display text-[clamp(3rem,7vw,7rem)] leading-[.94] tracking-[-.065em]">¿Qué te gustaría hacer con <span className="font-normal italic text-[#d6b78f]">tu propiedad?</span></h2></div>
          <div className="lg:col-span-4 lg:justify-self-end"><p className="max-w-sm text-sm leading-7 text-[#c1c7bb]">Cuéntanos tus planes. Te ayudamos a encontrar el siguiente paso, con atención directa en Concepción y la Región del Biobío.</p><a href={whatsapp} target="_blank" rel="noreferrer" className="group mt-7 inline-flex min-h-14 items-center gap-4 rounded-full bg-[#d6b78f] px-6 text-xs font-semibold uppercase tracking-[.12em] text-[#1d302b] transition-colors hover:bg-[#e4cda9]">Escríbenos por WhatsApp <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a></div>
        </div>
        <footer className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[.16em] text-[#c1c7bb] sm:flex-row sm:items-center sm:justify-between">
          <a href="#inicio" className="font-display text-base font-semibold tracking-[.24em] text-[#f4f1e9]">DOMA</a>
          <a href="tel:+56944544938" className="transition-colors hover:text-white">+56 9 4454 4938</a>
          <span>Concepción · Región del Biobío</span>
          <a href={instagram} target="_blank" rel="noreferrer" className="transition-colors hover:text-[#d6b78f]">Instagram <ArrowUpRight className="ml-1 inline" size={12} /></a>
          <span>© {new Date().getFullYear()} Constructora DOMA</span>
        </footer>
      </div>
    </section>
  )
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Constructora DOMA',
  description: 'Gestión inmobiliaria en Concepción y la Región del Biobío: compra, venta, arriendo tradicional y renta corta, con respaldo propio de construcción, remodelación, interiorismo, paisajismo y mantención.',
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
        <InHouseCare />
        <ValueAdd />
        <Contact />
      </main>
      <PropertyChat />
    </>
  )
}
