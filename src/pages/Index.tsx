import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturesSection from "@/components/FeaturesSection";
import DashboardSection from "@/components/DashboardSection";
import JobCheckerSection from "@/components/JobCheckerSection";
import FooterSection from "@/components/FooterSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck, Zap, BarChart3, Users } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />
      <main className="relative">
        <HeroSection />
        
        <div className="relative z-10 -mt-12 mb-24">
          <StatsSection />
        </div>

        {/* Feature Highlights with Navigation */}
        <section className="py-24 bg-secondary/20 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
          <FeaturesSection />
          <div className="container mt-12 text-center">
            <Link to="/learn">
              <Button variant="outline" size="lg" className="rounded-full border-primary/20 hover:bg-primary/5 group">
                Explore Full Guide <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        </section>

        {/* Live Preview Section */}
        <section className="py-24 container max-w-7xl">
           <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
             <div className="space-y-6">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase tracking-widest">
                 <Zap className="w-3 h-3" /> Real-time Analysis
               </div>
               <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                 Try our <span className="text-gradient">AI Guard</span> right now
               </h2>
               <p className="text-muted-foreground text-lg leading-relaxed">
                 Don't just take our word for it. Paste any job posting below to see our multi-factor risk engine in action.
               </p>
               <div className="flex gap-4">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px] font-bold">
                        U{i}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground pt-2">
                    <span className="text-foreground font-bold">2.4k+</span> jobs analyzed today
                  </div>
               </div>
             </div>
             <div className="lg:order-2">
                <JobCheckerSection />
             </div>
           </div>
        </section>

        {/* Dashboard Preview */}
        <section className="py-24 bg-card/50 relative overflow-hidden border-y border-border/30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full gradient-glow opacity-30 pointer-events-none" />
          <div className="container relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-4 max-w-xl">
                <h2 className="text-4xl font-black tracking-tight">Global <span className="text-gradient">Fraud Feed</span></h2>
                <p className="text-muted-foreground text-lg">
                  Our dashboard tracks regional trends and emerging scam vectors in real-time.
                </p>
              </div>
              <Link to="/dashboard">
                <Button className="gradient-primary shadow-glow group">
                  View Full Dashboard <BarChart3 className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                </Button>
              </Link>
            </div>
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-500 scale-[0.98] hover:scale-100 origin-top">
              <DashboardSection />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 container text-center">
           <div className="max-w-3xl mx-auto space-y-8 p-12 rounded-[3rem] border border-primary/20 bg-primary/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <ShieldCheck className="w-32 h-32" />
             </div>
             <h2 className="text-4xl md:text-5xl font-black tracking-tight">Stay Protected. <br/><span className="text-gradient">Stay Vigilant.</span></h2>
             <p className="text-muted-foreground text-lg italic">
               "The best way to fight fraud is to share the knowledge. Your reports protect others."
             </p>
             <div className="flex flex-wrap justify-center gap-4">
                <Link to="/community">
                  <Button size="lg" className="gradient-primary h-14 px-8 rounded-2xl group shadow-glow">
                    <Users className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" /> Join the Community
                  </Button>
                </Link>
                <Link to="/check">
                  <Button variant="outline" size="lg" className="h-14 px-8 rounded-2xl border-primary/30 hover:bg-primary/5">
                    Start a New Analysis
                  </Button>
                </Link>
             </div>
           </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
