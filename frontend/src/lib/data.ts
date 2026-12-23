/* ==================================================================
   Illustrative sample data for the CareerIQ Rwanda prototype.
   Every figure here is demo data — not official statistics. In
   production these come from NISR, MIFOTRA, RDB, job portals, etc.
   ================================================================== */

export type Province = "Kigali City" | "Northern" | "Southern" | "Eastern" | "Western";

export interface District {
  name: string;
  province: Province;
  col: number;
  row: number;
  demand: number; // open vacancies (demo)
  unemployment: number; // %
  youthUnemployment: number; // %
  population: number; // thousands
}

/** Tile-map positions are approximate, not geographic boundaries */
export const DISTRICTS: District[] = [
  { name: "Rubavu", province: "Western", col: 0, row: 0, demand: 1840, unemployment: 17.2, youthUnemployment: 22.1, population: 546 },
  { name: "Musanze", province: "Northern", col: 1, row: 0, demand: 2210, unemployment: 14.1, youthUnemployment: 19.4, population: 476 },
  { name: "Burera", province: "Northern", col: 2, row: 0, demand: 610, unemployment: 15.8, youthUnemployment: 21.0, population: 387 },
  { name: "Gicumbi", province: "Northern", col: 3, row: 0, demand: 790, unemployment: 15.1, youthUnemployment: 20.2, population: 448 },
  { name: "Nyagatare", province: "Eastern", col: 4, row: 0, demand: 1420, unemployment: 13.6, youthUnemployment: 18.3, population: 653 },
  { name: "Nyabihu", province: "Western", col: 0, row: 1, demand: 540, unemployment: 16.4, youthUnemployment: 21.8, population: 319 },
  { name: "Gakenke", province: "Northern", col: 1, row: 1, demand: 480, unemployment: 16.9, youthUnemployment: 22.5, population: 356 },
  { name: "Rulindo", province: "Northern", col: 2, row: 1, demand: 720, unemployment: 14.7, youthUnemployment: 19.9, population: 350 },
  { name: "Gasabo", province: "Kigali City", col: 3, row: 1, demand: 9870, unemployment: 12.4, youthUnemployment: 17.6, population: 879 },
  { name: "Gatsibo", province: "Eastern", col: 4, row: 1, demand: 930, unemployment: 14.9, youthUnemployment: 20.4, population: 551 },
  { name: "Rutsiro", province: "Western", col: 0, row: 2, demand: 390, unemployment: 18.3, youthUnemployment: 24.0, population: 368 },
  { name: "Ngororero", province: "Western", col: 1, row: 2, demand: 420, unemployment: 17.8, youthUnemployment: 23.1, population: 368 },
  { name: "Muhanga", province: "Southern", col: 2, row: 2, demand: 1310, unemployment: 15.2, youthUnemployment: 20.6, population: 358 },
  { name: "Nyarugenge", province: "Kigali City", col: 3, row: 2, demand: 7640, unemployment: 13.1, youthUnemployment: 18.2, population: 374 },
  { name: "Kicukiro", province: "Kigali City", col: 4, row: 2, demand: 6120, unemployment: 12.9, youthUnemployment: 17.9, population: 491 },
  { name: "Rwamagana", province: "Eastern", col: 5, row: 2, demand: 1180, unemployment: 14.2, youthUnemployment: 19.1, population: 484 },
  { name: "Kayonza", province: "Eastern", col: 6, row: 2, demand: 870, unemployment: 15.0, youthUnemployment: 20.3, population: 457 },
  { name: "Karongi", province: "Western", col: 0, row: 3, demand: 760, unemployment: 16.6, youthUnemployment: 22.4, population: 377 },
  { name: "Ruhango", province: "Southern", col: 1, row: 3, demand: 560, unemployment: 16.2, youthUnemployment: 21.7, population: 359 },
  { name: "Kamonyi", province: "Southern", col: 2, row: 3, demand: 980, unemployment: 14.6, youthUnemployment: 19.6, population: 450 },
  { name: "Bugesera", province: "Eastern", col: 3, row: 3, demand: 1960, unemployment: 13.9, youthUnemployment: 18.8, population: 551 },
  { name: "Ngoma", province: "Eastern", col: 4, row: 3, demand: 640, unemployment: 15.7, youthUnemployment: 21.2, population: 404 },
  { name: "Kirehe", province: "Eastern", col: 5, row: 3, demand: 580, unemployment: 16.1, youthUnemployment: 21.6, population: 460 },
  { name: "Nyamasheke", province: "Western", col: 0, row: 4, demand: 470, unemployment: 17.5, youthUnemployment: 23.3, population: 433 },
  { name: "Nyamagabe", province: "Southern", col: 1, row: 4, demand: 450, unemployment: 17.1, youthUnemployment: 22.9, population: 371 },
  { name: "Nyanza", province: "Southern", col: 2, row: 4, demand: 690, unemployment: 15.9, youthUnemployment: 21.3, population: 365 },
  { name: "Rusizi", province: "Western", col: 0, row: 5, demand: 1120, unemployment: 16.8, youthUnemployment: 22.6, population: 485 },
  { name: "Nyaruguru", province: "Southern", col: 1, row: 5, demand: 350, unemployment: 18.0, youthUnemployment: 23.8, population: 318 },
  { name: "Huye", province: "Southern", col: 2, row: 5, demand: 1540, unemployment: 14.4, youthUnemployment: 19.3, population: 381 },
  { name: "Gisagara", province: "Southern", col: 3, row: 5, demand: 410, unemployment: 17.4, youthUnemployment: 23.0, population: 397 },
];

