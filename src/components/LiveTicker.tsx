import { AlertTriangle, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

const alerts = [
  "🚨 5 suspicious postings detected in Tech sector - 40% increase from last week",
  "📊 Crypto payment schemes trending +35% in remote jobs",
  "⚠️ Personal email domains used in 62% of high-risk listings",
  "🔴 Guaranteed income claims show 500% spike this month",
  "💬 Community reported reshipping scams in 12 new postings",
  "📈 Wire transfer requests up 28% - major red flag",
  "⛔ Urgency language detected in 89% of flagged postings",
];

const LiveTicker = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % alerts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-r from-destructive/10 to-warning/10 border border-destructive/20 rounded-lg p-4 overflow-hidden">
      <div className="flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-destructive shrink-0 animate-pulse" />
        <div className="overflow-hidden">
          <div className="flex transition-all duration-700 ease-out">
            <p className="text-sm font-medium text-foreground whitespace-nowrap">{alerts[currentIndex]}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-1 mt-2 justify-end">
        {alerts.map((_, i) => (
          <div
            key={i}
            className={`h-1 w-1 rounded-full transition-all ${
              i === currentIndex ? "bg-destructive w-3" : "bg-destructive/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default LiveTicker;
