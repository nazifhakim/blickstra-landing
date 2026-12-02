'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { messages, type Lang, type Messages } from '@/lib/messages'

interface LangContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: Messages
}

const STORAGE_KEY = 'blickstra:lang'

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: messages.en,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Start in English on both server and first client render so hydration matches,
  // then apply a saved choice.
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'bm') setLangState(saved)
    } catch {
      /* storage can be blocked; English is fine */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en'
    document.title = messages[lang].meta.title
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      window.localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* ignore */
    }
  }, [])

  return <LangContext.Provider value={{ lang, setLang, t: messages[lang] }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

/** Messages for the current language. */
export function useT(): Messages {
  return useContext(LangContext).t
}