export const PROVINCES: Province[] = ["Kigali City", "Northern", "Southern", "Eastern", "Western"];

export const SECTORS = [
  "ICT & Digital",
  "Agriculture & Agro-processing",
  "Construction",
  "Health",
  "Tourism & Hospitality",
  "Manufacturing",
  "Finance & Insurance",
  "Energy",
  "Education",
  "Transport & Logistics",
  "Creative Industries",
  "Mining",
] as const;
export type Sector = (typeof SECTORS)[number];

export interface Occupation {
  id: string;
  title: string;
  isco: string;
  sector: Sector;
  salaryMin: number;
  salaryMax: number;
  demand: "Very high" | "High" | "Moderate" | "Low";
  growth: number; // % expected 5-yr growth
  outlook: "Emerging" | "Growing" | "Stable" | "Declining";
  skills: { name: string; level: number }[]; // required level 0-100
}

export const OCCUPATIONS: Occupation[] = [
  {
    id: "data-analyst", title: "Data Analyst", isco: "2511", sector: "ICT & Digital",
    salaryMin: 650_000, salaryMax: 1_600_000, demand: "Very high", growth: 34, outlook: "Emerging",
    skills: [
      { name: "SQL", level: 85 }, { name: "Python", level: 75 }, { name: "Statistics", level: 80 },
      { name: "Data visualisation", level: 80 }, { name: "Excel", level: 70 }, { name: "Communication", level: 70 },
    ],
  },
  {
    id: "software-developer", title: "Software Developer", isco: "2512", sector: "ICT & Digital",
    salaryMin: 700_000, salaryMax: 2_200_000, demand: "Very high", growth: 29, outlook: "Growing",
    skills: [
      { name: "JavaScript", level: 85 }, { name: "Python", level: 65 }, { name: "Databases", level: 70 },
      { name: "Git", level: 75 }, { name: "Problem solving", level: 85 }, { name: "Communication", level: 60 },
    ],
  },
  {
    id: "solar-technician", title: "Solar PV Technician", isco: "7411", sector: "Energy",
    salaryMin: 300_000, salaryMax: 750_000, demand: "High", growth: 41, outlook: "Emerging",
    skills: [
      { name: "Electrical installation", level: 85 }, { name: "Safety standards", level: 80 },
      { name: "System sizing", level: 70 }, { name: "Customer service", level: 55 },
    ],
  },
  {
    id: "agronomist", title: "Agronomist / Farm Advisor", isco: "2132", sector: "Agriculture & Agro-processing",
    salaryMin: 400_000, salaryMax: 950_000, demand: "High", growth: 18, outlook: "Growing",
    skills: [
      { name: "Crop science", level: 85 }, { name: "Soil management", level: 75 },
      { name: "Data collection", level: 60 }, { name: "Extension training", level: 70 },
    ],
  },
  {
    id: "nurse", title: "Registered Nurse", isco: "2221", sector: "Health",
    salaryMin: 380_000, salaryMax: 900_000, demand: "High", growth: 16, outlook: "Stable",
    skills: [
      { name: "Patient care", level: 90 }, { name: "Clinical procedures", level: 85 },
      { name: "Health records", level: 60 }, { name: "Communication", level: 75 },
    ],
  },
  {
    id: "digital-marketer", title: "Digital Marketing Specialist", isco: "2431", sector: "Creative Industries",
    salaryMin: 450_000, salaryMax: 1_200_000, demand: "High", growth: 26, outlook: "Growing",
    skills: [
      { name: "Social media", level: 85 }, { name: "Content writing", level: 75 },
      { name: "Analytics", level: 65 }, { name: "Design basics", level: 60 }, { name: "Communication", level: 80 },
    ],
  },
  {
    id: "civil-engineer", title: "Civil Engineer", isco: "2142", sector: "Construction",
    salaryMin: 800_000, salaryMax: 2_000_000, demand: "Moderate", growth: 12, outlook: "Stable",
    skills: [
      { name: "Structural design", level: 85 }, { name: "AutoCAD", level: 75 },
      { name: "Project management", level: 70 }, { name: "Site supervision", level: 75 },
    ],
  },
  {
    id: "tour-guide", title: "Tour & Travel Consultant", isco: "4221", sector: "Tourism & Hospitality",
    salaryMin: 250_000, salaryMax: 650_000, demand: "Moderate", growth: 14, outlook: "Growing",
    skills: [
      { name: "Languages", level: 80 }, { name: "Customer service", level: 85 },
      { name: "Booking systems", level: 60 }, { name: "Local heritage", level: 70 },
    ],
  },
  {
    id: "accountant", title: "Accountant", isco: "2411", sector: "Finance & Insurance",
    salaryMin: 550_000, salaryMax: 1_500_000, demand: "Moderate", growth: 8, outlook: "Stable",
    skills: [
      { name: "Financial reporting", level: 85 }, { name: "Tax compliance", level: 75 },
      { name: "Excel", level: 80 }, { name: "Accounting software", level: 70 },
    ],
  },
  {
    id: "data-entry", title: "Data Entry Clerk", isco: "4132", sector: "Finance & Insurance",
    salaryMin: 150_000, salaryMax: 300_000, demand: "Low", growth: -18, outlook: "Declining",
    skills: [{ name: "Typing", level: 70 }, { name: "Excel", level: 50 }, { name: "Accuracy", level: 75 }],
  },
  {
    id: "agro-processor", title: "Agro-processing Technician", isco: "7514", sector: "Manufacturing",
    salaryMin: 280_000, salaryMax: 620_000, demand: "High", growth: 22, outlook: "Growing",
    skills: [
      { name: "Food safety", level: 80 }, { name: "Machine operation", level: 70 }, { name: "Quality control", level: 75 },
    ],
  },
  {
    id: "logistics", title: "Logistics & Supply Chain Officer", isco: "1324", sector: "Transport & Logistics",
    salaryMin: 500_000, salaryMax: 1_300_000, demand: "High", growth: 19, outlook: "Growing",
    skills: [
      { name: "Inventory management", level: 75 }, { name: "Excel", level: 70 },
      { name: "Negotiation", level: 65 }, { name: "ERP systems", level: 60 },
    ],
  },
];

