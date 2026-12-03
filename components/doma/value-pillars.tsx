import { Handshake, Paintbrush, Sofa } from 'lucide-react'

const pillars = [
  {
    icon: Paintbrush,
    title: 'Intervenciones rápidas',
    text: 'Revoques finos, estucos, pintura e iluminación. Cambios visibles en poco tiempo, sin obra gruesa ni alterar la estructura.',
  },
  {
    icon: Sofa,
    title: 'Home staging estratégico',
    text: 'Ambientación pensada para fotos, visitas y reservas en Booking y Airbnb, con mobiliario acotado y orden.',
  },
  {
    icon: Handshake,
    title: 'Gestión comercial',
    text: 'Publicación, coordinación de visitas, filtro de arrendatarios y administración de venta, arriendo o renta corta.',
  },
]

export function ValuePillars() {
  return (
    <section aria-labelledby="pilares-titulo" className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Propuesta de valor</p>
        <h2 id="pilares-titulo" className="mt-5 max-w-3xl font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-foreground">
          Tres formas de <span className="italic text-gold">aumentar el valor.</span>
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article key={title} className="flex flex-col gap-6 rounded-3xl border border-foreground/10 bg-surface p-7 transition-all duration-700 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_0_40px_-18px_var(--gold)] sm:p-9">
              <span className="flex size-12 items-center justify-center rounded-full bg-walnut/15 text-gold ring-1 ring-walnut/50">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-3xl text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
