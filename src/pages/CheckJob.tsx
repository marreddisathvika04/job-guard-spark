import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import JobCheckerSection from "@/components/JobCheckerSection";

const CheckJob = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16">
        <JobCheckerSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default CheckJob;