/* ---------------- Current user (demo) ---------------- */
export const USER = {
  name: "Aline Uwase",
  initials: "AU",
  email: "aline.uwase@example.rw",
  phone: "+250 78X XXX 412",
  district: "Gasabo",
  sector: "Kimironko",
  province: "Kigali City" as Province,
  education: "BSc Applied Statistics, 2025",
  institution: "University (demo)",
  profileCompletion: 82,
  interests: ["Data & analytics", "Public policy", "Agri-tech"],
  skills: [
    { name: "SQL", level: 62 }, { name: "Python", level: 48 }, { name: "Statistics", level: 84 },
    { name: "Data visualisation", level: 55 }, { name: "Excel", level: 78 }, { name: "Communication", level: 72 },
    { name: "JavaScript", level: 20 }, { name: "Databases", level: 50 }, { name: "Git", level: 30 },
    { name: "Problem solving", level: 70 }, { name: "Content writing", level: 60 }, { name: "Analytics", level: 70 },
    { name: "Social media", level: 55 }, { name: "Design basics", level: 35 }, { name: "Data collection", level: 80 },
  ],
  experience: [
    { role: "Field Data Collector (Survey)", org: "Research firm (demo)", period: "Jun 2024 – Dec 2024", place: "Bugesera" },
    { role: "Statistics Intern", org: "District office (demo)", period: "Jan 2025 – Jun 2025", place: "Gasabo" },
  ],
};

export function userLevel(skill: string) {
  return USER.skills.find((s) => s.name === skill)?.level ?? 0;
}

export function careerFit(o: Occupation) {
  const skillFit =
    o.skills.reduce((acc, s) => acc + Math.min(userLevel(s.name) / s.level, 1), 0) / o.skills.length;
  const demandW = { "Very high": 1, High: 0.85, Moderate: 0.65, Low: 0.35 }[o.demand];
  return Math.round((skillFit * 0.7 + demandW * 0.3) * 100);
}

