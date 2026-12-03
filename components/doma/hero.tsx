import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { phoneHref, phoneLabel } from './contact-links'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-background text-foreground">
      <Image
        src="/images/doma-interior-hero.png"
        alt="Living de un departamento boutique renovado, con muros de estuco fino, madera cálida e iluminación dorada"
        fill
        priority
        sizes="100vw"
        className="doma-ken-burns object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-background/75 via-background/20 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-[1440px] flex-col justify-between gap-12 px-5 pb-10 pt-8 sm:px-8 lg:px-12 lg:pb-16">
        <div className="flex items-start justify-between gap-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[.16em] text-foreground backdrop-blur-md">
            <MapPin size={12} className="text-gold" aria-hidden="true" />
            Concepción · Región del Biobío
          </p>
          <p className="hidden text-[10px] uppercase tracking-[.16em] text-muted sm:block">Imagen referencial</p>
        </div>

        <div className="max-w-3xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Gestión inmobiliaria · Home staging · Interiorismo</p>
          <h1 className="font-serif text-[clamp(3.1rem,7.6vw,6.8rem)] font-medium leading-[.92] tracking-[-.01em] text-foreground">
            Tu propiedad, lista para vender o arrendar.
            <span className="mt-3 block italic text-gold">Más valor, sin obra gruesa.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            Revoques finos, estucos, pintura, iluminación y home staging para que tu propiedad se vea mejor en fotos y visitas, se venda o arriende más rápido y conserve su valor.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contacto" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-[.14em] text-background transition-all duration-700 hover:bg-foreground">
              Cotizar acondicionamiento
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#proceso" className="inline-flex min-h-14 items-center justify-center gap-2 px-2 text-xs font-semibold uppercase tracking-[.14em] text-foreground transition-colors duration-700 hover:text-gold">
              Ver cómo trabajamos
              <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Atención directa · <a href={phoneHref} className="text-foreground transition-colors duration-700 hover:text-gold">{phoneLabel}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
