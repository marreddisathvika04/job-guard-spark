import LiveTicker from "./LiveTicker";
import FraudTrendChart from "./FraudTrendChart";
import TopFraudCategories from "./TopFraudCategories";
import RiskFactorBreakdown from "./RiskFactorBreakdown";
import RecentChecksPanel from "./RecentChecksPanel";
import CommunityReportsFeed from "./CommunityReportsFeed";
import HeatmapChart from "./HeatmapChart";

const DashboardSection = () => {
  return (
    <section className="py-12 relative animate-in fade-in duration-700">
      <div className="container relative z-10 max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Live <span className="text-gradient">Intelligence</span> Dashboard
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Real-time insights into global job market threats, fraud trends, and community-reported risks.
          </p>
        </div>

        {/* Live Ticker Alert */}
        <div className="mb-8 hover:scale-[1.01] transition-transform duration-300">
          <LiveTicker />
        </div>

        {/* Upper Charts Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <FraudTrendChart />
          </div>
          <div>
            <HeatmapChart />
          </div>
        </div>

        {/* Lower Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-8">
            <TopFraudCategories />
            <RiskFactorBreakdown />
          </div>
          <div className="lg:col-span-2 space-y-8">
             <div className="grid md:grid-cols-2 gap-8 h-full">
                <RecentChecksPanel />
                <CommunityReportsFeed />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
