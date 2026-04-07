import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-bold">
          <Shield className="w-5 h-5 text-primary" />
          FraudGuard
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#checker" className="hover:text-foreground transition-colors">Check a Job</a>
        </div>
        <Button
          size="sm"
          className="gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition-opacity"
          onClick={() => document.getElementById("checker")?.scrollIntoView({ behavior: "smooth" })}
        >
          Get Started
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
