import { ArrowUpRight, Mic, Sparkles } from 'lucide-react'

import { ASSISTANT_WELCOME, DEMO_PROFILE, SUGGESTED_QUESTIONS } from '../../data/demo'
import { useNavigation } from '../../hooks/useNavigation'

export function AssistantHero() {
  const { navigate, askAssistant } = useNavigation()

  // The hero mic opens the assistant, where the real microphone control lives.
  const openAssistant = () => {
    navigate('assistant')
  }

  const askQuestion = (question: string) => {
    askAssistant(question)
  }

  return (
    <section
      aria-labelledby="assistant-hero-heading"
      className="rounded-3xl border border-primary/15 bg-sage-soft p-5 shadow-soft sm:p-7"
    >
      <p className="flex items-center gap-2 text-primary-dark">
        <Sparkles size={15} />
        <span className="text-[11.5px] font-semibold tracking-[0.09em] uppercase">
          Nurturely Assistant
        </span>
      </p>

      <h2
        id="assistant-hero-heading"
        className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-[22px]"
      >
        Hi {DEMO_PROFILE.parentName} — what&apos;s on your mind?
      </h2>
      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-primary-dark/85">
        {ASSISTANT_WELCOME}
      </p>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={openAssistant}
          aria-label="Talk to Nurturely"
          className="relative grid h-24 w-24 shrink-0 place-items-center rounded-full bg-primary text-white shadow-lift transition hover:bg-primary-dark active:scale-95"
        >
          <span className="absolute inset-0 rounded-full ring-8 ring-primary/10" aria-hidden="true" />
          <Mic size={30} strokeWidth={1.9} />
        </button>

        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={openAssistant}
            className="group flex w-full items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 text-left shadow-soft transition hover:border-primary/35"
          >
            <span className="min-w-0 flex-1 truncate text-[15px] text-muted">
              Ask me anything about {DEMO_PROFILE.babyName}…
            </span>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </button>
          <p className="mt-2 px-1 text-xs text-primary-dark/70">
            Tap the mic to open the assistant — speak your question, or type it.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-[13px] font-semibold text-primary-dark">Try asking</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question.key}
              type="button"
              onClick={() => askQuestion(question.text)}
              className="rounded-xl border border-primary/20 bg-surface/80 px-3.5 py-2 text-[13px] font-medium text-primary-dark transition hover:border-primary/40 hover:bg-surface"
            >
              {question.text}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
