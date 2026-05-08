export type Job = {
  code: string;
  title: string;
  location: string;
  country: "Vietnam" | "International";
  city: string;
  level: "C-level" | "Director" | "Manager" | "Engineer/Specialist";
  salaryBand: ">10000" | "5000-10000" | "2000-5000" | "<2000";
  industry: string;
  function: string;
  employment: "Permanent" | "Contract";
  jobType: "Full-time" | "Part-time";
  workMode: "Onsite" | "Hybrid" | "Remote";
  postedDate: string;
  description: string;
  requirements: string[];
};

export const INDUSTRIES = [
  "FMCG", "Retail", "IT", "Real Estate", "Manufacturing",
  "Logistics", "Hospitality", "Banking & Finance",
];
export const FUNCTIONS = [
  "HR", "Finance", "IT", "Sales & Marketing",
  "Supply Chain & Operations", "Legal", "R&D",
];
export const LEVELS = ["C-level", "Director", "Manager", "Engineer/Specialist"] as const;
export const SALARY_BANDS = [
  { value: ">10000", label: "> USD 10,000" },
  { value: "5000-10000", label: "USD 5,000 – 10,000" },
  { value: "2000-5000", label: "USD 2,000 – 5,000" },
  { value: "<2000", label: "< USD 2,000" },
] as const;
export const VN_CITIES = ["Hanoi", "Ho Chi Minh City", "Da Nang", "Binh Duong", "Hai Phong"];
export const INTL_COUNTRIES = ["Singapore", "Thailand", "Malaysia", "Japan", "United States"];

export const JOBS: Job[] = [
  {
    code: "TM-2401", title: "Chief Financial Officer",
    location: "Ho Chi Minh City, Vietnam", country: "Vietnam", city: "Ho Chi Minh City",
    level: "C-level", salaryBand: ">10000", industry: "Manufacturing", function: "Finance",
    employment: "Permanent", jobType: "Full-time", workMode: "Onsite",
    postedDate: "2026-05-02",
    description: "Lead financial strategy for a fast-growing manufacturing group with regional operations across Southeast Asia.",
    requirements: ["15+ years finance leadership", "CPA/ACCA preferred", "M&A experience", "Fluent English"],
  },
  {
    code: "TM-2402", title: "Head of E-commerce",
    location: "Hanoi, Vietnam", country: "Vietnam", city: "Hanoi",
    level: "Director", salaryBand: "5000-10000", industry: "Retail", function: "Sales & Marketing",
    employment: "Permanent", jobType: "Full-time", workMode: "Hybrid",
    postedDate: "2026-04-28",
    description: "Own the end-to-end e-commerce P&L for a leading omnichannel retailer.",
    requirements: ["10+ years digital commerce", "Marketplace expertise", "Performance marketing"],
  },
  {
    code: "TM-2403", title: "Senior Software Engineer",
    location: "Singapore", country: "International", city: "Singapore",
    level: "Engineer/Specialist", salaryBand: "5000-10000", industry: "IT", function: "IT",
    employment: "Permanent", jobType: "Full-time", workMode: "Remote",
    postedDate: "2026-04-25",
    description: "Build scalable backend systems in Go and TypeScript for a high-growth fintech.",
    requirements: ["5+ years backend", "Distributed systems", "Cloud-native (AWS/GCP)"],
  },
  {
    code: "TM-2404", title: "Plant Director",
    location: "Binh Duong, Vietnam", country: "Vietnam", city: "Binh Duong",
    level: "Director", salaryBand: ">10000", industry: "Manufacturing", function: "Supply Chain & Operations",
    employment: "Permanent", jobType: "Full-time", workMode: "Onsite",
    postedDate: "2026-04-20",
    description: "Run a 1,500-headcount plant with full P&L responsibility.",
    requirements: ["Lean / Six Sigma", "Multinational experience", "Vietnamese & English"],
  },
  {
    code: "TM-2405", title: "HR Business Partner",
    location: "Ho Chi Minh City, Vietnam", country: "Vietnam", city: "Ho Chi Minh City",
    level: "Manager", salaryBand: "2000-5000", industry: "FMCG", function: "HR",
    employment: "Permanent", jobType: "Full-time", workMode: "Hybrid",
    postedDate: "2026-04-18",
    description: "Strategic HRBP for the commercial organization of a global FMCG leader.",
    requirements: ["7+ years HRBP", "FMCG background", "Strong stakeholder management"],
  },
  {
    code: "TM-2406", title: "Real Estate Investment Manager",
    location: "Hanoi, Vietnam", country: "Vietnam", city: "Hanoi",
    level: "Manager", salaryBand: "5000-10000", industry: "Real Estate", function: "Finance",
    employment: "Permanent", jobType: "Full-time", workMode: "Onsite",
    postedDate: "2026-04-15",
    description: "Source and execute commercial real estate investments across Vietnam.",
    requirements: ["Deal underwriting", "Capital markets", "CFA preferred"],
  },
];