/* ---------------- Jobs ---------------- */
export interface Job {
  id: string;
  title: string;
  company: string;
  district: string;
  sector: Sector;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  mode: "On-site" | "Hybrid" | "Remote";
  salary: string;
  posted: string;
  match: number;
  source: string;
  skills: string[];
  isco: string;
}

export const JOBS: Job[] = [
  { id: "j1", title: "Junior Data Analyst", company: "Inzira Analytics Ltd", district: "Gasabo", sector: "ICT & Digital", type: "Full-time", mode: "Hybrid", salary: "RWF 700k – 1M", posted: "2 days ago", match: 91, source: "Employer post", skills: ["SQL", "Excel", "Statistics", "Power BI"], isco: "2511" },
  { id: "j2", title: "M&E Officer", company: "Ubuzima Bwiza NGO", district: "Huye", sector: "Health", type: "Contract", mode: "On-site", salary: "RWF 800k – 1.1M", posted: "4 days ago", match: 86, source: "Job portal", skills: ["Statistics", "Data collection", "Reporting"], isco: "2422" },
  { id: "j3", title: "Business Intelligence Intern", company: "Kivu Microfinance", district: "Rubavu", sector: "Finance & Insurance", type: "Internship", mode: "On-site", salary: "RWF 250k stipend", posted: "1 day ago", match: 82, source: "Employer post", skills: ["Excel", "SQL", "Communication"], isco: "2511" },
  { id: "j4", title: "Agri-Data Field Supervisor", company: "Imbuto Agri Co-op", district: "Nyagatare", sector: "Agriculture & Agro-processing", type: "Full-time", mode: "On-site", salary: "RWF 450k – 600k", posted: "6 days ago", match: 78, source: "Public source", skills: ["Data collection", "Team leadership", "Kobo Toolbox"], isco: "3142" },
  { id: "j5", title: "Frontend Developer", company: "Akagera Digital", district: "Kicukiro", sector: "ICT & Digital", type: "Full-time", mode: "Remote", salary: "RWF 1.2M – 1.8M", posted: "3 days ago", match: 54, source: "Job portal", skills: ["JavaScript", "React", "Git"], isco: "2512" },
  { id: "j6", title: "Solar Installation Technician", company: "Izuba Power Solutions", district: "Musanze", sector: "Energy", type: "Full-time", mode: "On-site", salary: "RWF 350k – 500k", posted: "Today", match: 41, source: "Employer post", skills: ["Electrical installation", "Safety standards"], isco: "7411" },
  { id: "j7", title: "Digital Marketing Assistant", company: "Nyiramahoro Crafts", district: "Nyarugenge", sector: "Creative Industries", type: "Part-time", mode: "Hybrid", salary: "RWF 300k – 450k", posted: "5 days ago", match: 69, source: "Job portal", skills: ["Social media", "Content writing", "Analytics"], isco: "2431" },
  { id: "j8", title: "Research Assistant – Labour Statistics", company: "Policy Research Institute (demo)", district: "Nyarugenge", sector: "Education", type: "Contract", mode: "Hybrid", salary: "RWF 650k – 900k", posted: "1 week ago", match: 88, source: "Public source", skills: ["Statistics", "Stata", "Report writing"], isco: "2120" },
  { id: "j9", title: "Supply Chain Officer", company: "Hinga Foods Processing", district: "Bugesera", sector: "Manufacturing", type: "Full-time", mode: "On-site", salary: "RWF 600k – 900k", posted: "2 days ago", match: 63, source: "Employer post", skills: ["Inventory management", "Excel", "ERP systems"], isco: "1324" },
];

export const APPLICATIONS = [
  { id: "a1", job: "Junior Data Analyst", company: "Inzira Analytics Ltd", stage: "Interview", date: "18 Dec 2026" },
  { id: "a2", job: "M&E Officer", company: "Ubuzima Bwiza NGO", stage: "Applied", date: "16 Dec 2026" },
  { id: "a3", job: "Research Assistant – Labour Statistics", company: "Policy Research Institute (demo)", stage: "Shortlisted", date: "10 Dec 2026" },
  { id: "a4", job: "BI Intern", company: "Kivu Microfinance", stage: "Saved", date: "20 Dec 2026" },
  { id: "a5", job: "Data Clerk", company: "Retail group (demo)", stage: "Not selected", date: "28 Nov 2026" },
  { id: "a6", job: "Survey Analyst", company: "Market research (demo)", stage: "Offer", date: "02 Dec 2026" },
] as const;

