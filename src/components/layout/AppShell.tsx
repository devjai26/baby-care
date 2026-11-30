import { useState } from 'react'
import type { ReactNode } from 'react'

import { MobileHeader } from './MobileHeader'
import { MobileNav } from './MobileNav'
import { SettingsSheet } from './SettingsSheet'
import { SidebarNav } from './SidebarNav'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const openSettings = () => setSettingsOpen(true)

  return (
    <div className="min-h-screen bg-background text-ink">
      <SidebarNav onOpenSettings={openSettings} />

      <div className="lg:pl-72">
        <MobileHeader onOpenSettings={openSettings} />
        <main className="mx-auto w-full max-w-4xl px-4 pt-6 pb-28 sm:px-6 lg:pt-12 lg:pb-16">
          {children}
        </main>
      </div>

      <MobileNav />
      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}
