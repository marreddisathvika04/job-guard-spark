import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";

interface RecentCheck {
  id: number;
  title: string;
  company: string;
  score: number;
  label: "Safe" | "Suspicious" | "High Risk";
  timestamp: string;
}

const recentChecks: RecentCheck[] = [
  {
    id: 1,
    title: "Senior Developer",
    company: "TechCorp Inc",
    score: 12,
    label: "Safe",
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    title: "Work From Home - Easy Money",
    company: "Unknown",
    score: 78,
    label: "High Risk",
    timestamp: "4 hours ago",
  },
  {
    id: 3,
    title: "Customer Service Rep",
    company: "Global Services",
    score: 35,
    label: "Suspicious",
    timestamp: "6 hours ago",
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "Analytics Pro",
    score: 18,
    label: "Safe",
    timestamp: "8 hours ago",
  },
  {
    id: 5,
    title: "Guaranteed Income - Crypto",
    company: "CryptoEarn",
    score: 92,
    label: "High Risk",
    timestamp: "12 hours ago",
  },
];

const getIcon = (label: string) => {
  if (label === "Safe") return <CheckCircle className="w-4 h-4 text-success" />;
  if (label === "Suspicious") return <AlertTriangle className="w-4 h-4 text-warning" />;
  return <XCircle className="w-4 h-4 text-destructive" />;
};

const getScoreBg = (score: number) => {
  if (score < 30) return "bg-success/20 text-success";
  if (score < 60) return "bg-warning/20 text-warning";
  return "bg-destructive/20 text-destructive";
};

const RecentChecksPanel = () => {
  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <h3 className="text-lg font-bold mb-4 text-foreground">Recent Checks</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {recentChecks.map((check) => (
          <div
            key={check.id}
            className="flex items-center justify-between p-3 rounded-lg bg-background/30 border border-border/30 hover:border-border/50 transition-all"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {getIcon(check.label)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{check.title}</p>
                <p className="text-xs text-muted-foreground">{check.company} • {check.timestamp}</p>
              </div>
            </div>
            <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${getScoreBg(check.score)}`}>
              {check.score}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentChecksPanel;
