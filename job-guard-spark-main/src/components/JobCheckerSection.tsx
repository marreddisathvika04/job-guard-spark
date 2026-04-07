import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, Loader2, AlertOctagon, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

type Result = {
  score: number;
  label: "Safe" | "Suspicious" | "High Risk";
  factors: string[];
  redFlags: string[];
  greenSignals: string[];
};

const suspiciousKeywords = [
  "no experience needed", "work from home", "unlimited earning",
  "guaranteed income", "wire transfer", "western union", "money order",
  "personal bank", "processing payments", "reshipping", "secret shopper",
  "easy money", "no interview", "immediate start", "pay upfront",
  "investment required", "mlm", "pyramid", "click here", "act now",
  "urgently hiring", "too good to be true", "urgent", "crypto", "bitcoin",
];

const greenSignals = [
  "benefits", "401k", "health insurance", "dental", "vision", "pension",
  "salary range", "$", "annual salary", "hourly rate", "competitive pay",
  "years of experience", "qualifications", "education required", "degree",
  "skills needed", "responsibilities", "requirements", "certifications",
  "performance bonus", "stock options", "professional development",
];

function analyzePosting(title: string, company: string, description: string): Result {
  const text = `${title} ${company} ${description}`.toLowerCase();
  const descLower = description.toLowerCase();
  let riskScore = 0;
  const factors: string[] = [];
  const redFlags: string[] = [];
  const foundGreenSignals: string[] = [];

  // Check red flags
  const foundRedFlags = suspiciousKeywords.filter((kw) => text.includes(kw));
  if (foundRedFlags.length > 0) {
    riskScore += foundRedFlags.length * 12;
    const uniqueFlags = [...new Set(foundRedFlags.slice(0, 4))];
    redFlags.push(...uniqueFlags);
    factors.push(`Contains suspicious phrases: "${uniqueFlags.slice(0, 3).join('", "')}"`);
  }

  // Check for personal email (red flag)
  if (/\b[\w.+-]+@(gmail|yahoo|hotmail)\.\w+\b/i.test(description)) {
    riskScore += 20;
    redFlags.push("personal-email");
    factors.push("Uses personal email address instead of corporate");
  }

  // Check for crypto mentions (red flag)
  if (/crypto|bitcoin|blockchain|wallet|ethereum/i.test(description)) {
    riskScore += 25;
    redFlags.push("crypto-payment");
    factors.push("Cryptocurrency or wallet-related payment requests");
  }

  // Check for urgency language (red flag)
  if (/urgent|asap|immediately|limited|now|hurry|fast/i.test(description)) {
    riskScore += 15;
    redFlags.push("urgency");
    factors.push("Uses pressure-based urgency language");
  }

  // Vague description
  if (description.length < 100) {
    riskScore += 20;
    redFlags.push("vague");
    factors.push("Job description is unusually short or vague");
  }

  // Missing company
  if (!company.trim()) {
    riskScore += 25;
    redFlags.push("no-company");
    factors.push("No company name provided");
  }

  // Excessive caps
  const capsRatio = (description.match(/[A-Z]/g) || []).length / (description.length || 1);
  if (capsRatio > 0.3 && description.length > 20) {
    riskScore += 15;
    redFlags.push("excessive-caps");
    factors.push("Excessive use of capital letters");
  }

  // No specific requirements
  if (!/require|qualif|experience|skill|education|degree/i.test(description)) {
    riskScore += 15;
    redFlags.push("no-qualifications");
    factors.push("No specific qualifications or requirements mentioned");
  }

  // Check for green signals
  if (/salary|pay|compensation|hourly|annual|\$\d+/i.test(description)) {
    foundGreenSignals.push("salary-range");
  }

  if (/benefits|401k|health|insurance|dental|vision|pension|retirement/i.test(description)) {
    foundGreenSignals.push("benefits-package");
  }

  if (/years of experience|education|degree|certifcation|qualif|skills needed/i.test(description)) {
    foundGreenSignals.push("clear-requirements");
  }

  if (/professional development|training|growth|advancement|career/i.test(description)) {
    foundGreenSignals.push("growth-opportunity");
  }

  if (/remote|flexible|hybrid|work from home/i.test(description) && riskScore < 40) {
    foundGreenSignals.push("flexible-work");
  }

  // Reduce score if green signals present
  if (foundGreenSignals.length > 0) {
    riskScore = Math.max(0, riskScore - foundGreenSignals.length * 8);
  }

  if (factors.length === 0 && redFlags.length === 0) {
    factors.push("No major red flags detected");
  }

  riskScore = Math.min(100, Math.max(0, riskScore));

  const label: Result["label"] =
    riskScore >= 60 ? "High Risk" : riskScore >= 30 ? "Suspicious" : "Safe";

  return { score: riskScore, label, factors, redFlags, greenSignals: foundGreenSignals };
}

