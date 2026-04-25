import { Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-shield.jpg";

const HeroSection = () => {
  const scrollToChecker = () => {
    document.getElementById("checker")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 gradient-glow opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center py-20">
        <div className="space-y-8" style={{ animation: "fade-in-up 0.8s ease-out" }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Shield className="w-4 h-4" />
            AI-Powered Fraud Detection
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Detect <span className="text-gradient">Fraudulent</span> Job Postings Instantly
          </h1>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Protect yourself from scam job listings using our advanced machine learning model. 
            Analyze any job posting in seconds and get a real-time fraud risk assessment.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition-opacity"
              onClick={scrollToChecker}
            >
              Check a Job Posting
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary/30 text-foreground hover:bg-primary/10"
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:block" style={{ animation: "fade-in-up 1s ease-out 0.2s both" }}>
          <div className="relative rounded-2xl overflow-hidden shadow-glow border border-primary/20">
            <img
              src={heroImage}
              alt="AI-powered fraud detection shield with digital network"
              width={1280}
              height={720}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
