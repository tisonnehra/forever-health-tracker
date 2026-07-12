import { useEffect, useRef, useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/Button'
import { cn, uid } from '@/lib/utils'
import type { ChatMessage } from '@/types'

const SUGGESTIONS = [
  'How is my weight trending?',
  'Suggest a healthy dinner',
  'Explain my last blood report',
  'Am I due for any vaccines?',
]

/** Placeholder response — real AI integration is intentionally omitted. */
function mockReply(): string {
  return "I'm your Forever Health assistant! 🤖 AI-powered responses aren't connected yet, but this is where personalized insights about your weight, reports and wellness goals will appear soon."
}

export function HealthChat() {
  const { chat, setChat } = useApp()
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat, typing])

  function send(text: string) {
    const content = text.trim()
    if (!content) return
    const userMsg: ChatMessage = {
      id: uid(),
      role: 'user',
      content,
      time: new Date().toISOString(),
    }
    setChat((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: uid(),
        role: 'assistant',
        content: mockReply(),
        time: new Date().toISOString(),
      }
      setChat((prev) => [...prev, reply])
      setTyping(false)
    }, 900)
  }

  return (
    <div className="flex h-[calc(100dvh-8.5rem)] flex-col lg:h-[calc(100dvh-6rem)]">
      {/* Header */}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-lg font-extrabold text-slate-800">AI Health Chat</h1>
          <p className="flex items-center gap-1 text-xs text-brand-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> Online · demo mode
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="card flex-1 space-y-4 overflow-y-auto p-4">
        {chat.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('flex gap-2.5', m.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            {m.role === 'assistant' && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Sparkles className="h-4 w-4" />
              </div>
            )}
            <div
              className={cn(
                'max-w-[78%] rounded-3xl px-4 py-2.5 text-sm',
                m.role === 'user'
                  ? 'rounded-br-md bg-brand-500 text-white'
                  : 'rounded-bl-md bg-slate-100 text-slate-700',
              )}
            >
              {m.content}
            </div>
          </motion.div>
        ))}

        <AnimatePresence>
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-2.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-1 rounded-3xl rounded-bl-md bg-slate-100 px-4 py-3">
                {[0, 0.15, 0.3].map((d) => (
                  <motion.span
                    key={d}
                    className="h-2 w-2 rounded-full bg-slate-400"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 0.7, delay: d }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand-300 hover:text-brand-600"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        className="mt-3 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your health…"
          className="input-field flex-1 rounded-full"
        />
        <Button type="submit" size="icon" className="h-12 w-12 shrink-0 rounded-full" aria-label="Send">
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  )
}
