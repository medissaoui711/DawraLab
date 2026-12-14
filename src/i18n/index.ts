import { useEffect } from 'react'
import { useSettings } from '@/store/settings'
import { ar } from './ar'
import { en, type Dictionary } from './en'
import { fr } from './fr'

export type { Dictionary }

export type Lang = 'ar' | 'en' | 'fr'
export type Direction = 'ltr' | 'rtl'

export const DEFAULT_LANG: Lang = 'ar'

/** Languages offered in the language menu, labelled in their own script. */
export const LANGUAGES: { code: Lang; label: string; short: string; dir: Direction }[] = [
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
]

export const DICTIONARIES: Record<Lang, Dictionary> = { ar, en, fr }

export const directionOf = (lang: Lang): Direction =>
  LANGUAGES.find((l) => l.code === lang)?.dir ?? 'ltr'

/** Older saved settings may hold a language we no longer ship. */
const known = (lang: string | undefined): Lang =>
  lang === 'ar' || lang === 'en' || lang === 'fr' ? lang : DEFAULT_LANG

/** Text for the current language, outside React (e.g. inside effects). */
export function currentDictionary(): Dictionary {
  return DICTIONARIES[known(useSettings.getState().lang)]
}

export function useI18n() {
  const lang = known(useSettings((s) => s.lang))
  return { t: DICTIONARIES[lang], lang, dir: directionOf(lang) } as const
}

/** Keeps <html lang dir> and the tab title in sync with the chosen language; `page` names a page other than the board. */
export function useDocumentLanguage(page?: string) {
  const { t, lang, dir } = useI18n()
  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    document.title = page ? `${page} · ${t.app.title}` : `${t.app.title} · ${t.app.subtitle}`
  }, [t, lang, dir, page])
}
