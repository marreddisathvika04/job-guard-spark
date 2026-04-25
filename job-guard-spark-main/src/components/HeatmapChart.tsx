import { useMemo } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const HeatmapChart = () => {
  // Generate mock 30-day data
  const data = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      value: Math.floor(Math.random() * 10),
    }));
  }, []);

  const getColor = (value: number) => {
    if (value === 0) return "bg-muted/10";
    if (value < 3) return "bg-primary/20";
    if (value < 6) return "bg-primary/50";
    if (value < 9) return "bg-primary/80";
    return "bg-primary";
  };

  return (
    <div className="gradient-card rounded-2xl border border-border/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">30-Day Fraud Heatmap</h3>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-sm bg-primary/20" />
            <div className="w-2 h-2 rounded-sm bg-primary/50" />
            <div className="w-2 h-2 rounded-sm bg-primary/80" />
            <div className="w-2 h-2 rounded-sm bg-primary" />
          </div>
          <span>More</span>
        </div>
      </div>
      
      <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
        <TooltipProvider>
          {data.map((d) => (
            <Tooltip key={d.day}>
              <TooltipTrigger asChild>
                <div
                  className={`aspect-square rounded-md ${getColor(d.value)} transition-all hover:scale-110 cursor-pointer border border-white/5`}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs font-semibold">Day {d.day}: {d.value} cases</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
      <p className="mt-4 text-[10px] text-muted-foreground italic text-center">
        * Based on community reports and AI detections over the last 30 days.
      </p>
    </div>
  );
};

export default HeatmapChart;
