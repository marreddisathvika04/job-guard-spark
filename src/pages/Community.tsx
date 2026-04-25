import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import CommunityReportsFeed from "@/components/CommunityReportsFeed";
import ReportForm from "@/components/ReportForm";
import { Flag, Users, MessageSquareShare, ShieldCheck, Heart } from "lucide-react";

const Community = () => {
  return (
    <div className="min-h-screen animate-in fade-in duration-700">
      <Navbar />
      <main className="pt-24 pb-20 container max-w-7xl">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
            <Users className="w-4 h-4" /> Collective Intelligence Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
            Join the <span className="text-gradient">Shield Network</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            The power of FraudGuard lies in its community. By reporting scams and validating findings, 
            you help build a safer job market for everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Feed Section */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Flag className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold tracking-tight text-foreground">Community Alert Feed</h2>
              </div>
              <span className="text-xs font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full uppercase tracking-wider">Live Updates</span>
            </div>
            
            <CommunityReportsFeed />
            
            <div className="p-10 text-center space-y-4 rounded-3xl border border-dashed border-border/50 bg-background/20 mt-8">
               <MessageSquareShare className="w-12 h-12 text-muted-foreground/30 mx-auto" />
               <h4 className="text-xl font-bold text-muted-foreground/70 tracking-tight">End of the Feed</h4>
               <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                 Don't see a scam you recently encountered? Be the first to report it and protect others.
               </p>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-5 space-y-8 sticky top-24">
            <div className="p-8 md:p-10 gradient-card rounded-3xl border border-border/50 shadow-glow relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-500">
                 <ShieldCheck className="w-48 h-48" />
               </div>
               
               <div className="relative space-y-6">
                 <div className="space-y-2">
                   <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                     Submit <span className="text-primary italic">Now</span>
                   </h2>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     Every report contributes to our real-time fraud intelligence database used for collective defense.
                   </p>
                 </div>
                 
                 <ReportForm />
               </div>
            </div>
            
            <div className="p-8 rounded-3xl bg-secondary/30 border border-border/50 space-y-4">
               <div className="flex items-center gap-3">
                 <div className="p-2 rounded-lg bg-primary/10">
                   <Heart className="w-5 h-5 text-primary" />
                 </div>
                 <h4 className="font-bold text-foreground">Why Your Contribution Matters</h4>
               </div>
               <p className="text-sm text-muted-foreground leading-relaxed">
                 Scammers pivot quickly. Your live reports help our AI learn new patterns 
                 <span className="text-foreground font-semibold px-1">before</span> 
                 they become widespread. You are part of the frontline defense.
               </p>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Community;
