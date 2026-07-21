'use client'

import { useEffect, useState } from 'react'
import styles from './LanguageSwitch.module.css'

export type PageLanguage = 'ja' | 'en'

const STORAGE_KEY = 'kansei-page-language'

type LanguageSwitchProps = {
  onLanguageChange?: (language: PageLanguage) => void
}

export default function LanguageSwitch({ onLanguageChange }: LanguageSwitchProps) {
  const [language, setLanguage] = useState<PageLanguage>('ja')

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    const initialLanguage: PageLanguage = saved === 'en' ? 'en' : 'ja'
    setLanguage(initialLanguage)
    document.documentElement.dataset.pageLang = initialLanguage
    onLanguageChange?.(initialLanguage)

    return () => {
      delete document.documentElement.dataset.pageLang
    }
  }, [])

  const selectLanguage = (nextLanguage: PageLanguage) => {
    setLanguage(nextLanguage)
    window.localStorage.setItem(STORAGE_KEY, nextLanguage)
    document.documentElement.dataset.pageLang = nextLanguage
    onLanguageChange?.(nextLanguage)
  }

  return (
    <div className={styles.wrapper} role="group" aria-label="Language selection">
      <button
        type="button"
        className={language === 'ja' ? styles.active : undefined}
        aria-pressed={language === 'ja'}
        onClick={() => selectLanguage('ja')}
      >
        JP
      </button>
      <span aria-hidden="true">|</span>
      <button
        type="button"
        className={language === 'en' ? styles.active : undefined}
        aria-pressed={language === 'en'}
        onClick={() => selectLanguage('en')}
      >
        EN
      </button>
    </div>
  )
}
