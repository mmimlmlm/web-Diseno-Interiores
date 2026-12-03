'use client'

import Image from 'next/image'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { phoneHref, phoneLabel } from './contact-links'

const intents = [
  {
    tab: 'Quiero administrar / rentabilizar',
    subtitle: 'Arriendo tradicional, Airbnb y Booking con filtro de arrendatarios, cobros puntuales y liquidaciones transparentes.',
    cta: 'Simular rentabilidad',
  },
  {
    tab: 'Quiero vender más rápido',
    subtitle: 'Home staging, revoques finos y fotografía comercial, con coordinación de visitas para que tu propiedad llegue a más compradores.',
    cta: 'Evaluar mi venta',
  },
  {
    tab: 'Solo acondicionamiento estético',
    subtitle: 'Revoques finos, estucos, pintura e iluminación con interiorismo. Cambios visibles, sin obra gruesa ni alterar la estructura.',
    cta: 'Cotizar acondicionamiento',
  },
]

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const panelId = `${baseId}-panel`
  const active = intents[activeIndex]

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (step === 0) return
    event.preventDefault()
    const nextIndex = (activeIndex + step + intents.length) % intents.length
    setActiveIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section id="inicio" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-background text-foreground">
      <Image
        src="/images/doma-interior-hero.png"
        alt="Living de un departamento boutique renovado, con muros de estuco fino, madera cálida e iluminación dorada"
        fill
        priority
        sizes="100vw"
        className="doma-ken-burns object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/65 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-5 pb-12 pt-40 sm:px-8 lg:px-12 lg:pb-16">
        <div className="max-w-2xl">
          <Image
            src="/images/doma-logo.jpeg"
            alt="Logo DOMA"
            width={112}
            height={112}
            sizes="(min-width: 640px) 112px, 88px"
            className="mb-5 size-16 rounded-full object-cover ring-2 ring-gold/70 shadow-[0_18px_50px_rgba(0,0,0,.45)] sm:mb-6 sm:size-28"
          />
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.2em] text-gold">
            Concepción · Biobío · Gestión inmobiliaria
          </p>
          <h1 className="font-sans text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.08] tracking-tight text-foreground">
            Tu propiedad, lista para destacar.
          </h1>
        </div>

        <div role="tablist" aria-label="Elige tu intención" className="grid max-w-4xl gap-3 md:grid-cols-3">
          {intents.map((intent, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={intent.tab}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleTabKeyDown}
                className={`rounded-2xl border px-5 py-4 text-left text-sm font-medium leading-snug backdrop-blur-md transition-all duration-700 ${
                  selected
                    ? 'border-gold/70 bg-background/75 text-gold'
                    : 'border-foreground/15 bg-background/40 text-foreground hover:border-gold/50'
                }`}
              >
                {intent.tab}
              </button>
            )
          })}
        </div>

        <div id={panelId} role="tabpanel" aria-labelledby={`${baseId}-tab-${activeIndex}`} aria-live="polite" className="max-w-xl">
          <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">{active.subtitle}</p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#contacto" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-[.14em] text-background transition-all duration-700 hover:bg-foreground">
              {active.cta}
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#proceso" className="inline-flex min-h-14 items-center justify-center gap-2 px-2 text-xs font-semibold uppercase tracking-[.14em] text-foreground transition-colors duration-700 hover:text-gold">
              Ver cómo trabajamos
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
