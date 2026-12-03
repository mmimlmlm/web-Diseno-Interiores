'use client'

import { useId, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from './contact-links'
import {
  comunas,
  conditions,
  ESTIMATE_SCALE_MAX,
  estimateImprovement,
  findLabel,
  objectives,
  propertyTypes,
  type Condition,
  type Objective,
  type PropertyType,
} from './valuation'

const fieldLabelClass = 'text-xs font-semibold uppercase tracking-[.14em] text-muted'
const fieldClass = 'h-12 rounded-xl border border-foreground/10 bg-background px-4 text-base text-foreground transition-all duration-700 focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

type ChoiceOption<T extends string> = { value: T; label: string }

function ChoiceGroup<T extends string>({
  legend,
  name,
  options,
  value,
  columnsClass,
  onChange,
}: {
  legend: string
  name: string
  options: readonly ChoiceOption<T>[]
  value: T
  columnsClass: string
  onChange: (value: T) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={fieldLabelClass}>{legend}</legend>
      <div className={`grid gap-2 ${columnsClass}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-foreground/10 bg-background px-3 py-3 text-center text-sm text-foreground transition-all duration-700 hover:border-gold/60 has-[:checked]:border-gold has-[:checked]:text-gold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/40"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function ValuationSimulator() {
  const [propertyType, setPropertyType] = useState<PropertyType>('departamento')
  const [comuna, setComuna] = useState<string>(comunas[0])
  const [condition, setCondition] = useState<Condition>('retoques')
  const [objective, setObjective] = useState<Objective>('airbnb')
  const comunaId = useId()

  const estimate = estimateImprovement(condition, propertyType)
  const objectiveFocus = objectives.find((option) => option.value === objective)?.focus ?? ''
  const barLeft = (estimate.increaseMin / ESTIMATE_SCALE_MAX) * 100
  const barWidth = ((estimate.increaseMax - estimate.increaseMin) / ESTIMATE_SCALE_MAX) * 100

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = [
      'Hola DOMA, quiero una evaluación gratuita de mi propiedad.',
      `Tipo: ${findLabel(propertyTypes, propertyType)}.`,
      `Comuna: ${comuna}.`,
      `Estado: ${findLabel(conditions, condition)}.`,
      `Objetivo: ${findLabel(objectives, objective)}.`,
      `Estimación referencial: +${estimate.increaseMin}% a +${estimate.increaseMax}% de valor, puesta en marcha en ${estimate.daysMin} a ${estimate.daysMax} días.`,
    ].join(' ')
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 rounded-3xl border border-foreground/10 bg-surface p-6 sm:p-9 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <label htmlFor={comunaId} className={fieldLabelClass}>Comuna</label>
        <select id={comunaId} value={comuna} onChange={(event) => setComuna(event.target.value)} className={fieldClass}>
          {comunas.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <ChoiceGroup
        legend="Tipo de propiedad"
        name="tipo"
        options={propertyTypes}
        value={propertyType}
        columnsClass="grid-cols-2"
        onChange={setPropertyType}
      />

      <div className="md:col-span-2">
        <ChoiceGroup
          legend="Estado actual"
          name="estado"
          options={conditions}
          value={condition}
          columnsClass="grid-cols-2"
          onChange={setCondition}
        />
      </div>

      <div className="md:col-span-2">
        <ChoiceGroup
          legend="Objetivo"
          name="objetivo"
          options={objectives}
          value={objective}
          columnsClass="sm:grid-cols-3"
          onChange={setObjective}
        />
      </div>

      <div aria-live="polite" className="rounded-2xl border border-gold/30 bg-background/60 p-6 sm:p-7 md:col-span-2">
        <p className={fieldLabelClass}>Incremento estimado de valor</p>
        <p className="mt-3 text-[clamp(2.5rem,5vw,3.5rem)] font-semibold leading-none tabular-nums text-gold">
          +{estimate.increaseMin}% a +{estimate.increaseMax}%
        </p>
        <div aria-hidden="true" className="relative mt-6 h-1.5 rounded-full bg-foreground/10">
          <span className="absolute inset-y-0 rounded-full bg-gold" style={{ left: `${barLeft}%`, width: `${barWidth}%` }} />
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className={fieldLabelClass}>Puesta en marcha</dt>
            <dd className="mt-1 text-sm text-foreground">{estimate.daysMin} a {estimate.daysMax} días</dd>
          </div>
          <div>
            <dt className={fieldLabelClass}>Enfoque</dt>
            <dd className="mt-1 text-sm leading-6 text-foreground">{objectiveFocus}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs leading-6 text-muted">
          Estimación referencial. La cifra final se confirma en una visita técnica.
        </p>
      </div>

      <div className="flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-xs leading-6 text-muted">
          Al enviar se abre WhatsApp con tu simulación. Esta página no guarda datos.
        </p>
        <button type="submit" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-[.14em] text-background transition-all duration-700 hover:bg-foreground">
          Solicitar Evaluación Gratuita
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </form>
  )
}

export function ContactSection() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Simulador de rentabilidad</p>
          <h2 id="contacto-titulo" className="mt-5 font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-foreground">
            Calcula el potencial de tu propiedad <span className="italic text-gold">antes de decidir.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">
            Elige los datos de tu propiedad y revisa una estimación referencial de incremento de valor y de tiempo de puesta en marcha. Una visita técnica confirma la cifra final.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ValuationSimulator />
        </div>
      </div>
    </section>
  )
}
