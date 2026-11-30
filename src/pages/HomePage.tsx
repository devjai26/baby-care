import { AssistantHero } from '../components/home/AssistantHero'
import { GreetingSection } from '../components/home/GreetingSection'
import { QuickActions } from '../components/home/QuickActions'
import { RecentActivity } from '../components/home/RecentActivity'
import { TodayOverview } from '../components/home/TodayOverview'
import { UpcomingReminders } from '../components/home/UpcomingReminders'

export function HomePage() {
  return (
    <div className="space-y-9 sm:space-y-10">
      <GreetingSection />
      <AssistantHero />
      <QuickActions />
      <TodayOverview />

      <div className="grid gap-9 sm:gap-10 md:grid-cols-2 md:gap-6">
        <UpcomingReminders />
        <RecentActivity />
      </div>
    </div>
  )
}
