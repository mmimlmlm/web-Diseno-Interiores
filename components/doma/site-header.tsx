'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['Servicios', '#servicios'],
  ['Cómo funciona', '#proceso'],
  ['Terminaciones', '#terminaciones'],
  ['Puesta en valor', '#puesta-en-valor'],
  ['Contacto', '#contacto'],
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#ded9cf] bg-[#f4f1e9]/95 text-[#1d302b] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#inicio" aria-label="DOMA, inicio" className="flex items-center gap-3">
          <span className="relative size-10 overflow-hidden rounded-full bg-[#22352f] ring-1 ring-[#bd8958]/60">
            <Image src="/images/doma-logo.jpeg" alt="" fill sizes="40px" className="object-cover" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[20px] font-semibold tracking-[.24em]">DOMA</span>
            <span className="mt-1 block text-[8px] font-medium uppercase tracking-[.2em] text-[#7c8075]">Gestión · Interiorismo</span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-[11px] font-medium uppercase tracking-[.14em] text-[#4d5b53] transition-colors hover:text-[#bd8958]">{label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="https://wa.me/56944544938" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-[#22352f] px-5 py-3 text-[10px] font-medium uppercase tracking-[.14em] text-[#f6f2e9] transition-colors hover:bg-[#344b42] sm:inline-flex">
            Hablemos <ArrowUpRight size={14} />
          </a>
          <button type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar navegación' : 'Abrir navegación'} onClick={() => setMenuOpen((value) => !value)} className="flex size-11 items-center justify-center rounded-full border border-[#d8d2c7] text-[#22352f] lg:hidden">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav aria-label="Navegación móvil" className="border-t border-[#e5dfd4] bg-[#fbfaf6] px-5 py-3 shadow-[0_20px_40px_rgba(31,44,37,.08)] lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col sm:px-3">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-[#eee9e0] py-3 text-sm text-[#334239] last:border-0">{label}</a>
            ))}
            <a href="https://wa.me/56944544938" target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-between rounded-xl bg-[#22352f] px-4 py-3 text-sm text-white">Hablemos <ArrowUpRight size={15} /></a>
          </div>
        </nav>
      )}
    </header>
  )
}
