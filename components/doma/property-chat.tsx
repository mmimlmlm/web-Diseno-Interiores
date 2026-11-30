'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, MessageCircle, Send, X } from 'lucide-react'

const conversationStorageKey = 'doma-conversation-id'

type Message = { role: 'user' | 'assistant'; content: string }

export function PropertyChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hola, somos DOMA. ¿Quieres comprar, vender o generar renta con una propiedad en Concepción o el Biobío? Cuéntanos qué necesitas.' },
  ])
  const [loading, setLoading] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!input.trim() || loading) return

    const next = [...messages, { role: 'user' as const, content: input.trim() }]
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
      setMessages((current) => [...current, { role: 'assistant', content: data.text ?? 'Escríbenos por WhatsApp y te ayudaremos directamente.' }])
    } catch {
      setMessages((current) => [...current, { role: 'assistant', content: 'No pudimos conectar ahora. Escríbenos por WhatsApp al +56 9 4454 4938.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 md:bottom-7 md:right-7">
      <AnimatePresence>
        {open && (
          <motion.section initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .96 }} className="mb-3 flex w-[calc(100vw-2.5rem)] max-w-[360px] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#1d302b] text-[#f4f1e9] shadow-[0_24px_80px_rgba(17,31,25,.3)]" aria-label="Chat de DOMA">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div><p className="font-display text-lg">Conversemos</p><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-[#d4aa7c]">Asistente DOMA</p></div>
              <button onClick={() => setOpen(false)} aria-label="Cerrar chat" className="flex size-10 items-center justify-center rounded-full border border-white/15"><X size={16} /></button>
            </div>
            <div className="flex max-h-[300px] flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`max-w-[88%] rounded-2xl px-3 py-2.5 text-sm leading-5 ${message.role === 'user' ? 'self-end bg-[#d6b78f] text-[#1d302b]' : 'bg-white/10 text-[#f4f1e9]'}`}>{message.content}</div>
              ))}
              {loading && <div className="flex items-center gap-2 text-xs text-[#d6b78f]"><Loader2 className="animate-spin" size={14} /> Pensando</div>}
            </div>
            <form onSubmit={submit} className="flex gap-2 border-t border-white/10 p-3">
              <label htmlFor="doma-chat-input" className="sr-only">Escribe tu pregunta</label>
              <input id="doma-chat-input" value={input} onChange={(event) => setInput(event.target.value)} maxLength={4000} placeholder="Escribe tu pregunta..." className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-base text-white outline-none placeholder:text-white/45 focus:border-[#d6b78f]" />
              <button type="submit" aria-label="Enviar pregunta" disabled={loading || !input.trim()} className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#d6b78f] text-[#1d302b] disabled:opacity-40"><Send size={16} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Cerrar asistente DOMA' : 'Abrir asistente DOMA'} className="ml-auto flex size-14 items-center justify-center rounded-full bg-[#bd8958] text-[#1d302b] shadow-[0_12px_35px_rgba(17,31,25,.28)] transition-transform hover:scale-105"><MessageCircle size={22} /></button>
    </div>
  )
}
