import { Tool, Testimonial, FAQ, Stat, Milestone } from "@/types";

export const tools: Tool[] = [
  {
    id: "1",
    name: "Exchange Rate",
    description: "Real-time parallel and CBN rates for USD, GBP, and EUR.",
    category: "Finance",
    icon: "TrendingUp",
    color: "bg-primary/10 text-primary",
    isPopular: true,
  },
  {
    id: "2",
    name: "Fuel Price Tracker",
    description: "Live pump price tracker across major filling stations in Lagos and Abuja.",
    category: "Utility",
    icon: "Fuel",
    color: "bg-tertiary/10 text-tertiary",
    isPopular: true,
  },
  {
    id: "3",
    name: "Electricity Calculator",
    description: "Calculate your estimated bill based on appliance usage and current tariffs.",
    category: "Utility",
    icon: "Zap",
    color: "bg-secondary/10 text-secondary",
    isPopular: true,
  },
  {
    id: "4",
    name: "Prayer Times",
    description: "Accurate local prayer schedules for all major cities in Nigeria.",
    category: "Religion",
    icon: "Clock",
    color: "bg-tertiary/10 text-tertiary",
  },
  {
    id: "5",
    name: "JAMB Resources",
    description: "Syllabus, past questions, and center tracker for JAMB candidates.",
    category: "Education",
    icon: "BookOpen",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "6",
    name: "WAEC Resources",
    description: "Exam timetables and result checking portal for WAEC.",
    category: "Education",
    icon: "GraduationCap",
    color: "bg-secondary/10 text-secondary",
  },
  {
    id: "7",
    name: "Business Name Checker",
    description: "Search availability on CAC database instantly.",
    category: "Business",
    icon: "Building2",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "8",
    name: "Job Opportunities",
    description: "Curated daily listings from top Nigerian companies and startups.",
    category: "Career",
    icon: "Briefcase",
    color: "bg-tertiary/10 text-tertiary",
  },
  {
    id: "9",
    name: "Naija AI Assistant",
    description: "A smart local assistant to help with daily tasks and local inquiries.",
    category: "AI",
    icon: "Bot",
    color: "bg-primary/10 text-primary",
    isNew: true,
  },
  {
    id: "10",
    name: "Tax Calculator",
    description: "Estimate your PAYE and corporate tax obligations based on the latest Finance Act.",
    category: "Finance",
    icon: "Receipt",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "11",
    name: "GPA Calculator",
    description: "Standard Nigerian university 5.0 scale GPA and CGPA calculator.",
    category: "Education",
    icon: "Calculator",
    color: "bg-secondary/10 text-secondary",
  },
  {
    id: "12",
    name: "Pidgin Translator",
    description: "AI powered translation between formal English and Nigerian Pidgin English.",
    category: "AI",
    icon: "Languages",
    color: "bg-tertiary/10 text-tertiary",
    isNew: true,
  },
];

export const categories = [
  { id: "all", name: "All Tools", icon: "Grid3X3" },
  { id: "finance", name: "Finance", icon: "TrendingUp" },
  { id: "education", name: "Education", icon: "BookOpen" },
  { id: "utility", name: "Utility", icon: "Zap" },
  { id: "business", name: "Business", icon: "Building2" },
  { id: "career", name: "Career", icon: "Briefcase" },
  { id: "ai", name: "AI Tools", icon: "Bot" },
  { id: "religion", name: "Religion", icon: "Clock" },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Oluwaseun Adewale",
    role: "Tech Entrepreneur",
    location: "Lagos, Nigeria",
    content: "The Fuel Price Tracker saved me a lot of time today. Knowing which stations have fuel before leaving the house is a game changer in Lagos.",
    rating: 5,
  },
  {
    id: 2,
    name: "Chioma Okoro",
    role: "Wholesale Distributor",
    location: "Abuja, Nigeria",
    content: "As a business owner dealing with imports, the currency converter with parallel market rates is my most-used tool. Highly accurate.",
    rating: 5,
  },
  {
    id: 3,
    name: "Abubakar Musa",
    role: "Student",
    location: "Kano, Nigeria",
    content: "The JAMB past questions helped me prepare for my exams while commuting. It's so convenient having everything on my phone.",
    rating: 5,
  },
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "Is Naija Daily Helper free to use?",
    answer: "Yes, our core tools like the exchange rate tracker, fuel price tracker, and exam resources are completely free for all users. Some premium AI features may require a small fee in the future.",
  },
  {
    id: 2,
    question: "How often are the exchange rates updated?",
    answer: "Our exchange rates are updated every 30 minutes for parallel market rates and daily for official CBN rates to ensure you have the most accurate information.",
  },
  {
    id: 3,
    question: "Can I use the tools offline?",
    answer: "Most tools require an active internet connection to provide real-time data. However, once you view JAMB/WAEC resources, they are cached locally for offline reading.",
  },
  {
    id: 4,
    question: "Is my data safe when using the AI Assistant?",
    answer: "We prioritize your privacy. All interactions with the AI are encrypted, and we do not sell your personal information to third parties.",
  },
];

export const stats: Stat[] = [
  { value: "50k+", label: "Active Users", description: "Trust our platform daily" },
  { value: "20+", label: "Digital Tools", description: "For every Nigerian need" },
  { value: "100k+", label: "Daily Searches", description: "Across all utilities" },
  { value: "99.9%", label: "Uptime", description: "Reliable service always" },
];

export const milestones: Milestone[] = [
  { year: "2022", title: "Founding & Core Research", description: "Naija Daily Helper was born out of a necessity for localized, high-performance digital utilities for the Nigerian market." },
  { year: "2023", title: "Utility Ecosystem Launch", description: "Released our first suite of daily helper tools, reaching over 100,000 active monthly users." },
  { year: "2024", title: "Scaling the Vision", description: "Integration of advanced financial tools and expansion into real-time market data analytics for Nigerian SMEs." },
  { year: "2025", title: "AI-Powered Expansion", description: "Launched Naija AI Assistant and expanded to 12+ specialized tools serving 500K+ monthly users." },
];

export const values = [
  {
    icon: "Shield",
    title: "Absolute Trust",
    description: "Security is not a feature; it's our foundation. We protect your data with institutional-grade protocols.",
  },
  {
    icon: "Clock",
    title: "Speed of Life",
    description: "In a fast-moving economy, latency is a cost. Our tools are optimized for instantaneous response.",
  },
  {
    icon: "MapPin",
    title: "Deep Local Context",
    description: "We don't just localize; we build for Nigeria first. Our tools understand local regulations and behavior.",
  },
];
