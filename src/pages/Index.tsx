import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { DashboardSection } from '@/components/DashboardSection'
import { JobCheckerSection } from '@/components/JobCheckerSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { StatsSection } from '@/components/StatsSection'
import { FooterSection } from '@/components/FooterSection'

export function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      <main className="container mx-auto px-4 py-12 space-y-24">
        <HeroSection />
        <DashboardSection />
        <JobCheckerSection />
        <FeaturesSection />
        <StatsSection />
      </main>
      <FooterSection />
    </div>
  )
}

