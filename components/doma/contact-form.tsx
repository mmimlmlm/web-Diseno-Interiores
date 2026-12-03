'use client'

import { useId, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from './contact-links'

const propertyTypes = ['Departamento', 'Casa', 'Local u oficina', 'Otro']

const goals = [
  { value: 'vender', label: 'Vender' },
  { value: 'arrendar', label: 'Arrendar' },
  { value: 'renta-corta', label: 'Renta corta (Airbnb / Booking)' },
]

const fieldLabelClass = 'text-xs font-semibold uppercase tracking-[.14em] text-muted'
const fieldClass = 'h-12 rounded-xl border border-border bg-background px-4 text-base text-foreground placeholder:text-muted transition-all duration-700 focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

function ContactForm() {
  const [propertyType, setPropertyType] = useState(propertyTypes[0])
  const [place, setPlace] = useState('')
  const [goal, setGoal] = useState(goals[0].value)
  const typeId = useId()
  const placeId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const goalLabel = goals.find((option) => option.value === goal)?.label ?? goal
    const message = `Hola DOMA, quiero cotizar un acondicionamiento. Tipo: ${propertyType}. Ubicación: ${place.trim()}. Objetivo: ${goalLabel}.`
    window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-9 md:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label htmlFor={typeId} className={fieldLabelClass}>Tipo de propiedad</label>
        <select id={typeId} value={propertyType} onChange={(event) => setPropertyType(event.target.value)} className={fieldClass}>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={placeId} className={fieldLabelClass}>Comuna o sector</label>
        <input
          id={placeId}
          required
          autoComplete="off"
          value={place}
          onChange={(event) => setPlace(event.target.value)}
          placeholder="Ej. Concepción centro"
          className={fieldClass}
        />
      </div>

      <fieldset className="md:col-span-2">
        <legend className={`${fieldLabelClass} mb-3`}>Objetivo</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {goals.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-background px-4 py-4 text-sm text-foreground transition-all duration-700 has-[:checked]:border-gold has-[:checked]:text-gold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/40"
            >
              <input
                type="radio"
                name="objetivo"
                value={option.value}
                checked={goal === option.value}
                onChange={() => setGoal(option.value)}
                className="size-4 accent-gold"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-md text-xs leading-6 text-muted">
          Al enviar se abre WhatsApp con tu consulta. Este formulario no guarda datos.
        </p>
        <button type="submit" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-7 text-xs font-semibold uppercase tracking-[.14em] text-background transition-all duration-700 hover:bg-foreground">
          Cotizar por WhatsApp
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
          <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold">Cotiza tu acondicionamiento</p>
          <h2 id="contacto-titulo" className="mt-5 font-serif text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] text-foreground">
            Cuéntanos qué necesita <span className="italic text-gold">tu propiedad.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">
            Indícanos el tipo de propiedad, dónde está y si quieres venderla, arrendarla o ponerla en renta corta. Te orientamos sobre las mejoras de mayor impacto.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
