import { Shield } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 border-t border-border/30">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Shield className="w-5 h-5 text-primary" />
          <span>FraudGuard</span>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-6 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} FraudGuard. Protecting job seekers with AI.
          </p>
          <a href="https://github.com/job-guard-spark-main" className="hover:text-foreground transition-colors" target="_blank" rel="noopener">
            GitHub
          </a>
          <a href="./README.md#for-lecturers--educational-use" className="hover:text-foreground transition-colors">
            For Educators
          </a>
          <span>•</span>
          <span>Built with ❤️ for job safety</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
