import { Shield } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 border-t border-border/30">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Shield className="w-5 h-5 text-primary" />
          <span>FraudGuard</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} FraudGuard. Protecting job seekers with AI.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
