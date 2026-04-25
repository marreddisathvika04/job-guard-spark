import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, CheckCircle2, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

const ReportForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      toast.success("Report submitted successfully for review!");
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="text-center space-y-4 py-8 animate-in fade-in zoom-in duration-500">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-2">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h3 className="text-xl font-bold">Thank You!</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Your report has been submitted to our moderation team. It will be analyzed by our AI and added to the community feed if verified.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSubmitted(false)}
          className="border-primary/20 text-primary hover:bg-primary/5"
        >
          Submit Another Report
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground/70 ml-1">Job / Company Target</label>
        <Input 
          required 
          placeholder="e.g. Amazon 'Remote Assistant' Scam" 
          className="bg-background/40 border-border/30 focus:border-primary h-11"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground/70 ml-1">Scam Category</label>
        <Select required>
          <SelectTrigger className="bg-background/40 border-border/30 h-11">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="impersonation">Company Impersonation</SelectItem>
            <SelectItem value="reshipping">Package Reshipping</SelectItem>
            <SelectItem value="money-mule">Money Mule / Laundering</SelectItem>
            <SelectItem value="crypto">Cryptocurrency Scam</SelectItem>
            <SelectItem value="mlm">MLM / Pyramid Scheme</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-foreground/70 ml-1">Details of the Fraud</label>
        <Textarea 
          required 
          placeholder="Please describe what happened, any contact info used, or specific links if possible..." 
          className="bg-background/40 border-border/30 focus:border-primary min-h-[120px] resize-none"
        />
      </div>

      <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10 flex gap-3 items-start">
        <ShieldAlert className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
        <p className="text-[11px] text-destructive/80 leading-tight">
          By submitting, you agree that your report (excluding personal identity) will be visible to the community and used to train our AI model.
        </p>
      </div>

      <Button 
        type="submit" 
        disabled={loading}
        className="w-full gradient-primary text-primary-foreground font-bold shadow-glow h-12"
      >
        {loading ? "Processing..." : "Submit Report"}
        {!loading && <Send className="ml-2 w-4 h-4" />}
      </Button>
    </form>
  );
};

export default ReportForm;
