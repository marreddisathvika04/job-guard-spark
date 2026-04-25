import { MessageCircle, TrendingUp, Flag } from "lucide-react";

interface Report {
  id: number;
  title: string;
  category: string;
  description: string;
  upvotes: number;
  reports: number;
}

const reports: Report[] = [
  {
    id: 1,
    title: "Fake Amazon Recruiter",
    category: "Impersonation",
    description: "Account claiming to recruit for Amazon but uses personal Gmail. Asked for upfront payment.",
    upvotes: 142,
    reports: 37,
  },
  {
    id: 2,
    title: "Reshipping Scheme Detected",
    category: "Package Reshipping",
    description: "Job asks to receive packages and forward them. Classic reshipping scam pattern.",
    upvotes: 89,
    reports: 23,
  },
  {
    id: 3,
    title: "Crypto Wallet Setup Trap",
    category: "Cryptocurrency",
    description: "Offers high pay for 'holding' crypto. Likely to steal wallet info or funds.",
    upvotes: 156,
    reports: 42,
  },
  {
    id: 4,
    title: "MLM Hidden as Job",
    category: "Multi-Level Marketing",
    description: "Job listing doesn't mention it's MLM until after application. Multiple red flags.",
    upvotes: 203,
    reports: 51,
  },
];

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    "Impersonation": "bg-destructive/20 text-destructive",
    "Package Reshipping": "bg-warning/20 text-warning",
    "Cryptocurrency": "bg-accent/20 text-accent",
    "Multi-Level Marketing": "bg-primary/20 text-primary",
  };
  return colors[category] || "bg-muted/20 text-muted-foreground";
};

const CommunityReportsFeed = () => {
  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Flag className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Community Reports</h3>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {reports.map((report) => (
          <div
            key={report.id}
            className="p-4 rounded-lg bg-background/30 border border-border/30 hover:border-border/50 transition-all"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <p className="text-sm font-semibold text-foreground">{report.title}</p>
                <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(report.category)}`}>
                  {report.category}
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{report.description}</p>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1 text-success">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{report.upvotes} helpful</span>
              </div>
              <div className="flex items-center gap-1 text-destructive">
                <Flag className="w-3.5 h-3.5" />
                <span>{report.reports} reports</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityReportsFeed;
