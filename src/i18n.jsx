import { createContext, useContext, useEffect, useState } from 'react'
import { CONTENT, DEFAULT_LANG } from './data/content.js'

const STORAGE_KEY = 'dsb-lang'

const LangContext = createContext(null)

function readLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (Object.hasOwn(CONTENT, saved)) return saved
  } catch {
    // localStorage bisa diblokir; abaikan
  }
  return DEFAULT_LANG
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readLang)

  const setLang = (next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // abaikan; pilihan tetap berlaku sampai halaman ditutup
    }
  }

  useEffect(() => {
    const { META } = CONTENT[lang]
    document.documentElement.lang = lang
    document.title = META.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', META.description)
  }, [lang])

  return <LangContext value={{ lang, setLang }}>{children}</LangContext>
}

export const useLang = () => useContext(LangContext)

// Semua teks (isi content.<bahasa>.js) dalam bahasa yang sedang dipilih
export const useContent = () => CONTENT[useLang().lang]