const getRedFlagLabel = (flag: string): string => {
  const labels: Record<string, string> = {
    "guaranteed income": "💸 Guaranteed Income",
    "wire transfer": "🔴 Wire Transfer",
    "processing payments": "💰 Payment Processing",
    "reshipping": "📦 Reshipping",
    "secret shopper": "🕵️ Secret Shopper",
    "easy money": "⚡ Easy Money",
    "no interview": "❌ No Interview",
    "pay upfront": "💸 Pay Upfront",
    "personal-email": "📧 Personal Email",
    "crypto-payment": "🪙 Crypto Payment",
    "urgency": "⏰ Urgency Pressure",
    "vague": "❓ Vague Description",
    "no-company": "🏢 No Company",
    "excessive-caps": "🔊 EXCESSIVE CAPS",
    "no-qualifications": "❌ No Requirements",
  };
  return labels[flag] || flag;
};

const getGreenSignalLabel = (signal: string): string => {
  const labels: Record<string, string> = {
    "salary-range": "💵 Salary Range Listed",
    "benefits-package": "🎁 Benefits Package",
    "clear-requirements": "✓ Clear Requirements",
    "growth-opportunity": "📈 Career Growth",
    "flexible-work": "🏠 Flexible Work",
  };
  return labels[signal] || signal;
};

const JobCheckerSection = () => {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    if (!title.trim() && !description.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(analyzePosting(title, company, description));
      setLoading(false);
    }, 1500);
  };

  const getColor = (label: string) => {
    if (label === "Safe") return "text-success";
    if (label === "Suspicious") return "text-warning";
    return "text-destructive";
  };

  const getProgressColor = (score: number) => {
    if (score < 30) return "bg-success";
    if (score < 60) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <section id="checker" className="py-24 relative">
      <div className="container relative z-10 max-w-4xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Check a <span className="text-gradient">Job Posting</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Paste the job details below and our AI will analyze it for fraud indicators and green signals.
          </p>
        </div>

        <div className="gradient-card rounded-2xl border border-border/50 p-8 shadow-card space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Job Title</label>
              <Input
                placeholder="e.g. Software Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Company Name</label>
              <Input
                placeholder="e.g. Google"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="bg-background/50 border-border/50 focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Job Description</label>
            <Textarea
              placeholder="Paste the full job description here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-background/50 border-border/50 focus:border-primary min-h-[160px] resize-y"
            />
          </div>

          <Button
            className="w-full gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition-opacity"
            size="lg"
            onClick={handleCheck}
            disabled={loading || (!title.trim() && !description.trim())}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Shield className="mr-2 w-4 h-4" />
                Analyze Job Posting
              </>
            )}
          </Button>

          {result && (
            <div className="mt-6 space-y-6 rounded-xl border border-border/50 bg-background/30 p-6" style={{ animation: "fade-in-up 0.5s ease-out" }}>
              {/* Risk Score Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {result.label === "Safe" ? (
                    <CheckCircle className="w-8 h-8 text-success" />
                  ) : (
                    <AlertTriangle className={`w-8 h-8 ${getColor(result.label)}`} />
                  )}
                  <div>
                    <p className={`text-xl font-bold ${getColor(result.label)}`}>{result.label}</p>
                    <p className="text-sm text-muted-foreground">Fraud Risk Score</p>
                  </div>
                </div>
                <span className={`text-3xl font-bold ${getColor(result.label)}`}>{result.score}%</span>
              </div>

              <div className="relative h-3 rounded-full bg-muted overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ${getProgressColor(result.score)}`}
                  style={{ width: `${result.score}%` }}
                />
              </div>

              {/* Red Flags */}
              {result.redFlags.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertOctagon className="w-4 h-4 text-destructive" />
                    <p className="text-sm font-semibold text-destructive">Red Flags Detected:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.redFlags.map((flag, i) => (
                      <span key={i} className="badge-red">
                        {getRedFlagLabel(flag)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Green Signals */}
              {result.greenSignals.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-success" />
                    <p className="text-sm font-semibold text-success">Green Signals Found:</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.greenSignals.map((signal, i) => (
                      <span key={i} className="badge-green">
                        {getGreenSignalLabel(signal)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Risk Factors */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Risk Analysis:</p>
                <ul className="space-y-1.5">
                  {result.factors.map((factor, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span className="text-foreground/80">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobCheckerSection;
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobCheckerSection;
