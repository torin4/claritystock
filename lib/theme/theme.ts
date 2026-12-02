/**
 * Colour theme preference. Stored per browser in localStorage; applied as
 * `data-theme` on <html> (globals.css holds the light palette under
 * `:root[data-theme="light"]`). Dark is the default.
 */

export type ThemePref = 'dark' | 'light' | 'system'
export type ResolvedTheme = 'dark' | 'light'

export const THEME_STORAGE_KEY = 'cs-theme'

export function readThemePref(): ThemePref {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY)
    if (v === 'light' || v === 'dark' || v === 'system') return v
  } catch {}
  return 'dark'
}

export function resolveTheme(pref: ThemePref): ResolvedTheme {
  if (pref === 'system') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }
  return pref
}

export function applyTheme(pref: ThemePref) {
  document.documentElement.dataset.theme = resolveTheme(pref)
}

const listeners = new Set<() => void>()

/** For useSyncExternalStore: notified when the preference changes in this tab. */
export function subscribeThemePref(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function saveThemePref(pref: ThemePref) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, pref)
  } catch {}
  applyTheme(pref)
  listeners.forEach((cb) => cb())
}

/**
 * Runs in <head> before first paint so the page never flashes the wrong theme.
 * Kept dependency-free: it is injected as a string.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var p=localStorage.getItem('${THEME_STORAGE_KEY}');var t=p==='light'?'light':p==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):'dark';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})()`
