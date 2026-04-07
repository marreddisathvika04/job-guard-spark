import LiveTicker from "./LiveTicker";
import FraudTrendChart from "./FraudTrendChart";
import TopFraudCategories from "./TopFraudCategories";
import RiskFactorBreakdown from "./RiskFactorBreakdown";
import RecentChecksPanel from "./RecentChecksPanel";
import CommunityReportsFeed from "./CommunityReportsFeed";

const DashboardSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container relative z-10">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Live <span className="text-gradient">Fraud Intelligence</span> Dashboard
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time insights into job market threats, fraud trends, and community reports.
          </p>
        </div>

        {/* Live Ticker Alert */}
        <div className="mb-8">
          <LiveTicker />
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <FraudTrendChart />
          <TopFraudCategories />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <RiskFactorBreakdown />
          <div className="space-y-8">
            <RecentChecksPanel />
            <CommunityReportsFeed />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
