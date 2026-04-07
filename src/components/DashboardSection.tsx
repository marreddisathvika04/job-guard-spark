import { LiveTicker } from './LiveTicker'
import { FraudTrendChart } from './FraudTrendChart'
import { TopFraudCategories } from './TopFraudCategories'
import { RiskFactorBreakdown } from './RiskFactorBreakdown'
import { RecentChecksPanel } from './RecentChecksPanel'
import { CommunityReportsFeed } from './CommunityReportsFeed'
import { Card } from '@/components/ui/card'

export function DashboardSection() {
  return (
    <div className="space-y-8">
      {/* Live Ticker */}
      <LiveTicker />

      <div className="dashboard-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Charts */}
        <FraudTrendChart />
        <TopFraudCategories />
        <RiskFactorBreakdown />
        
        {/* Panels */}
        <RecentChecksPanel />
        <CommunityReportsFeed />
      </div>
    </div>
  )
}

