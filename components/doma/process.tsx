const steps = [
  {
    number: '01',
    title: 'Diagnóstico',
    text: 'Visitamos la propiedad, revisamos su estado y definimos qué intervenciones tienen mayor impacto para tu objetivo y presupuesto.',
  },
  {
    number: '02',
    title: 'Diseño y terminaciones',
    text: 'Proponemos paleta, revoques finos, estucos y pintura, con costos claros antes de empezar.',
  },
  {
    number: '03',
    title: 'Montaje (staging)',
    text: 'Ambientamos con mobiliario acotado, iluminación y orden, listo para fotos y visitas.',
  },
  {
    number: '04',
    title: 'Publicación y rentabilidad',
    text: 'Publicamos, coordinamos visitas y reservas, y gestionamos arriendo, cobros y liquidaciones.',
  },
]

export function Process() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="bg-surface px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Proceso</p>
        <h2 id="proceso-titulo" className="mt-5 max-w-3xl font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-foreground">
          Cuatro pasos, <span className="italic text-gold">sin sorpresas.</span>
        </h2>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="flex flex-col gap-5 bg-background p-7 transition-all duration-700 hover:bg-surface sm:p-8">
              <span className="font-serif text-4xl text-gold">{step.number}</span>
              <h3 className="font-serif text-2xl leading-tight text-foreground">{step.title}</h3>
              <p className="text-sm leading-7 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
