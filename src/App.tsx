import { AppShell } from './components/layout/AppShell'
import { ToastProvider } from './components/ui/Toast'
import { ChatProvider } from './hooks/useChat'
import { NavigationProvider, useNavigation } from './hooks/useNavigation'
import { AssistantPage } from './pages/AssistantPage'
import { BabyCarePage } from './pages/BabyCarePage'
import { HomePage } from './pages/HomePage'
import { RemindersPage } from './pages/RemindersPage'
import { TrackerPage } from './pages/TrackerPage'

function CurrentPage() {
  const { route } = useNavigation()

  switch (route) {
    case 'home':
      return <HomePage />
    case 'assistant':
      return <AssistantPage />
    case 'care':
      return <BabyCarePage />
    case 'tracker':
      return <TrackerPage />
    case 'reminders':
      return <RemindersPage />
    default:
      return <HomePage />
  }
}

export default function App() {
  return (
    <NavigationProvider>
      <ToastProvider>
        <ChatProvider>
          <AppShell>
            <CurrentPage />
          </AppShell>
        </ChatProvider>
      </ToastProvider>
    </NavigationProvider>
  )
}
