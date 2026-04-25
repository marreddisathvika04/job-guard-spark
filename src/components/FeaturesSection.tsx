import { Brain, Zap, ShieldCheck, BarChart3, Search, Lock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description: "Our model analyzes text patterns, company data, and job details to detect fraud indicators.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get a fraud risk score in seconds. No signup required — just paste and check.",
  },
  {
    icon: ShieldCheck,
    title: "High Accuracy",
    description: "Trained on thousands of verified fraudulent and legitimate postings for reliable predictions.",
  },
  {
    icon: BarChart3,
    title: "Risk Breakdown",
    description: "Understand which factors contribute to the risk score with detailed breakdowns.",
  },
  {
    icon: Search,
    title: "Deep Text Analysis",
    description: "NLP techniques detect vague language, urgency tactics, and suspicious requirements.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "Your data is never stored or shared. All analysis happens in real-time and is discarded.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 gradient-glow opacity-30" />
      <div className="container relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Our fraud detection engine uses multiple signals to assess job posting authenticity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group gradient-card rounded-xl border border-border/50 p-6 shadow-card hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              style={{ animation: `fade-in-up 0.6s ease-out ${i * 0.1}s both` }}
            >
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 shadow-glow">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
