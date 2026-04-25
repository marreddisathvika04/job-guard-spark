import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const questions = [
  {
    id: 1,
    question: "A company asks you to use your personal bank account to 'process payments' for their clients. Is this a red flag?",
    options: ["Yes, this is a classic money laundering or reshipping scam.", "No, it's a common remote job practice."],
    correct: 0,
    explanation: "Legitimate companies will never ask employees to use their personal bank accounts for business transactions."
  },
  {
    id: 2,
    question: "You receive a job offer from a 'Recruiter' using a @gmail.com address for a Fortune 500 company. Should you trust it?",
    options: ["Yes, many recruiters use personal emails.", "No, professional corporate recruiters use official company domains."],
    correct: 1,
    explanation: "Official communications from established companies will almost always come from a verified corporate email domain."
  },
  {
    id: 3,
    question: "A job listing for 'Entry Level Data Entry' offers $45/hour and requires no prior experience. What's the risk?",
    options: ["High - This pay is significantly above market rate for this role, often used as 'scam bait'.", "Low - This is just competitive market pricing for the current economy."],
    correct: 0,
    explanation: "If the pay seems 'too good to be true' for the level of effort or experience required, it usually is."
  },
  {
    id: 4,
    question: "A job requires you to pay an 'upfront fee' for training materials or software to be reimbursed later. Is this safe?",
    options: ["Safe - This is a standard onboarding cost in remote work.", "Unsafe - Legitimate employers provide all necessary equipment and training at no cost to you."],
    correct: 1,
    explanation: "Never pay money to get a job. Real employers invest in their employees, not the other way around."
  }
];

const FraudQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    const correct = index === questions[currentQuestion].correct;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    return (
      <div className="text-center space-y-6 py-8 animate-in zoom-in duration-500">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-2">
          <Award className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-3xl font-bold">Quiz Complete!</h3>
        <p className="text-xl text-muted-foreground">
          You scored <span className="text-primary font-bold">{score}</span> out of <span className="font-bold">{questions.length}</span>
        </p>
        <div className="p-6 bg-muted/30 rounded-xl max-w-sm mx-auto border border-border/50">
          <p className="text-sm italic">
            {score === questions.length 
              ? "Expert level! You have a sharp eye for fraud patterns." 
              : score >= questions.length / 2 
                ? "Good job, but there are still patterns you should watch out for."
                : "Continuous learning is key. Keep studying the red flags to stay safe!"}
          </p>
        </div>
        <Button onClick={resetQuiz} className="gradient-primary">
          <RotateCcw className="mr-2 w-4 h-4" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-semibold leading-snug">
          {questions[currentQuestion].question}
        </h3>

        <div className="grid gap-3">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              disabled={selectedOption !== null}
              onClick={() => handleOptionClick(index)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                selectedOption === index
                  ? isCorrect 
                    ? "bg-success/20 border-success text-success"
                    : "bg-destructive/20 border-destructive text-destructive"
                  : selectedOption !== null && index === questions[currentQuestion].correct
                    ? "bg-success/10 border-success/50 text-success/80"
                    : "bg-background/50 border-border/50 hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              <span className="text-sm font-medium">{option}</span>
              {selectedOption === index && (
                isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />
              )}
            </button>
          ))}
        </div>

        {selectedOption !== null && (
          <div className="p-5 bg-primary/5 border border-primary/20 rounded-xl space-y-2 animate-in slide-in-from-top-2">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Expert Insight</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">
              {questions[currentQuestion].explanation}
            </p>
            <div className="pt-2 flex justify-end">
              <Button onClick={nextQuestion} size="sm" className="bg-primary/20 text-primary hover:bg-primary/30 border-none shadow-none">
                {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
                <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FraudQuiz;
