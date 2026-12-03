import { ArrowUpRight } from 'lucide-react'
import { instagramUrl, phoneHref, phoneLabel } from './contact-links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 text-[11px] uppercase tracking-[.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <a href="#inicio" className="font-serif text-xl font-semibold tracking-[.22em] text-foreground">DOMA</a>
        <a href={phoneHref} className="transition-colors duration-700 hover:text-gold">{phoneLabel}</a>
        <span>Concepción · Región del Biobío</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer" className="transition-colors duration-700 hover:text-gold">
          Instagram <ArrowUpRight className="ml-1 inline" size={12} aria-hidden="true" />
        </a>
        <span>© {new Date().getFullYear()} DOMA</span>
      </div>
    </footer>
  )
}
