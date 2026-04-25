import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import DashboardSection from "@/components/DashboardSection";

const Dashboard = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <DashboardSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Dashboard;
