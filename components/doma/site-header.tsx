'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Antes y después', href: '#antes-despues' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 text-foreground sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex h-18 items-center justify-between rounded-full border border-foreground/10 bg-background/70 px-4 shadow-lg shadow-black/30 backdrop-blur-xl sm:px-6">
          <a href="#inicio" aria-label="DOMA, inicio" className="flex items-center gap-3">
            <span className="relative size-14 overflow-hidden rounded-full ring-2 ring-gold/70">
              <Image src="/images/doma-logo.jpeg" alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-2xl font-semibold tracking-[.2em] sm:text-3xl">DOMA</span>
              <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[.18em] text-muted sm:block">Gestión · Interiorismo</span>
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
            {links.map(({ label, href }) => (
              <a key={href} href={href} className="text-[11px] font-medium uppercase tracking-[.14em] text-muted transition-colors duration-700 hover:text-gold">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contacto" className="hidden items-center gap-2 rounded-full bg-gold px-5 py-3 text-[10px] font-semibold uppercase tracking-[.14em] text-background transition-all duration-700 hover:bg-foreground sm:inline-flex">
              Cotizar <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="navegacion-movil"
              aria-label={menuOpen ? 'Cerrar navegación' : 'Abrir navegación'}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex size-11 items-center justify-center rounded-full border border-foreground/15 text-foreground transition-colors duration-700 hover:border-gold lg:hidden"
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="navegacion-movil" aria-label="Navegación móvil" className="mt-2 rounded-3xl border border-foreground/10 bg-background/90 px-5 py-3 shadow-lg shadow-black/30 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col">
              {links.map(({ label, href }) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-foreground/10 py-3 text-sm text-foreground transition-colors duration-700 last:border-0 hover:text-gold">
                  {label}
                </a>
              ))}
              <a href="#contacto" onClick={() => setMenuOpen(false)} className="mt-3 flex items-center justify-between rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-background">
                Cotizar acondicionamiento <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