/* ---------------- Training ---------------- */
export const COURSES = [
  { id: "c1", title: "SQL for Data Analysis", provider: "Online partner (demo)", type: "Online", duration: "6 weeks", cost: 0, level: "Intermediate", skill: "SQL", rating: 4.8, language: "English", certified: true },
  { id: "c2", title: "Python Programming Foundations", provider: "TVET Centre – Kicukiro (demo)", type: "TVET", duration: "10 weeks", cost: 85_000, level: "Beginner", skill: "Python", rating: 4.6, language: "English / Kinyarwanda", certified: true },
  { id: "c3", title: "Data Visualisation with Power BI", provider: "University extension (demo)", type: "University", duration: "4 weeks", cost: 120_000, level: "Intermediate", skill: "Data visualisation", rating: 4.7, language: "English", certified: true },
  { id: "c4", title: "Version Control with Git & GitHub", provider: "Coding bootcamp (demo)", type: "Bootcamp", duration: "2 weeks", cost: 0, level: "Beginner", skill: "Git", rating: 4.5, language: "English", certified: false },
  { id: "c5", title: "Solar PV Installation & Maintenance", provider: "IPRC (demo)", type: "TVET", duration: "12 weeks", cost: 150_000, level: "Beginner", skill: "Electrical installation", rating: 4.9, language: "Kinyarwanda", certified: true },
  { id: "c6", title: "Digital Marketing Essentials", provider: "Online partner (demo)", type: "Online", duration: "5 weeks", cost: 30_000, level: "Beginner", skill: "Social media", rating: 4.4, language: "English / Français", certified: true },
  { id: "c7", title: "Modern Web Development (React)", provider: "Coding bootcamp (demo)", type: "Bootcamp", duration: "16 weeks", cost: 250_000, level: "Advanced", skill: "JavaScript", rating: 4.8, language: "English", certified: true },
  { id: "c8", title: "Financial Literacy for Entrepreneurs", provider: "Business centre (demo)", type: "Workshop", duration: "3 days", cost: 0, level: "Beginner", skill: "Financial reporting", rating: 4.3, language: "Kinyarwanda", certified: false },
];

/* ---------------- Labour market time series ---------------- */
export const LABOUR_TREND = [
  { q: "Q1 '24", unemployment: 17.3, youth: 22.6, lfpr: 56.2 },
  { q: "Q2 '24", unemployment: 16.8, youth: 22.0, lfpr: 56.8 },
  { q: "Q3 '24", unemployment: 16.2, youth: 21.4, lfpr: 57.1 },
  { q: "Q4 '24", unemployment: 15.9, youth: 21.1, lfpr: 57.5 },
  { q: "Q1 '25", unemployment: 16.4, youth: 21.7, lfpr: 57.0 },
  { q: "Q2 '25", unemployment: 15.6, youth: 20.8, lfpr: 57.9 },
  { q: "Q3 '25", unemployment: 15.1, youth: 20.2, lfpr: 58.3 },
  { q: "Q4 '25", unemployment: 14.8, youth: 19.9, lfpr: 58.6 },
  { q: "Q1 '26", unemployment: 15.2, youth: 20.4, lfpr: 58.2 },
  { q: "Q2 '26", unemployment: 14.6, youth: 19.6, lfpr: 58.9 },
  { q: "Q3 '26", unemployment: 14.1, youth: 19.0, lfpr: 59.4 },
];

export const DEMAND_BY_SECTOR = [
  { sector: "ICT & Digital", vacancies: 8420, growth: 24 },
  { sector: "Construction", vacancies: 7150, growth: 11 },
  { sector: "Agriculture", vacancies: 6380, growth: 9 },
  { sector: "Health", vacancies: 5210, growth: 13 },
  { sector: "Tourism", vacancies: 4690, growth: 17 },
  { sector: "Manufacturing", vacancies: 4120, growth: 15 },
  { sector: "Finance", vacancies: 3340, growth: 6 },
  { sector: "Energy", vacancies: 2870, growth: 31 },
];

export const SKILLS_BALANCE = [
  { skill: "Software development", demand: 92, supply: 41 },
  { skill: "Data analysis", demand: 88, supply: 46 },
  { skill: "Electrical / solar", demand: 81, supply: 38 },
  { skill: "Nursing & midwifery", demand: 76, supply: 58 },
  { skill: "Hospitality service", demand: 64, supply: 71 },
  { skill: "General accounting", demand: 52, supply: 83 },
  { skill: "Business administration", demand: 47, supply: 90 },
  { skill: "Secretarial / clerical", demand: 28, supply: 77 },
];

export const SUPPLY_BY_PROVINCE = [
  { province: "Kigali City", graduates: 18400, jobseekers: 61200 },
  { province: "Southern", graduates: 9600, jobseekers: 74300 },
  { province: "Eastern", graduates: 7100, jobseekers: 79800 },
  { province: "Northern", graduates: 5300, jobseekers: 51900 },
  { province: "Western", graduates: 6200, jobseekers: 70100 },
];

