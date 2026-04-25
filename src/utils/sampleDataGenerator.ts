export interface JobRecord {
  title: string;
  company_profile: string;
  description: string;
  requirements: string;
  employment_type: string;
  required_experience: string;
  fraudulent: number;
}

const titles = [
  "Senior Software Engineer", "Data Entry Specialist", "Project Manager", "Customer Service Representative",
  "React Developer", "Marketing Coordinator", "Financial Analyst", "Operations Assistant",
  "Administrative Assistant", "Digital Marketing Specialist", "Sales Executive", "UX Designer",
  "Full Stack Developer", "Content Writer", "HR Manager", "Shipping Clerk", "Security Guard",
  "Medical Billing Assistant", "Virtual Assistant", "Crypto Trader Assistant", "Accountant"
];

const fraudulentTitles = [
  "Entry Level Data Entry - Work From Home", "Shipping & Receiving - $35/hr", "Personal Assistant - Quick Pay",
  "Virtual Crypto Fund Manager", "Money Processing Agent", "Package Sorting Specialist", 
  "Easy Remote Work - No Experience Required", "Secret Shopper - Earn $500 Weekly",
  "Urgent Work from Home - Immediate Start", "High Pay - Bitcoin Trader Assistant"
];

const companies = ["TechCorp", "Global Solutions", "Acme Inc.", "Bright Path", "NextGen Systems", "Private Recruitment", "Elite Services"];

const descriptions = [
  "We are seeking a talented individual to join our growing team. You will be responsible for various tasks including...",
  "Looking for a motivated professional with strong communication skills. Must be able to work independently...",
  "Join our dynamic company and help us achieve our goals. Competitive salary and benefits package included...",
  "URGENTLY HIRING! Easy work from home. No experience needed. Start immediately and earn high income...",
  "We need someone to process payments and handle package reshipping. High bonus potential for reliable workers...",
];

const employmentTypes = ["Full-time", "Part-time", "Contract", "Freelance"];
const experiences = ["Entry level", "Associate", "Mid-Senior level", "Director", "Executive"];

export function generateSampleDataset(count: number = 800): JobRecord[] {
  const dataset: JobRecord[] = [];
  
  for (let i = 0; i < count; i++) {
    const isFraudulent = Math.random() < 0.22; // ~22% fraud rate for sample
    const title = isFraudulent 
      ? fraudulentTitles[Math.floor(Math.random() * fraudulentTitles.length)]
      : titles[Math.floor(Math.random() * titles.length)];
      
    const company = companies[Math.floor(Math.random() * companies.length)] + (isFraudulent ? " (Recruiting)" : "");
    const description = isFraudulent 
      ? descriptions[3 + Math.floor(Math.random() * 2)] 
      : descriptions[Math.floor(Math.random() * 3)];
      
    dataset.push({
      title,
      company_profile: `We are a leading provider of ${company} services globaly.`,
      description,
      requirements: isFraudulent ? "Access to personal bank account, reliable internet, quick response." : "3+ years experience, Bachelors degree, portfolio.",
      employment_type: employmentTypes[Math.floor(Math.random() * employmentTypes.length)],
      required_experience: isFraudulent ? experiences[0] : experiences[Math.floor(Math.random() * experiences.length)],
      fraudulent: isFraudulent ? 1 : 0
    });
  }
  
  return dataset;
}
