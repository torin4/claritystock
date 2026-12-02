'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { applyTheme, readThemePref, saveThemePref, subscribeThemePref, type ThemePref } from '@/lib/theme/theme'

const OPTIONS: { value: ThemePref; label: string }[] = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

/** Segmented Dark / Light / System control for the settings panel. */
export default function ThemeToggle() {
  const pref = useSyncExternalStore<ThemePref>(subscribeThemePref, readThemePref, () => 'dark')

  // Follow the OS while "System" is selected.
  useEffect(() => {
    if (pref !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => applyTheme('system')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [pref])

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      style={{
        display: 'flex',
        border: '1px solid var(--border)',
        borderRadius: 8,
        overflow: 'hidden',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
      }}
    >
      {OPTIONS.map((o, i) => {
        const on = pref === o.value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => {
              saveThemePref(o.value)
            }}
            style={{
              flex: 1,
              padding: '8px 0',
              border: 'none',
              borderLeft: i === 0 ? 'none' : '1px solid var(--border)',
              background: on ? 'var(--accent-dim)' : 'transparent',
              color: on ? 'var(--accent-light)' : 'var(--text-2)',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              fontWeight: on ? 600 : 400,
              cursor: 'pointer',
            }}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