/* ---------------- Economy ---------------- */
export const GDP_GROWTH = [
  { year: "2019", gdp: 9.5, inflation: 2.4 },
  { year: "2020", gdp: -3.4, inflation: 7.7 },
  { year: "2021", gdp: 10.9, inflation: 0.8 },
  { year: "2022", gdp: 8.2, inflation: 13.9 },
  { year: "2023", gdp: 8.2, inflation: 14.0 },
  { year: "2024", gdp: 8.9, inflation: 4.8 },
  { year: "2025", gdp: 7.8, inflation: 5.6 },
  { year: "2026", gdp: 7.4, inflation: 5.1 },
];

export const GDP_SHARE = [
  { name: "Services", value: 48 },
  { name: "Agriculture", value: 25 },
  { name: "Industry", value: 21 },
  { name: "Taxes on products", value: 6 },
];

export const SECTOR_GROWTH = [
  { sector: "ICT", y2024: 18.2, y2025: 16.5, y2026: 15.1 },
  { sector: "Construction", y2024: 9.6, y2025: 11.3, y2026: 10.2 },
  { sector: "Manufacturing", y2024: 10.1, y2025: 9.4, y2026: 9.8 },
  { sector: "Tourism", y2024: 13.8, y2025: 12.0, y2026: 11.5 },
  { sector: "Agriculture", y2024: 5.2, y2025: 4.8, y2026: 5.6 },
  { sector: "Finance", y2024: 8.7, y2025: 7.9, y2026: 7.3 },
];

export const TRADE = [
  { year: "2021", exports: 1.5, imports: 3.4 },
  { year: "2022", exports: 2.0, imports: 4.1 },
  { year: "2023", exports: 2.3, imports: 4.6 },
  { year: "2024", exports: 2.6, imports: 4.9 },
  { year: "2025", exports: 2.9, imports: 5.1 },
  { year: "2026", exports: 3.2, imports: 5.4 },
];

export const URBANISATION = [
  { year: "2012", urban: 16.5 }, { year: "2015", urban: 17.6 }, { year: "2018", urban: 18.4 },
  { year: "2021", urban: 19.9 }, { year: "2022", urban: 27.9 }, { year: "2024", urban: 29.1 }, { year: "2026", urban: 30.8 },
];

export const DEMOGRAPHIC_EMPLOYMENT = [
  { group: "16–24", male: 41.2, female: 34.8 },
  { group: "25–34", male: 63.5, female: 51.9 },
  { group: "35–44", male: 71.8, female: 58.4 },
  { group: "45–54", male: 69.4, female: 55.1 },
  { group: "55–64", male: 57.3, female: 42.6 },
];

/* ---------------- Forecasts ---------------- */
export const FORECAST_SERIES = [
  { year: "2022", actual: 4.1 }, { year: "2023", actual: 4.9 }, { year: "2024", actual: 5.8 },
  { year: "2025", actual: 6.6 }, { year: "2026", actual: 7.4, forecast: 7.4, lo: 7.4, hi: 7.4 },
  { year: "2027", forecast: 8.5, lo: 8.0, hi: 9.0 },
  { year: "2028", forecast: 9.6, lo: 8.7, hi: 10.5 },
  { year: "2029", forecast: 10.9, lo: 9.5, hi: 12.2 },
  { year: "2030", forecast: 12.1, lo: 10.2, hi: 14.0 },
  { year: "2031", forecast: 13.4, lo: 10.9, hi: 15.9 },
];

export const EMERGING = [
  { title: "Solar PV Technician", change: 41, confidence: 0.82 },
  { title: "Data Analyst", change: 34, confidence: 0.86 },
  { title: "Cybersecurity Specialist", change: 31, confidence: 0.74 },
  { title: "Software Developer", change: 29, confidence: 0.88 },
  { title: "E-commerce Logistics Coordinator", change: 26, confidence: 0.71 },
  { title: "Agro-processing Technician", change: 22, confidence: 0.79 },
];

export const DECLINING = [
  { title: "Data Entry Clerk", change: -18, confidence: 0.77 },
  { title: "Manual Bank Teller", change: -15, confidence: 0.81 },
  { title: "Film / Photo Lab Worker", change: -12, confidence: 0.69 },
  { title: "Switchboard Operator", change: -11, confidence: 0.84 },
];

