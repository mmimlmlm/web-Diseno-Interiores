'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Calendar, Home, Loader2, MessageCircle, Palette, Send, Tag, X, type LucideIcon } from 'lucide-react'
import { whatsappUrl } from './contact-links'

const conversationStorageKey = 'doma-conversation-id'
const teaserDelayMs = 3000
const greeting = '¡Hola! Soy el asistente de DOMA. Estoy aquí para ayudarte a preparar, administrar o vender tu propiedad sin complicaciones. ¿Qué tienes en mente hoy?'
const teaserText = '¡Hola! ¿Tienes una propiedad en Concepción o alrededores? Conversemos sobre cómo rentabilizarla.'
const fallbackReply = 'No pudimos conectar ahora. Escríbenos por WhatsApp al +56 9 4454 4938.'

type Message = { role: 'user' | 'assistant'; content: string }
type QuickReply = { label: string; icon: LucideIcon }

const quickReplies: QuickReply[] = [
  { label: 'Quiero arrendar (Airbnb / Tradicional)', icon: Home },
  { label: 'Quiero vender mi propiedad', icon: Tag },
  { label: 'Mejorar la estética (Home Staging)', icon: Palette },
]

export function PropertyChat() {
  const [open, setOpen] = useState(false)
  const [teaserVisible, setTeaserVisible] = useState(false)
  const [teaserDismissed, setTeaserDismissed] = useState(false)
  const [input, setInput] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: greeting }])
  const [loading, setLoading] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const userTurns = messages.filter((message) => message.role === 'user').length
  const showTeaser = teaserVisible && !teaserDismissed && !open

  useEffect(() => {
    const timer = window.setTimeout(() => setTeaserVisible(true), teaserDelayMs)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, loading])

  function openChat() {
    setOpen(true)
    setTeaserDismissed(true)
  }

  async function sendMessage(content: string) {
    const text = content.trim()
    if (!text || loading) return

    const next = [...messages, { role: 'user' as const, content: text }]
    const savedConversationId = sessionStorage.getItem(conversationStorageKey)
    const activeConversationId = conversationId
      ?? (savedConversationId && /^[a-zA-Z0-9_-]{8,100}$/.test(savedConversationId)
        ? savedConversationId
        : crypto.randomUUID())

    setConversationId(activeConversationId)
    sessionStorage.setItem(conversationStorageKey, activeConversationId)
    setMessages(next)
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, conversationId: activeConversationId }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error ?? 'Chat request failed')
      if (typeof data.conversationId === 'string') {
        setConversationId(data.conversationId)
        sessionStorage.setItem(conversationStorageKey, data.conversationId)
      }
      setMessages((current) => [...current, { role: 'assistant', content: data.text ?? fallbackReply }])
    } catch {
      setMessages((current) => [...current, { role: 'assistant', content: fallbackReply }])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage(input)
  }

  function buildWhatsappUrl() {
    const summary = messages
      .filter((message) => message.role === 'user')
      .map((message) => message.content)
      .join(' · ')
      .slice(0, 500)
    return `${whatsappUrl}?text=${encodeURIComponent(`Hola DOMA, les escribo desde la web. Resumen: ${summary}`)}`
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 md:bottom-7 md:right-7">
      <AnimatePresence>
        {open && (
          <motion.section
            key="chat"
            role="dialog"
            aria-label="Concierge DOMA"
            initial={{ opacity: 0, y: 18, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: .96 }}
            className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-gold/30 bg-background/95 text-foreground shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <p className="font-serif text-xl">Concierge DOMA</p>
                <p className="mt-1 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.16em] text-muted">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                  En línea
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
                className="flex size-10 items-center justify-center rounded-full border border-border transition-colors duration-700 hover:border-gold"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div ref={listRef} role="log" className="flex max-h-[340px] flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'self-end rounded-br-md bg-walnut text-background'
                      : 'self-start rounded-bl-md bg-surface text-foreground'
                  }`}
                >
                  {message.content}
                </div>
              ))}

              {userTurns === 0 && !loading && (
                <div role="group" aria-label="Respuestas rápidas" className="flex flex-col gap-2">
                  {quickReplies.map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => sendMessage(label)}
                      className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-sm text-foreground transition-colors duration-700 hover:border-gold"
                    >
                      <Icon size={16} aria-hidden="true" className="shrink-0 text-gold" />
                      {label}
                    </button>
                  ))}
                </div>
              )}

              {userTurns >= 2 && !loading && (
                <div className="flex flex-col gap-2">
                  <a
                    href="#contacto"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl bg-gold px-4 py-3 text-xs font-semibold uppercase tracking-[.14em] text-background transition-colors duration-700 hover:bg-foreground"
                  >
                    Agendar evaluación gratuita
                    <Calendar size={16} aria-hidden="true" />
                  </a>
                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-gold/40 px-4 py-3 text-xs font-semibold uppercase tracking-[.14em] text-foreground transition-colors duration-700 hover:border-gold"
                  >
                    Continuar por WhatsApp
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              )}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-gold">
                  <Loader2 className="animate-spin" size={14} aria-hidden="true" />
                  Pensando
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-border p-3">
              <label htmlFor="doma-chat-input" className="sr-only">Escribe tu pregunta</label>
              <input
                id="doma-chat-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={4000}
                placeholder="Escribe tu pregunta..."
                className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-3 py-3 text-base text-foreground outline-none placeholder:text-muted focus:border-gold"
              />
              <button
                type="submit"
                aria-label="Enviar pregunta"
                disabled={loading || !input.trim()}
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold text-background transition-opacity duration-700 disabled:opacity-40"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}

        {showTeaser && (
          <motion.div
            key="teaser"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mb-3 ml-auto flex w-[min(320px,calc(100vw-2.5rem))] items-start gap-3 rounded-2xl border border-gold/30 bg-background/95 p-4 text-sm leading-relaxed text-foreground shadow-[0_18px_50px_rgba(0,0,0,.5)] backdrop-blur-xl"
          >
            <button type="button" onClick={openChat} className="flex-1 text-left">
              {teaserText}
            </button>
            <button
              type="button"
              onClick={() => setTeaserDismissed(true)}
              aria-label="Cerrar mensaje de bienvenida"
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-700 hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-label={open ? 'Cerrar Concierge DOMA' : 'Abrir Concierge DOMA'}
        className="relative ml-auto flex size-14 items-center justify-center rounded-full bg-gold text-background shadow-[0_12px_35px_rgba(0,0,0,.45)] transition-transform duration-700 hover:scale-105"
      >
        <MessageCircle size={22} aria-hidden="true" />
        <span aria-hidden="true" className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-background bg-success" />
      </button>
    </div>
  )
}
