'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

function BeforeAfterSlider() {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-foreground/10 bg-surface transition-colors duration-700 hover:border-gold/60 sm:aspect-[16/10]">
      <Image
        src="/images/doma-despues.png"
        alt="Living renovado con revoque fino, piso de roble y luz cálida"
        fill
        sizes="(max-width: 1023px) 100vw, 60vw"
        className="doma-ken-burns object-cover"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src="/images/doma-antes.png"
          alt="Mismo living antes de la intervención, con muros desgastados y sin muebles"
          fill
          sizes="(max-width: 1023px) 100vw, 60vw"
          className="doma-ken-burns object-cover"
        />
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Deslizar para comparar antes y después"
        className="peer absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${position}%` }} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-background/80 text-gold shadow-lg transition-all duration-700 peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
        style={{ left: `${position}%` }}
      >
        <MoveHorizontal size={18} />
      </span>

      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-background/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.16em] text-foreground backdrop-blur">Antes</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-background/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.16em] text-foreground backdrop-blur">Después</span>
    </div>
  )
}

export function BeforeAfterSection() {
  return (
    <section id="antes-despues" aria-labelledby="antes-despues-titulo" className="bg-surface px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Antes y después</p>
          <h2 id="antes-despues-titulo" className="mt-5 font-serif text-[clamp(2.4rem,4.4vw,4.2rem)] leading-[1.02] text-foreground">
            De espacio vacío a <span className="italic text-gold">lugar listo para Booking o venta.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">
            Desliza para comparar un living antes y después de una intervención rápida: estucos finos, luz cálida, madera y detalles dorados.
          </p>
          <p className="mt-6 max-w-md text-xs leading-6 text-muted">
            Imágenes referenciales generadas para ilustrar el proceso. No corresponden a proyectos ejecutados por DOMA.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <BeforeAfterSlider />
        </div>
      </div>
    </section>
  )
}