export const MODEL_VERSIONS = [
  { name: "Occupation demand forecaster", version: "v3.2.0", algo: "Gradient-boosted trees + ARIMA residuals", trained: "15 Dec 2026", mape: "8.4%", status: "Production" },
  { name: "Career recommender", version: "v2.7.1", algo: "Hybrid content + collaborative filtering", trained: "12 Dec 2026", mape: "nDCG 0.81", status: "Production" },
  { name: "Job–candidate matcher", version: "v4.0.0", algo: "Sentence embeddings + ranking model", trained: "20 Dec 2026", mape: "MRR 0.77", status: "Staging" },
  { name: "Opportunity detector", version: "v1.4.3", algo: "Signal fusion + anomaly detection", trained: "09 Dec 2026", mape: "Precision 0.72", status: "Production" },
];

/* ---------------- Opportunities ---------------- */
export interface Opportunity {
  id: string;
  title: string;
  sector: Sector;
  district: string;
  capital: number; // RWF
  demand: number;
  competition: number; // lower is better
  entryCost: number; // lower is better
  growth: number;
  signal: string;
  signalType: "Environmental change" | "Emerging need" | "Market gap" | "Future trend";
  skills: string[];
  isNew?: boolean;
}

export const OPPORTUNITIES: Opportunity[] = [
  { id: "o1", title: "Solar-powered cold storage for horticulture", sector: "Energy", district: "Nyagatare", capital: 8_500_000, demand: 88, competition: 22, entryCost: 64, growth: 91, signal: "Post-harvest losses of fresh produce remain high; grid extension still limited in some sectors.", signalType: "Market gap", skills: ["Electrical installation", "Business planning"], isNew: true },
  { id: "o2", title: "Data services for cooperatives & SACCOs", sector: "ICT & Digital", district: "Huye", capital: 1_200_000, demand: 79, competition: 31, entryCost: 18, growth: 84, signal: "Cooperatives digitising records and needing simple dashboards and reporting.", signalType: "Emerging need", skills: ["Statistics", "Excel", "Data visualisation"], isNew: true },
  { id: "o3", title: "Climate-smart irrigation installation", sector: "Agriculture & Agro-processing", district: "Bugesera", capital: 4_000_000, demand: 83, competition: 35, entryCost: 48, growth: 86, signal: "Recurring dry spells in the East are shifting demand toward drip and solar irrigation.", signalType: "Environmental change", skills: ["Agronomy", "Plumbing"] },
  { id: "o4", title: "E-waste collection & refurbishing", sector: "Manufacturing", district: "Gasabo", capital: 3_000_000, demand: 71, competition: 18, entryCost: 40, growth: 79, signal: "Rising device ownership and e-waste regulation create a collection gap.", signalType: "Future trend", skills: ["Electronics repair", "Logistics"] },
  { id: "o5", title: "Eco-lodge & community tourism experiences", sector: "Tourism & Hospitality", district: "Musanze", capital: 15_000_000, demand: 76, competition: 52, entryCost: 82, growth: 74, signal: "Visitor arrivals rising, with demand for mid-range nature-based stays.", signalType: "Future trend", skills: ["Customer service", "Languages"] },
  { id: "o6", title: "Last-mile delivery for e-commerce", sector: "Transport & Logistics", district: "Kicukiro", capital: 2_500_000, demand: 81, competition: 58, entryCost: 34, growth: 77, signal: "Online orders growing quickly in Kigali; reliable delivery remains a bottleneck.", signalType: "Emerging need", skills: ["Logistics", "Customer service"] },
  { id: "o7", title: "Animal feed from agro-processing by-products", sector: "Agriculture & Agro-processing", district: "Rwamagana", capital: 5_500_000, demand: 74, competition: 27, entryCost: 55, growth: 72, signal: "Feed costs are a top constraint for poultry and dairy farmers.", signalType: "Market gap", skills: ["Food safety", "Machine operation"] },
  { id: "o8", title: "Digital skills training hub (rural)", sector: "Education", district: "Rusizi", capital: 1_800_000, demand: 69, competition: 20, entryCost: 26, growth: 81, signal: "Youth demand for digital literacy outside Kigali exceeds current training places.", signalType: "Emerging need", skills: ["Communication", "Excel", "Teaching"] },
];

export function opportunityScore(o: Opportunity) {
  return Math.round(o.demand * 0.35 + (100 - o.competition) * 0.2 + (100 - o.entryCost) * 0.15 + o.growth * 0.3);
}

