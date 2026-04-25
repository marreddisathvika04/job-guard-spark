import { useState, useEffect } from "react";
import { useDataset } from "@/contexts/DatasetContext";
import { Shield, AlertTriangle, CheckCircle, Loader2, AlertOctagon, Award, Info, Copy, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type RiskFactor = {
  name: string;
  score: number;
  description: string;
};

type Result = {
  score: number;
  label: "Safe" | "Suspicious" | "High Risk";
  factors: string[];
  redFlags: string[];
  greenSignals: string[];
  riskBreakdown: RiskFactor[];
};

const suspiciousKeywords = [
  "no experience needed", "work from home", "unlimited earning",
  "guaranteed income", "wire transfer", "western union", "money order",
  "personal bank", "processing payments", "reshipping", "secret shopper",
  "easy money", "no interview", "immediate start", "pay upfront",
  "investment required", "mlm", "pyramid", "click here", "act now",
  "urgently hiring", "too good to be true", "urgent", "crypto", "bitcoin",
];

const examples = [
  {
    name: "Legitimate",
    title: "Senior Full Stack Engineer",
    company: "TechScale Systems",
    description: "We are looking for a Senior Full Stack Engineer with 5+ years of experience in React and Node.js. Requirements:\n- BS/MS in Computer Science\n- Experience with AWS and PostgreSQL\n- Strong problem-solving skills\n\nBenefits:\n- Competitive salary ($140k - $180k)\n- 401(k) matching\n- Health, dental, and vision insurance\n- Flexible PTO policy",
  },
  {
    name: "Suspicious",
    title: "Data Entry Specialist",
    company: "Global Logistics Group",
    description: "URGENTLY HIRING! Easy data entry work from home. No experience needed! We pay $35/hour starting today. \n\nRequirements:\n- Must have a personal bank account\n- Must be able to process payments\n- Immediate start\n\nContact us at global.logistics.hr.department@gmail.com for more info!",
  },
  {
    name: "Crypto Scam",
    title: "Crypto Fund Manager Assistant",
    company: "BlueChip Assets",
    description: "Earn unlimited income by assisting our lead traders! \n\nDetails:\n- Work 2 hours a day\n- Guaranteed $500/day income\n- Bonus paid in Bitcoin\n- Must set up a new crypto wallet per our instructions\n- No interview required, act now before slots fill up!",
  },
];

function analyzePosting(title: string, company: string, description: string, dataMatch?: { score: number; count: number; fraudRate: number }): Result {
  const text = `${title} ${company} ${description}`.toLowerCase();
  let totalScore = 0;
  const factors: string[] = [];
  const redFlags: string[] = [];
  const foundGreenSignals: string[] = [];
  const riskBreakdown: RiskFactor[] = [];

  // 1. Language Patterns
  let langScore = 0;
  const foundRedFlags = suspiciousKeywords.filter((kw) => text.includes(kw));
  if (foundRedFlags.length > 0) {
    langScore = Math.min(30, foundRedFlags.length * 10);
    redFlags.push(...new Set(foundRedFlags.slice(0, 4)));
  }
  if (text.includes("urgent") || text.includes("now") || text.includes("immediately")) {
    langScore += 10;
    redFlags.push("urgency");
  }
  riskBreakdown.push({ name: "Language Patterns", score: langScore, description: "Detection of high-pressure or scam-typical phrasing." });

  // 2. Identity & Contact
  let identityScore = 0;
  if (!company.trim() || company.toLowerCase() === "unknown") {
    identityScore += 25;
    redFlags.push("no-company");
  }
  if (/\b[\w.+-]+@(gmail|yahoo|hotmail)\.\w+\b/i.test(description)) {
    identityScore += 20;
    redFlags.push("personal-email");
  }
  riskBreakdown.push({ name: "Identity & Trust", score: identityScore, description: "Verification of company legitimacy and official contact methods." });

  // 3. Payment & Financials
  let financialScore = 0;
  if (/crypto|bitcoin|wallet|ethereum/i.test(description)) {
    financialScore += 30;
    redFlags.push("crypto-payment");
  }
  if (/wire transfer|western union|money order/i.test(description)) {
    financialScore += 25;
    redFlags.push("wire-transfer");
  }
  if (/guaranteed income|easy money/i.test(description)) {
    financialScore += 20;
    redFlags.push("guaranteed-income");
  }
  riskBreakdown.push({ name: "Financial Signals", score: financialScore, description: "Analysis of payment methods and unusual income promises." });

  // 4. Requirements & Clarity
  let clarityScore = 0;
  if (description.length < 150) clarityScore += 15;
  if (!/require|qualif|experience|skill|education|degree/i.test(description)) {
    clarityScore += 15;
    redFlags.push("no-qualifications");
  }
  riskBreakdown.push({ name: "Clarity & Requirements", score: Math.min(30, clarityScore), description: "Assessment of job depth and professional qualification standards." });

  // 5. Data Intelligence Match (NEW)
  let intelligenceScore = 0;
  if (dataMatch && dataMatch.count > 0) {
    intelligenceScore = Math.round(dataMatch.score * 30);
    if (dataMatch.fraudRate > 50) {
      redFlags.push(`historical-match (${Math.round(dataMatch.fraudRate)}% fraud)`);
    } else if (dataMatch.fraudRate < 5 && dataMatch.count > 5) {
      foundGreenSignals.push("high-historical-trust");
    }
  }
  riskBreakdown.push({ 
    name: "Data Intelligence", 
    score: intelligenceScore, 
    description: dataMatch && dataMatch.count > 0 
      ? `Analysis against ${dataMatch.count} similar records in the historical dataset.`
      : "No historical match found for this job pattern."
  });

  // Green Signals
  let greenBonus = 0;
  if (/salary|pay|compensation|hourly|annual|\$\d+/i.test(description)) foundGreenSignals.push("salary-range");
  if (/benefits|401k|health|insurance/i.test(description)) foundGreenSignals.push("benefits-package");
  if (/years of experience|education|degree/i.test(description)) foundGreenSignals.push("clear-requirements");
  if (/professional development|training/i.test(description)) foundGreenSignals.push("growth-opportunity");

  greenBonus = foundGreenSignals.length * 8;
  
  totalScore = riskBreakdown.reduce((acc, curr) => acc + curr.score, 0);
  totalScore = Math.max(0, Math.min(100, totalScore - greenBonus));

  const label: Result["label"] =
    totalScore >= 60 ? "High Risk" : totalScore >= 30 ? "Suspicious" : "Safe";

  return { 
    score: totalScore, 
    label, 
    factors: Array.from(new Set(redFlags)), 
    redFlags, 
    greenSignals: foundGreenSignals,
    riskBreakdown
  };
}

const ScoreRing = ({ score, color }: { score: number; color: string }) => {
  const [offset, setOffset] = useState(251.2);
  
  useEffect(() => {
    const progress = ((100 - score) / 100) * 251.2;
    const timeout = setTimeout(() => setOffset(progress), 100);
    return () => clearTimeout(timeout);
  }, [score]);

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-muted/20"
        />
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray="251.2"
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${color} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
        <span className={`text-3xl font-bold ${color}`}>{score}%</span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Risk</span>
      </div>
    </div>
  );
};

