export interface CategoryWeights {
  trading: number;
  content: number;
  fitness: number;
  learning: number; // Morning Routine + Reading + Meditation + Journal
  discipline: number; // Wake/Sleep times + Water + Screentime + Rules
}

export interface RulePenalty {
  id: string;
  name: string;
  description: string;
  pointsDeducted: number;
}

export interface RuleViolation {
  ruleId: string;
  count: number;
}

export interface DailyLog {
  dayNumber: number; // 86 to 0
  date: string;
  wakeUpTime: string; // e.g. "05:30"
  sleepTime: string; // e.g. "22:00"
  hoursSlept: number;
  
  // Morning Routine checklist
  morningRoutineCompleted: boolean;
  
  // Trading Pillar
  tradingCompleted: boolean;
  tradingJournalDone: boolean;
  ruleFollowed: boolean;
  numberOfTrades: number;
  revengeTrade: "Yes" | "No";
  tradingScoreOverride?: number; // Calculated or manual
  
  // Content Pillar
  contentCreated: boolean;
  contentPublished: boolean;
  editingTimeMinutes: number;
  
  // Fitness Pillar
  workoutCompleted: boolean;
  stepsCount: number;
  waterIntakeMl: number;
  caloriesKcal: number;
  proteinGrams: number;
  
  // Personal Development / Learning
  readingMinutes: number;
  communicationMinutes: number;
  meditationMinutes: number;
  journalCompleted: boolean;
  
  // Discipline / Digital Hygiene
  screenTimeHours: number;
  socialMediaMinutes: number;
  deepWorkHours: number;
  
  // Rule violations
  ruleViolations: RuleViolation[]; // Links to RulePenalty IDs
  
  // Subjective
  mood: "Excellent" | "Good" | "Neutral" | "Poor" | "Terrible";
  energyLevel: "High" | "Medium" | "Low";
  
  // Reflection
  reflection: string;
  biggestWin: string;
  biggestMistake: string;
  tomorrowFocus: string;
}

export interface TradingLog {
  id: string;
  date: string;
  dayNumber: number;
  instrument: string; // e.g. "NQ", "ES", "BTC", "EURUSD"
  session: "London" | "New York" | "Asia";
  setupType: string; // e.g. "FVG Entry", "Order Block", "Break of Structure"
  isWin: boolean;
  riskToReward: number; // e.g. 2.5
  pnl: number; // Financial PnL
  executionScore: number; // 1-10
  emotionalState: "Calm" | "Anxious" | "Greedy" | "FOMO" | "Frustrated";
  screenshotLink: string;
  journalNotes: string;
  violatedRules: string[]; // Rule IDs
}

export interface ContentLog {
  id: string;
  date: string;
  dayNumber: number;
  idea: string;
  platform: "YouTube" | "TikTok" | "Instagram" | "Twitter/X" | "LinkedIn";
  status: "Idea" | "Recorded" | "Edited" | "Published";
  views: number;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  followersGained: number;
  watchTimeHours: number;
}

export interface FitnessLog {
  id: string;
  date: string;
  dayNumber: number;
  weightKg: number;
  bodyFatPercent: number;
  chestCm: number;
  waistCm: number;
  armsCm: number;
  legsCm: number;
  shouldersCm: number;
  workoutName: string;
  setsReps: string; // e.g., "Bench 4x12, Squats 5x5"
  cardioMinutes: number;
  steps: number;
}

export interface FinanceLog {
  id: string;
  date: string;
  month: string; // e.g., "July 2026"
  income: number;
  tradingProfit: number;
  expenses: number;
  savings: number;
  investment: number;
  netWorth: number;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: "Trading" | "Content" | "Fitness" | "Discipline" | "Financial" | "Personal";
  targetValue: string;
  currentValue: string;
  progressPercent: number;
  deadline: string;
  priority: "High" | "Medium" | "Low";
  status: "Not Started" | "In Progress" | "Completed" | "At Risk";
  milestones: string[];
}

export interface WeeklyReview {
  weekNumber: number; // 1 to 12 (approx. 12 weeks for 86 days)
  startDate: string;
  endDate: string;
  bestHabit: string;
  worstHabit: string;
  biggestWin: string;
  biggestLesson: string;
  notes: string;
  actionPlan: string;
}

export interface MonthlyReview {
  monthName: string; // e.g., "July", "August"
  growthComparison: string;
  trendAnalysis: string;
  weakestCategory: string;
  strongestCategory: string;
}
