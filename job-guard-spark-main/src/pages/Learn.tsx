import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import FraudQuiz from "@/components/FraudQuiz";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield, AlertTriangle, AlertOctagon, Info, BookOpen, AlertCircle, HelpCircle } from "lucide-react";

const scamTypes = [
  {
    id: "impersonation",
    title: "Company Impersonation",
    description: "Scammers pretend to be from well-known companies like Google, Amazon, or Microsoft to build false trust.",
    redFlags: [
      "Unofficial email domains (e.g., career.google.recruiting@gmail.com)",
      "Unsolicited job offers via text or WhatsApp",
      "Vague company backgrounds or missing official website links",
      "Interviews conducted solely via chat (Skype, Telegram, Signal)"
    ],
    icon: <AlertCircle className="w-5 h-5 text-primary" />
  },
  {
    id: "reshipping",
    title: "Reshipping & Sorting Schemes",
    description: "Advertised as 'Shipping Manager' or 'Quality Control', these jobs involve receiving and forwarding stolen goods.",
    redFlags: [
      "Job involves receiving packages and shipping them to international addresses",
      "No interview required for a 'high-paying' logistics role",
      "Payments made via check or wire transfer for 'shipping costs'",
      "Pressure to act quickly on incoming 'priority' packages"
    ],
    icon: <AlertOctagon className="w-5 h-5 text-destructive" />
  },
  {
    id: "money-mule",
    title: "Money Laundering / Mule",
    description: "Recruits are asked to receive money into their personal bank account and then transfer it via crypto or wire.",
    redFlags: [
      "Requirement to use your personal bank account for company funds",
      "Job titles like 'Payment Processor' or 'Money Manager'",
      "Large bonuses promised for 'successful' transfers",
      "High pay for minimal work and no specialized training"
    ],
    icon: <AlertTriangle className="w-5 h-5 text-warning" />
  },
  {
    id: "crypto-scams",
    title: "Cryptocurrency Investment Scams",
    description: "Fake investment platforms or funds where victims are 'hired' to manage crypto assets but end up losing their own funds.",
    redFlags: [
      "Requirement to set up a new crypto wallet per specific instructions",
      "Investment required to 'unlock' earnings or commissions",
      "Promises of high, guaranteed returns in Bitcoin or Ethereum",
      "Anonymous management team or lack of whitepaper/legal info"
    ],
    icon: <Info className="w-5 h-5 text-primary" />
  }
];

const Learn = () => {
  return (
    <div className="min-h-screen animate-in fade-in duration-700">
      <Navbar />
      <main className="pt-24 pb-20 container max-w-7xl">
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
            <BookOpen className="w-4 h-4" /> Comprehensive Protection Guide
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
            Master <span className="text-gradient">Scam Awareness</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            In our world of digital recruitment, being informed is your first line of defense. 
            Understand the common tactics used by scammers and test your knowledge.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Guides Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Scam Type Encyclopedia</h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full space-y-4">
              {scamTypes.map((type) => (
                <AccordionItem 
                  key={type.id} 
                  value={type.id} 
                  className="gradient-card border border-border/50 rounded-2xl px-6 py-2 overflow-hidden transition-all duration-300 hover:border-primary/30 group"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center gap-4 text-left">
                      <div className="p-2 rounded-lg bg-background/50 border border-border/50 group-hover:scale-110 transition-transform">
                        {type.icon}
                      </div>
                      <span className="text-lg font-bold group-hover:text-primary transition-colors">{type.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-4 pb-6 space-y-6">
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{type.description}"
                    </p>
                    <div className="space-y-4">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-destructive flex items-center gap-2">
                        <AlertOctagon className="w-4 h-4" /> Warning Signs:
                      </h4>
                      <ul className="grid gap-3">
                        {type.redFlags.map((flag, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm p-3 rounded-xl bg-background/30 border border-border/50">
                            <span className="mt-1 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                            <span className="text-foreground/80">{flag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Quiz Section */}
          <div className="space-y-8 sticky top-24">
            <div className="flex items-center gap-3 mb-2">
              <HelpCircle className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Fraud Awareness Quiz</h2>
            </div>
            
            <div className="p-8 md:p-10 gradient-card rounded-3xl border border-border/50 shadow-glow relative overflow-hidden">
               <div className="absolute -top-10 -right-10 p-4 opacity-5 pointer-events-none">
                 <Shield className="w-48 h-48" />
               </div>
               
               <div className="relative">
                 <FraudQuiz />
               </div>
            </div>
            
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-start animate-in fade-in slide-in-from-right-4 duration-1000 delay-500">
               <Info className="w-5 h-5 text-primary shrink-0 mt-1" />
               <div className="space-y-1">
                 <p className="text-sm font-bold text-foreground">Pro-Tip for Job Seekers:</p>
                 <p className="text-sm text-muted-foreground leading-relaxed">
                   When in doubt, cross-check the job posting on the company's official 'Careers' page. If it's not there, it's likely a scam.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default Learn;