/* ---------------- Funding ---------------- */
export const FUNDING = [
  { id: "f1", name: "Youth Enterprise Guarantee Scheme", kind: "Loan guarantee", provider: "Public guarantee fund (demo)", amount: "Up to 75% loan cover", deadline: "Rolling", eligibility: "Ages 18–35, registered business", match: 92 },
  { id: "f2", name: "Green Agri-Innovation Grant", kind: "Grant", provider: "Development partner (demo)", amount: "RWF 5M – 20M", deadline: "31 Jan 2027", eligibility: "Climate-smart agri ventures", match: 84 },
  { id: "f3", name: "Digital Talent Incubation Programme", kind: "Incubation", provider: "Innovation hub (demo)", amount: "6 months + seed RWF 3M", deadline: "15 Feb 2027", eligibility: "Tech start-ups, < 2 yrs old", match: 88 },
  { id: "f4", name: "Women in Business Seed Loan", kind: "Loan", provider: "SACCO network (demo)", amount: "RWF 500k – 5M at 11%", deadline: "Rolling", eligibility: "Women-led MSMEs & cooperatives", match: 79 },
  { id: "f5", name: "TVET Graduate Start-up Toolkit", kind: "In-kind", provider: "TVET programme (demo)", amount: "Equipment kit + mentoring", deadline: "28 Feb 2027", eligibility: "TVET graduates within 2 yrs", match: 61 },
  { id: "f6", name: "Export Readiness Challenge Fund", kind: "Matching grant", provider: "Trade programme (demo)", amount: "50% match up to RWF 30M", deadline: "10 Mar 2027", eligibility: "SMEs with export plans", match: 55 },
];

/* ---------------- Notifications ---------------- */
export const NOTIFICATIONS = [
  { id: "n1", type: "opportunity", title: "New opportunity matches your skills", body: "Data services for cooperatives & SACCOs in Huye — score 82.", time: "12 min ago", channel: "In-app", unread: true },
  { id: "n2", type: "job", title: "Interview scheduled", body: "Inzira Analytics Ltd invited you for an interview on 24 Dec, 10:00.", time: "1 h ago", channel: "SMS", unread: true },
  { id: "n3", type: "training", title: "Course starting soon", body: "SQL for Data Analysis begins on 5 Jan 2027. Seats are limited.", time: "Yesterday", channel: "Email", unread: true },
  { id: "n4", type: "market", title: "Labour market update", body: "Q3 2026 labour indicators are now available for all districts.", time: "2 days ago", channel: "In-app", unread: false },
  { id: "n5", type: "funding", title: "Funding deadline approaching", body: "Green Agri-Innovation Grant closes on 31 Jan 2027.", time: "3 days ago", channel: "Email", unread: false },
  { id: "n6", type: "security", title: "New sign-in detected", body: "Signed in from Chrome on Android in Kigali.", time: "5 days ago", channel: "SMS", unread: false },
];

/* ---------------- Admin ---------------- */
export const DATA_SOURCES = [
  { name: "NISR Labour Force Survey", method: "API", freq: "Quarterly", last: "15 Dec 2026", records: 182_400, status: "Healthy" },
  { name: "Population & Housing Census", method: "File upload", freq: "Static", last: "02 Oct 2026", records: 1_240_000, status: "Healthy" },
  { name: "MIFOTRA labour data", method: "API", freq: "Monthly", last: "20 Dec 2026", records: 48_200, status: "Healthy" },
  { name: "RDB business registry", method: "API", freq: "Weekly", last: "19 Dec 2026", records: 96_700, status: "Delayed" },
  { name: "NIDA ID verification", method: "API", freq: "Real-time", last: "Live", records: 0, status: "Healthy" },
  { name: "National job portals", method: "Scheduled scraping", freq: "Daily", last: "22 Dec 2026", records: 12_840, status: "Healthy" },
  { name: "Employer CSV uploads", method: "File upload", freq: "Ad hoc", last: "21 Dec 2026", records: 3_120, status: "Warning" },
];

export const AUDIT_LOG = [
  { who: "admin.mugisha", action: "Updated role permissions", target: "Training Institution", time: "22 Dec 2026 14:02", ip: "10.0.4.21" },
  { who: "system", action: "Retrained model", target: "Occupation demand forecaster v3.2.0", time: "22 Dec 2026 03:00", ip: "—" },
  { who: "admin.ingabire", action: "Exported report (PDF)", target: "Youth unemployment by district", time: "21 Dec 2026 16:44", ip: "10.0.7.12" },
  { who: "admin.mugisha", action: "Added data source", target: "Employer CSV uploads", time: "21 Dec 2026 11:18", ip: "10.0.4.21" },
  { who: "partner.api", action: "API access – labour demand", target: "/v1/labour/demand", time: "21 Dec 2026 09:30", ip: "41.186.x.x" },
  { who: "admin.ingabire", action: "Suspended user", target: "user #48211 (spam)", time: "20 Dec 2026 17:05", ip: "10.0.4.33" },
];
