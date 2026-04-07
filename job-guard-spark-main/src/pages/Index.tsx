import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import DashboardSection from "@/components/DashboardSection";
import JobCheckerSection from "@/components/JobCheckerSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <DashboardSection />
        <JobCheckerSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
