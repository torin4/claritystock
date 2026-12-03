'use client'
import { useUIStore } from '@/stores/ui.store'
import BrandTitle from '@/components/layout/BrandTitle'
import ThemeToggle from '@/components/layout/ThemeToggle'

export default function MobileTopBar() {
  const setSidebarOpen = useUIStore(s => s.setSidebarOpen)

  return (
    <div className="mobile-bar">
      <BrandTitle size="mobile" priority />
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <ThemeToggle variant="cycle" />
        <button className="hamburger" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>
  )
}
