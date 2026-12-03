'use client'
import { useEffect, useSyncExternalStore } from 'react'
import { applyTheme, readThemePref, saveThemePref, subscribeThemePref, type ThemePref } from '@/lib/theme/theme'
import { MonitorIcon, MoonIcon, SunIcon } from '@/components/icons/ThemeIcons'

const OPTIONS: { value: ThemePref; label: string; Icon: typeof SunIcon }[] = [
  { value: 'light', label: 'Light', Icon: SunIcon },
  { value: 'dark', label: 'Dark', Icon: MoonIcon },
  { value: 'system', label: 'System', Icon: MonitorIcon },
]

function useThemePref(): ThemePref {
  const pref = useSyncExternalStore<ThemePref>(subscribeThemePref, readThemePref, () => 'dark')

  // Follow the OS while "System" is selected.
  useEffect(() => {
    if (pref !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => applyTheme('system')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [pref])

  return pref
}

/**
 * Theme control. `cycle` (sidebar / mobile bar) is one icon button showing the
 * current mode; each click moves Light -> Dark -> System. `segmented` (settings
 * panel) shows all three labelled. Every instance stays in sync.
 */
export default function ThemeToggle({ variant = 'segmented' }: { variant?: 'segmented' | 'cycle' }) {
  const pref = useThemePref()

  if (variant === 'cycle') {
    const i = OPTIONS.findIndex((o) => o.value === pref)
    const current = OPTIONS[i]
    const next = OPTIONS[(i + 1) % OPTIONS.length]
    return (
      <button
        type="button"
        className="theme-cycle-btn"
        onClick={() => saveThemePref(next.value)}
        aria-label={`Theme: ${current.label}. Switch to ${next.label}`}
        title={`Theme: ${current.label} (click for ${next.label})`}
      >
        <current.Icon size={15} />
      </button>
    )
  }

  return (
    <div role="radiogroup" aria-label="Theme" className="theme-toggle">
      {OPTIONS.map(({ value, label }) => {
        const on = pref === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={on}
            className={on ? 'theme-toggle-btn on' : 'theme-toggle-btn'}
            onClick={() => saveThemePref(value)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
