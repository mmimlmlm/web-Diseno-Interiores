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
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 text-foreground backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="DOMA, inicio" className="flex items-center gap-3">
          <span className="relative size-10 overflow-hidden rounded-full ring-1 ring-gold/60">
            <Image src="/images/doma-logo.jpeg" alt="" fill sizes="40px" className="object-cover" />
          </span>
          <span className="leading-none">
            <span className="block font-serif text-2xl font-semibold tracking-[.2em]">DOMA</span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[.18em] text-muted">Gestión · Interiorismo</span>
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
            className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-700 hover:border-gold lg:hidden"
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="navegacion-movil" aria-label="Navegación móvil" className="border-t border-border bg-surface px-5 py-3 lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {links.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-border py-3 text-sm text-foreground transition-colors duration-700 last:border-0 hover:text-gold">
                {label}
              </a>
            ))}
            <a href="#contacto" onClick={() => setMenuOpen(false)} className="mt-3 flex items-center justify-between rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-background">
              Cotizar acondicionamiento <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