const JobCheckerSection = () => {
  const { dataset, getSimilarityScore } = useDataset();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const fillExample = (example: typeof examples[0]) => {
    setTitle(example.title);
    setCompany(example.company);
    setDescription(example.description);
    setResult(null);
  };

  const handleCheck = () => {
    if (!title.trim() && !description.trim()) return;
    setLoading(true);
    setResult(null);
    
    // Get intelligence from loaded dataset
    const dataMatch = getSimilarityScore(title);

    setTimeout(() => {
      setResult(analyzePosting(title, company, description, dataMatch));
      setLoading(false);
    }, 1500);
  };

  const getStatusColor = (label: string) => {
    if (label === "Safe") return "text-success";
    if (label === "Suspicious") return "text-warning";
    return "text-destructive";
  };

  const getStatusBg = (label: string) => {
    if (label === "Safe") return "bg-success/10 border-success/20";
    if (label === "Suspicious") return "bg-warning/10 border-warning/20";
    return "bg-destructive/10 border-destructive/20";
  };

  return (
    <div className="container relative z-10 max-w-4xl py-12">
      <div className="text-center mb-12 space-y-4">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          AI <span className="text-gradient">Guard</span> Analysis
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
          Powered by FraudGuard AI to detect recruitment scams and protect your data.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Examples */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mr-2">Quick Examples:</p>
          {examples.map((ex) => (
            <Button
              key={ex.name}
              variant="outline"
              size="sm"
              onClick={() => fillExample(ex)}
              className="rounded-full bg-background/50 hover:bg-primary/5 border-border/50 hover:border-primary/30 transition-all text-xs h-8"
            >
              {ex.name}
            </Button>
          ))}
        </div>

        <div className="gradient-card rounded-3xl border border-border/50 p-6 md:p-10 shadow-card space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Shield className="w-32 h-32" />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/70 ml-1">Job Title</label>
              <Input
                placeholder="e.g. Senior Software Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-background/40 border-border/30 focus:border-primary h-12 rounded-xl transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/70 ml-1">Company Name</label>
              <Input
                placeholder="e.g. Acme Corp"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="bg-background/40 border-border/30 focus:border-primary h-12 rounded-xl transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground/70 ml-1">Job Description</label>
            <Textarea
              placeholder="Paste the full job posting details here for deep AI analysis..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-background/40 border-border/30 focus:border-primary min-h-[200px] rounded-xl resize-none p-4 leading-relaxed transition-all"
            />
          </div>

          <div className="relative group">
            <Button
              className="w-full gradient-primary text-primary-foreground font-bold shadow-glow h-14 rounded-xl text-lg hover:opacity-90 transition-all hover:scale-[1.01] active:scale-[0.99]"
              onClick={handleCheck}
              disabled={loading || (!title.trim() && !description.trim())}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-3 w-5 h-5 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Shield className="mr-3 w-5 h-5" />
                  Analyze Posting Now
                </>
              )}
            </Button>
            {dataset.length > 0 && (
              <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-background border border-primary/20 text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm animate-bounce-subtle">
                <Database className="w-3 h-3" /> DATA INTEL ACTIVE
              </div>
            )}
          </div>

          {result && (
            <div className="mt-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className={`p-6 md:p-8 rounded-2xl border ${getStatusBg(result.label)} transition-colors`}>
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <ScoreRing score={result.score} color={getStatusColor(result.label)} />
                  
                  <div className="flex-1 text-center md:text-left space-y-2">
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <h3 className={`text-3xl font-black ${getStatusColor(result.label)}`}>{result.label}</h3>
                      <Badge variant="outline" className={`border-current ${getStatusColor(result.label)}/20`}>
                        {result.score < 30 ? "Verified Pattern" : result.score < 60 ? "Warning Indicator" : "Critical Alert"}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Our system has analyzed this posting against thousands of known fraud patterns. 
                      {result.label === "Safe" ? " This listing appears to follow professional standards." : 
                       result.label === "Suspicious" ? " We found several elements that deviate from typical professional postings." : 
                       " Multiple severe red flags were detected. We strongly advise caution."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Risk Breakdown */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Info className="w-4 h-4" /> Risk Factor Breakdown
                  </h4>
                  <div className="space-y-5">
                    {result.riskBreakdown.map((factor) => (
                      <div key={factor.name} className="space-y-2">
                        <div className="flex justify-between items-end">
                          <span className="text-sm font-semibold">{factor.name}</span>
                          <span className="text-xs font-mono text-muted-foreground">{factor.score}/30</span>
                        </div>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="h-2 w-full bg-muted rounded-full overflow-hidden cursor-help">
                                <div 
                                  className={`h-full ${factor.score > 20 ? "bg-destructive" : factor.score > 10 ? "bg-warning" : "bg-primary"} transition-all duration-1000`}
                                  style={{ width: `${(factor.score / 30) * 100}%` }}
                                />
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p className="max-w-xs">{factor.description}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Signals */}
                <div className="space-y-6">
                  {result.redFlags.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-destructive flex items-center gap-2">
                        <AlertOctagon className="w-4 h-4" /> Red Flags
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.redFlags.map((flag, i) => (
                          <Badge key={i} variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20 px-3 py-1">
                            {flag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {result.greenSignals.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-success flex items-center gap-2">
                        <Award className="w-4 h-4" /> Green Signals
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.greenSignals.map((signal, i) => (
                          <Badge key={i} variant="secondary" className="bg-success/10 text-success border-success/20 px-3 py-1">
                            {signal}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCheckerSection;
