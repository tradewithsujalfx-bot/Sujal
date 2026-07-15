import { CategoryWeights, RulePenalty, DailyLog, TradingLog, ContentLog, FitnessLog, FinanceLog, Goal, WeeklyReview, MonthlyReview } from "./types";

export const DEFAULT_WEIGHTS: CategoryWeights = {
  trading: 35,
  content: 25,
  fitness: 20,
  learning: 10,
  discipline: 10
};

export const DEFAULT_RULES: RulePenalty[] = [
  { id: "rule-1", name: "No Strategy Hopping", description: "Taking trades outside of verified setup playbook.", pointsDeducted: 10 },
  { id: "rule-2", name: "No Revenge Trading", description: "Trading after taking max daily loss or emotional distress.", pointsDeducted: 15 },
  { id: "rule-3", name: "No Random Scrolling", description: "Scrolling social media on phone during work/study sessions.", pointsDeducted: 5 },
  { id: "rule-4", name: "No Skipping Gym", description: "Missing a scheduled training session without genuine physical injury.", pointsDeducted: 10 },
  { id: "rule-5", name: "No Missing Journal", description: "Failing to document trading and personal metrics at the end of the day.", pointsDeducted: 5 },
  { id: "rule-6", name: "No Unnecessary Spending", description: "Impulse shopping or purchasing non-budgeted personal items.", pointsDeducted: 5 }
];

export const DEFAULT_GOALS: Goal[] = [
  {
    id: "goal-1",
    title: "Pass Funded Account",
    description: "Successfully complete the 100k Apex/MyForexFunds evaluation phase.",
    category: "Trading",
    targetValue: "$100,000 Live Account",
    currentValue: "Passed Phase 1, on Phase 2",
    progressPercent: 75,
    deadline: "Day 30",
    priority: "High",
    status: "In Progress",
    milestones: ["Keep daily drawdowns < 3%", "Secure 1:2 R:R average", "Pass Stage 2 in NY session"]
  },
  {
    id: "goal-2",
    title: "Become Physically Fit",
    description: "Reach 12% body fat, 85kg solid muscle mass, and complete a half-marathon.",
    category: "Fitness",
    targetValue: "12% Body Fat, 85kg Weight",
    currentValue: "16.5% Body Fat, 88.5kg Weight",
    progressPercent: 60,
    deadline: "Day 0",
    priority: "High",
    status: "In Progress",
    milestones: ["Hit 10k steps daily", "6 days clean training per week", "Maintain 180g protein intake"]
  },
  {
    id: "goal-3",
    title: "Post Consistently",
    description: "Create a reliable multi-channel content engine on YouTube, TikTok, and X.",
    category: "Content",
    targetValue: "1 Video Daily, 3 Long-form Weekly",
    currentValue: "Daily TikTok + 1 Weekly YouTube",
    progressPercent: 50,
    deadline: "Day 15",
    priority: "High",
    status: "In Progress",
    milestones: ["Batch record Sundays", "Delegate basic short editing", "Build Notion content calendar"]
  },
  {
    id: "goal-4",
    title: "Build Personal Brand",
    description: "Reach 10,000 highly engaged followers in trading & personal improvement niche.",
    category: "Content",
    targetValue: "10,000 Followers",
    currentValue: "3,150 Followers",
    progressPercent: 31,
    deadline: "Day 0",
    priority: "Medium",
    status: "In Progress",
    milestones: ["Provide high-value free trading guides", "Host 2 live streams monthly", "Engage 30 mins daily with peers"]
  },
  {
    id: "goal-5",
    title: "Master Sleep and Wake Up",
    description: "Maintain a flawless sleep hygiene of 10:00 PM to 5:30 AM without snooze.",
    category: "Discipline",
    targetValue: "05:30 AM Wake Up (100%)",
    currentValue: "Avg 05:45 AM Wake Up",
    progressPercent: 80,
    deadline: "Day 10",
    priority: "High",
    status: "In Progress",
    milestones: ["No screens after 09:15 PM", "Blue-light blockers in evening", "Magnesium supplement before bed"]
  },
  {
    id: "goal-6",
    title: "Support Family Financially",
    description: "Build an independent, recurring revenue stream of $5k/mo to send home.",
    category: "Financial",
    targetValue: "$5,000 / month",
    currentValue: "$1,800 / month",
    progressPercent: 36,
    deadline: "Day 0",
    priority: "Medium",
    status: "In Progress",
    milestones: ["Trading withdrawals automated", "2 client sponsorships on newsletter", "Establish LLC for tax shelter"]
  }
];

export function calculateDailyScoreBreakdown(log: DailyLog, weights: CategoryWeights = DEFAULT_WEIGHTS, rules: RulePenalty[] = DEFAULT_RULES) {
  // 1. Trading Score (out of 100 before weight)
  let rawTrading = 100;
  if (log.tradingCompleted) {
    const journalPoints = log.tradingJournalDone ? 30 : 0;
    const ruleFollowPoints = log.ruleFollowed ? 50 : 0;
    const revengeTradePoints = log.revengeTrade === "No" ? 20 : 0;
    rawTrading = journalPoints + ruleFollowPoints + revengeTradePoints;
  }
  const weightedTrading = (rawTrading * weights.trading) / 100;

  // 2. Content Score (out of 100 before weight)
  const rawContent = 
    (log.contentCreated ? 40 : 0) + 
    (log.contentPublished ? 40 : 0) + 
    (log.editingTimeMinutes > 0 ? 20 : 0);
  const weightedContent = (rawContent * weights.content) / 100;

  // 3. Fitness Score (out of 100 before weight)
  const workoutPoints = log.workoutCompleted ? 40 : 0;
  const stepsPoints = log.stepsCount >= 10000 ? 20 : (log.stepsCount >= 7000 ? 10 : 0);
  const waterPoints = log.waterIntakeMl >= 3000 ? 20 : (log.waterIntakeMl >= 2000 ? 10 : 0);
  
  // Nutrition: Calorie goal (under or equal to 2700 kcal, not starved) & Protein (>=140g)
  const nutritionPoints = (log.caloriesKcal <= 2700 && log.caloriesKcal > 1500 && log.proteinGrams >= 140) ? 20 : 
                          (log.proteinGrams >= 100 ? 10 : 0);
  
  const rawFitness = workoutPoints + stepsPoints + waterPoints + nutritionPoints;
  const weightedFitness = (rawFitness * weights.fitness) / 100;

  // 4. Learning Score (out of 100 before weight)
  const routinePoints = log.morningRoutineCompleted ? 25 : 0;
  const readingPoints = log.readingMinutes >= 15 ? 25 : 0;
  const meditationPoints = log.meditationMinutes >= 10 ? 25 : 0;
  const journalPoints = log.journalCompleted ? 25 : 0;
  
  const rawLearning = routinePoints + readingPoints + meditationPoints + journalPoints;
  const weightedLearning = (rawLearning * weights.learning) / 100;

  // 5. Discipline Score (out of 100 before weight)
  // Sleep target (7h to 9h)
  const sleepPoints = (log.hoursSlept >= 7 && log.hoursSlept <= 9) ? 25 : 10;
  // Screentime target (<=4h)
  const screenPoints = log.screenTimeHours <= 4 ? 25 : (log.screenTimeHours <= 6 ? 10 : 0);
  // Social media target (<=60 mins)
  const socialPoints = log.socialMediaMinutes <= 60 ? 25 : (log.socialMediaMinutes <= 120 ? 10 : 0);
  // Deep Work (>=3h)
  const deepWorkPoints = log.deepWorkHours >= 3 ? 25 : (log.deepWorkHours >= 1.5 ? 10 : 0);

  const rawDiscipline = sleepPoints + screenPoints + socialPoints + deepWorkPoints;
  const weightedDiscipline = (rawDiscipline * weights.discipline) / 100;

  // Calculate Base Score (Sum of Weighted Pillar Scores)
  const baseScore = weightedTrading + weightedContent + weightedFitness + weightedLearning + weightedDiscipline;

  // Deduct Penalties
  let totalPenaltyDeduction = 0;
  const activePenaltiesList: { name: string; deduction: number }[] = [];

  log.ruleViolations.forEach(violation => {
    const rule = rules.find(r => r.id === violation.ruleId);
    if (rule && violation.count > 0) {
      const deduction = rule.pointsDeducted * violation.count;
      totalPenaltyDeduction += deduction;
      activePenaltiesList.push({ name: rule.name, deduction });
    }
  });

  // Final score cannot fall below 0
  const finalScore = Math.max(0, Math.round((baseScore - totalPenaltyDeduction) * 10) / 10);

  return {
    rawTrading,
    weightedTrading,
    rawContent,
    weightedContent,
    rawFitness,
    weightedFitness,
    rawLearning,
    weightedLearning,
    rawDiscipline,
    weightedDiscipline,
    baseScore: Math.round(baseScore * 10) / 10,
    totalPenaltyDeduction,
    activePenaltiesList,
    finalScore
  };
}

// Generate realistic seed logs for Days 86 to 75 (12 days)
// Day 86 is the start of the 86-day challenge.
// Day 86 Date: 2026-07-04 (approx) to 2026-07-15 (Current Date)
export const SEED_DAILY_LOGS: DailyLog[] = [
  {
    dayNumber: 86,
    date: "2026-07-04",
    wakeUpTime: "05:30",
    sleepTime: "22:00",
    hoursSlept: 7.5,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 2,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 45,
    workoutCompleted: true,
    stepsCount: 11200,
    waterIntakeMl: 3200,
    caloriesKcal: 2350,
    proteinGrams: 165,
    readingMinutes: 20,
    communicationMinutes: 15,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 3.2,
    socialMediaMinutes: 40,
    deepWorkHours: 4.5,
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "High",
    reflection: "Incredible start to the 86-day grind. Focus was laser sharp today.",
    biggestWin: "Nailed the NY Open NQ trade perfectly. Clean 1:3 R:R.",
    biggestMistake: "Felt slightly anxious on the content recording, but pushed through.",
    tomorrowFocus: "Maintain wake-up discipline and perfect setup execution."
  },
  {
    dayNumber: 85,
    date: "2026-07-05",
    wakeUpTime: "05:30",
    sleepTime: "21:45",
    hoursSlept: 7.75,
    morningRoutineCompleted: true,
    tradingCompleted: false, // Sunday - No trading
    tradingJournalDone: false,
    ruleFollowed: true,
    numberOfTrades: 0,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: false,
    editingTimeMinutes: 90,
    workoutCompleted: true,
    stepsCount: 12100,
    waterIntakeMl: 3500,
    caloriesKcal: 2500,
    proteinGrams: 170,
    readingMinutes: 30,
    communicationMinutes: 30,
    meditationMinutes: 15,
    journalCompleted: true,
    screenTimeHours: 2.5,
    socialMediaMinutes: 25,
    deepWorkHours: 5.0,
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "High",
    reflection: "Great prep Sunday. Batch recorded 3 TikTok videos and edited 1 long form.",
    biggestWin: "Completed double cardio and meal prepped for the full week.",
    biggestMistake: "No major mistakes. Felt solid.",
    tomorrowFocus: "Be extremely patient on Monday morning NY Open."
  },
  {
    dayNumber: 84,
    date: "2026-07-06",
    wakeUpTime: "05:35",
    sleepTime: "22:15",
    hoursSlept: 7.25,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 1,
    revengeTrade: "No",
    contentCreated: false,
    contentPublished: true,
    editingTimeMinutes: 15,
    workoutCompleted: true,
    stepsCount: 10500,
    waterIntakeMl: 3000,
    caloriesKcal: 2420,
    proteinGrams: 155,
    readingMinutes: 15,
    communicationMinutes: 10,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 4.1, // slightly over 4h, but ok
    socialMediaMinutes: 50,
    deepWorkHours: 4.0,
    ruleViolations: [],
    mood: "Good",
    energyLevel: "Medium",
    reflection: "Monday NY session gave a quick win and then I walked away. Discipline was tested.",
    biggestWin: "Only took 1 pre-planned setup. Resisted the urge to overtrade.",
    biggestMistake: "Allowed screen time to creep up slightly watching charts after session.",
    tomorrowFocus: "Close terminal completely at 11:30 AM."
  },
  {
    dayNumber: 83,
    date: "2026-07-07",
    wakeUpTime: "05:40",
    sleepTime: "23:00",
    hoursSlept: 6.6, // sleep penalty
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: false, // Broke rule-1 (Strategy Hopping)
    numberOfTrades: 4,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 30,
    workoutCompleted: true,
    stepsCount: 10100,
    waterIntakeMl: 2800, // water penalty
    caloriesKcal: 2280,
    proteinGrams: 145,
    readingMinutes: 15,
    communicationMinutes: 0,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 5.5, // screen penalty
    socialMediaMinutes: 80, // social penalty
    deepWorkHours: 3.5,
    ruleViolations: [{ ruleId: "rule-1", count: 1 }], // Strategy Hopping (-10 pts)
    mood: "Neutral",
    energyLevel: "Medium",
    reflection: "A bit sloppy today. Took a random breakout trade during London overlap. Penalized myself.",
    biggestWin: "Still hit gym despite low sleep energy.",
    biggestMistake: "Took a trade outside our core playbook setup rules.",
    tomorrowFocus: "Pure playbook execution. 0 deviation."
  },
  {
    dayNumber: 82,
    date: "2026-07-08",
    wakeUpTime: "05:25",
    sleepTime: "22:00",
    hoursSlept: 7.4,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 1,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 50,
    workoutCompleted: true,
    stepsCount: 11400,
    waterIntakeMl: 3300,
    caloriesKcal: 2400,
    proteinGrams: 160,
    readingMinutes: 20,
    communicationMinutes: 15,
    meditationMinutes: 15,
    journalCompleted: true,
    screenTimeHours: 3.1,
    socialMediaMinutes: 30,
    deepWorkHours: 5.0,
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "High",
    reflection: "Massive rebound today. Flawless discipline. Back to basics.",
    biggestWin: "Stuck to strict 1 trade NYC session. Made +$1,200.",
    biggestMistake: "Slightly rushed morning routine, but finished everything.",
    tomorrowFocus: "Keep content quality high, write tomorrow's script tonight."
  },
  {
    dayNumber: 81,
    date: "2026-07-09",
    wakeUpTime: "05:30",
    sleepTime: "22:10",
    hoursSlept: 7.15,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 1,
    revengeTrade: "No",
    contentCreated: false,
    contentPublished: true,
    editingTimeMinutes: 20,
    workoutCompleted: true,
    stepsCount: 10200,
    waterIntakeMl: 3000,
    caloriesKcal: 2300,
    proteinGrams: 150,
    readingMinutes: 15,
    communicationMinutes: 10,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 3.5,
    socialMediaMinutes: 45,
    deepWorkHours: 4.2,
    ruleViolations: [],
    mood: "Good",
    energyLevel: "High",
    reflection: "Steady performance. Consistency is beginning to feel automatic.",
    biggestWin: "TikTok published today hit 12k views inside 4 hours.",
    biggestMistake: "Skipped some stretching post-workout.",
    tomorrowFocus: "Friday of week 1. Finish extremely strong."
  },
  {
    dayNumber: 80,
    date: "2026-07-10",
    wakeUpTime: "05:30",
    sleepTime: "22:30",
    hoursSlept: 7.0,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 2,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 40,
    workoutCompleted: true,
    stepsCount: 10800,
    waterIntakeMl: 3100,
    caloriesKcal: 2550,
    proteinGrams: 155,
    readingMinutes: 20,
    communicationMinutes: 15,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 3.8,
    socialMediaMinutes: 55,
    deepWorkHours: 4.0,
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "Medium",
    reflection: "Week 1 complete! Successfully navigated the full schedule with only 1 slip-up on Tuesday.",
    biggestWin: "Closed the week green in trading and fully consistent in fitness.",
    biggestMistake: "Left my deep work blocks a bit late in the afternoon.",
    tomorrowFocus: "Complete a thorough weekly audit and review."
  },
  {
    dayNumber: 79,
    date: "2026-07-11",
    wakeUpTime: "06:15", // weekend relaxed wake
    sleepTime: "23:15",
    hoursSlept: 7.0,
    morningRoutineCompleted: true,
    tradingCompleted: false, // Saturday - No trading
    tradingJournalDone: false,
    ruleFollowed: true,
    numberOfTrades: 0,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: false,
    editingTimeMinutes: 60,
    workoutCompleted: false, // Rest Day as planned
    stepsCount: 8200,
    waterIntakeMl: 2800,
    caloriesKcal: 2200,
    proteinGrams: 120,
    readingMinutes: 30,
    communicationMinutes: 20,
    meditationMinutes: 15,
    journalCompleted: true,
    screenTimeHours: 2.8,
    socialMediaMinutes: 40,
    deepWorkHours: 3.0,
    ruleViolations: [],
    mood: "Good",
    energyLevel: "High",
    reflection: "Active recovery Saturday. Structured some ideas for the next week and had a mental reset.",
    biggestWin: "Excellent deep-dive journal review of Week 1.",
    biggestMistake: "A bit slow getting out of bed on Saturday morning.",
    tomorrowFocus: "Prepare next week's trading setups and scripts."
  },
  {
    dayNumber: 78,
    date: "2026-07-12",
    wakeUpTime: "05:45",
    sleepTime: "21:50",
    hoursSlept: 7.9,
    morningRoutineCompleted: true,
    tradingCompleted: false, // Sunday - No trading
    tradingJournalDone: false,
    ruleFollowed: true,
    numberOfTrades: 0,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: false,
    editingTimeMinutes: 110,
    workoutCompleted: true, // Cardio
    stepsCount: 11000,
    waterIntakeMl: 3400,
    caloriesKcal: 2450,
    proteinGrams: 165,
    readingMinutes: 30,
    communicationMinutes: 15,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 2.1,
    socialMediaMinutes: 30,
    deepWorkHours: 5.5,
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "High",
    reflection: "Superb preparation Sunday. Everything is ready to attack Week 2 of the challenge.",
    biggestWin: "Successfully batch recorded 4 short-form videos for the week.",
    biggestMistake: "None, highly efficient.",
    tomorrowFocus: "Be a strict sniper on Monday NYSE."
  },
  {
    dayNumber: 77,
    date: "2026-07-13",
    wakeUpTime: "05:30",
    sleepTime: "22:00",
    hoursSlept: 7.5,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 2,
    revengeTrade: "No",
    contentCreated: false,
    contentPublished: true,
    editingTimeMinutes: 15,
    workoutCompleted: true,
    stepsCount: 10400,
    waterIntakeMl: 3000,
    caloriesKcal: 2380,
    proteinGrams: 150,
    readingMinutes: 20,
    communicationMinutes: 15,
    meditationMinutes: 10,
    journalCompleted: true,
    screenTimeHours: 3.4,
    socialMediaMinutes: 45,
    deepWorkHours: 4.1,
    ruleViolations: [],
    mood: "Good",
    energyLevel: "High",
    reflection: "Week 2 starts strong. Executed trading plan perfectly and got a solid workout in.",
    biggestWin: "Nailed NQ NY Open reversal. $1,400 profit.",
    biggestMistake: "Felt slightly lethargic during the mid-day session.",
    tomorrowFocus: "Do a breathing exercise at 1 PM to refresh focus."
  },
  {
    dayNumber: 76,
    date: "2026-07-14",
    wakeUpTime: "05:30",
    sleepTime: "22:45",
    hoursSlept: 6.75,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: false, // Rule violation: Revenge Trading (-15 pts) & No Missing Journal (didn't finish journal on time)
    numberOfTrades: 5,
    revengeTrade: "Yes", // revenge trading
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 45,
    workoutCompleted: false, // Skipped gym (-10 pts)
    stepsCount: 4500, // steps penalty
    waterIntakeMl: 1800, // water penalty
    caloriesKcal: 3100, // diet penalty
    proteinGrams: 85,
    readingMinutes: 0, // learning penalty
    communicationMinutes: 0,
    meditationMinutes: 0,
    journalCompleted: false, // No missing journal violation (-5 pts)
    screenTimeHours: 6.8, // digital health failure
    socialMediaMinutes: 140,
    deepWorkHours: 1.0,
    ruleViolations: [
      { ruleId: "rule-2", count: 1 }, // Revenge Trading (-15 pts)
      { ruleId: "rule-4", count: 1 }, // Skipping Gym (-10 pts)
      { ruleId: "rule-5", count: 1 }  // Missing Journal (-5 pts)
    ],
    mood: "Terrible",
    energyLevel: "Low",
    reflection: "An absolute disaster day. Lost a trade, got angry, took 4 revenge trades, blew my daily profit of the week. Skipped gym, scrolled social media for 2 hours.",
    biggestWin: "None. Total blowout of discipline.",
    biggestMistake: "Revenge trading and failing to walk away when wrong.",
    tomorrowFocus: "Own my failure. Reset 100%. Follow rules flawlessly."
  },
  {
    dayNumber: 75,
    date: "2026-07-15", // TODAY (Active Date in current timeline)
    wakeUpTime: "05:15", // Woke up early to reset
    sleepTime: "22:00", // (Planned)
    hoursSlept: 7.25,
    morningRoutineCompleted: true,
    tradingCompleted: true,
    tradingJournalDone: true,
    ruleFollowed: true,
    numberOfTrades: 1,
    revengeTrade: "No",
    contentCreated: true,
    contentPublished: true,
    editingTimeMinutes: 40,
    workoutCompleted: true, // Brutal gym session to clear the mind
    stepsCount: 12500,
    waterIntakeMl: 3600,
    caloriesKcal: 2200,
    proteinGrams: 180,
    readingMinutes: 30,
    communicationMinutes: 20,
    meditationMinutes: 20,
    journalCompleted: true,
    screenTimeHours: 2.9,
    socialMediaMinutes: 20,
    deepWorkHours: 6.0, // Flawless focus
    ruleViolations: [],
    mood: "Excellent",
    energyLevel: "High",
    reflection: "Full restoration of discipline. Felt incredible to hit the gym first thing and keep trading clean. Only took 1 setup for a small profit and shut down.",
    biggestWin: "Total mental reset. Walked away from trading after 1 clean execution.",
    biggestMistake: "Felt some muscle soreness from the gym, but pushed through.",
    tomorrowFocus: "Maintain this exact rhythm. Day 74 is ours."
  }
];

export const SEED_TRADING_LOGS: TradingLog[] = [
  {
    id: "trade-1",
    date: "2026-07-04",
    dayNumber: 86,
    instrument: "NQ",
    session: "New York",
    setupType: "FVG Entry + Order Block",
    isWin: true,
    riskToReward: 3.2,
    pnl: 1450,
    executionScore: 9,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/NQ_fvg_perfect_setup",
    journalNotes: "Clean NYSE open. Waited for 9:45 AM candle to clear liquidity, entered on 5m FVG. Flawless hold.",
    violatedRules: []
  },
  {
    id: "trade-2",
    date: "2026-07-06",
    dayNumber: 84,
    instrument: "ES",
    session: "New York",
    setupType: "PDH Sweep + Reversal",
    isWin: true,
    riskToReward: 2.1,
    pnl: 950,
    executionScore: 10,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/ES_PDH_sweep",
    journalNotes: "Swept Previous Daily High, waited for MSS on 1m chart, entered on retest. Took profit at VWAP.",
    violatedRules: []
  },
  {
    id: "trade-3",
    date: "2026-07-07",
    dayNumber: 83,
    instrument: "BTC",
    session: "London",
    setupType: "Support Breakout",
    isWin: false,
    riskToReward: 2.0,
    pnl: -600,
    executionScore: 4, // low execution
    emotionalState: "Anxious",
    screenshotLink: "https://tradingview.com/x/BTC_breakout_fail",
    journalNotes: "Strategy Hop. Tried to trade BTC breakout on low volume London session. Instantly reversed. Bad discipline.",
    violatedRules: ["rule-1"]
  },
  {
    id: "trade-4",
    date: "2026-07-08",
    dayNumber: 82,
    instrument: "NQ",
    session: "New York",
    setupType: "FVG Entry",
    isWin: true,
    riskToReward: 2.5,
    pnl: 1200,
    executionScore: 9,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/NQ_perfect_fvg",
    journalNotes: "Waited patiently for NYSE silver bullet hour. Entered on 15m displacement FVG. Easy target reach.",
    violatedRules: []
  },
  {
    id: "trade-5",
    date: "2026-07-09",
    dayNumber: 81,
    instrument: "NQ",
    session: "New York",
    setupType: "Order Block Retest",
    isWin: false,
    riskToReward: 3.0,
    pnl: -400,
    executionScore: 8,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/NQ_stopout",
    journalNotes: "Valid playbook trade. Stopped out due to high-impact news whip. Executed perfectly according to risk guidelines.",
    violatedRules: []
  },
  {
    id: "trade-6",
    date: "2026-07-10",
    dayNumber: 80,
    instrument: "ES",
    session: "New York",
    setupType: "PDL Sweep + MSS",
    isWin: true,
    riskToReward: 2.8,
    pnl: 1100,
    executionScore: 9,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/ES_pdl_sweep",
    journalNotes: "Friday morning setup. Swept Thursday low, clean market structure shift, entered on retest. Nice end to the week.",
    violatedRules: []
  },
  {
    id: "trade-7",
    date: "2026-07-13",
    dayNumber: 77,
    instrument: "NQ",
    session: "New York",
    setupType: "FVG Entry",
    isWin: true,
    riskToReward: 3.0,
    pnl: 1400,
    executionScore: 10,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/NQ_week2_start",
    journalNotes: "Waited 30 mins after open. NQ displacement was incredibly strong. Entered on first pullback into FVG. Perfect.",
    violatedRules: []
  },
  {
    id: "trade-8",
    date: "2026-07-14",
    dayNumber: 76,
    instrument: "NQ",
    session: "New York",
    setupType: "Pre-Market Range Trade",
    isWin: false,
    riskToReward: 2.0,
    pnl: -500,
    executionScore: 6,
    emotionalState: "Frustrated",
    screenshotLink: "https://tradingview.com/x/NQ_fail_1",
    journalNotes: "First trade failed. Got frustrated and took trade 2, 3, 4, 5 in quick succession. See below for revenge details.",
    violatedRules: []
  },
  {
    id: "trade-9",
    date: "2026-07-14",
    dayNumber: 76,
    instrument: "NQ",
    session: "New York",
    setupType: "Chase Price",
    isWin: false,
    riskToReward: 1.0,
    pnl: -1000,
    executionScore: 2,
    emotionalState: "FOMO",
    screenshotLink: "https://tradingview.com/x/NQ_revenge_1",
    journalNotes: "Chased price because I wanted to win back loss. Blew my risk limit completely. Absolute violation.",
    violatedRules: ["rule-2"]
  },
  {
    id: "trade-10",
    date: "2026-07-14",
    dayNumber: 76,
    instrument: "NQ",
    session: "New York",
    setupType: "Random Overleveraged Trade",
    isWin: false,
    riskToReward: 1.0,
    pnl: -1500,
    executionScore: 1,
    emotionalState: "Greedy",
    screenshotLink: "https://tradingview.com/x/NQ_revenge_2",
    journalNotes: "Double sized position to recover. Total failure of psychological control. Ended up taking -$3,000 drawdown today.",
    violatedRules: ["rule-2"]
  },
  {
    id: "trade-11",
    date: "2026-07-15",
    dayNumber: 75,
    instrument: "NQ",
    session: "New York",
    setupType: "FVG Entry",
    isWin: true,
    riskToReward: 2.0,
    pnl: 650,
    executionScore: 10,
    emotionalState: "Calm",
    screenshotLink: "https://tradingview.com/x/NQ_clean_recovery",
    journalNotes: "Single trade today. Set an alarm, entered on perfect 15m overlap FVG, hit profit target, locked screen. Discipline restored.",
    violatedRules: []
  }
];

export const SEED_CONTENT_LOGS: ContentLog[] = [
  { id: "c-1", date: "2026-07-04", dayNumber: 86, idea: "How I planned my 86-Day Transformation Challenge", platform: "TikTok", status: "Published", views: 25400, likes: 2100, comments: 145, shares: 320, saves: 480, followersGained: 450, watchTimeHours: 120 },
  { id: "c-2", date: "2026-07-04", dayNumber: 86, idea: "My exact daily routine for peak productivity", platform: "Twitter/X", status: "Published", views: 15200, likes: 450, comments: 38, shares: 95, saves: 120, followersGained: 110, watchTimeHours: 0 },
  { id: "c-3", date: "2026-07-05", dayNumber: 85, idea: "Full Guide: Setting up a dark-themed performance tracker", platform: "YouTube", status: "Idea", views: 0, likes: 0, comments: 0, shares: 0, saves: 0, followersGained: 0, watchTimeHours: 0 },
  { id: "c-4", date: "2026-07-06", dayNumber: 84, idea: "Why 99% of traders fail in their first year", platform: "TikTok", status: "Published", views: 18500, likes: 1400, comments: 90, shares: 140, saves: 210, followersGained: 240, watchTimeHours: 85 },
  { id: "c-5", date: "2026-07-07", dayNumber: 83, idea: "My Silver Bullet Trading Setup Explained", platform: "Instagram", status: "Published", views: 9800, likes: 810, comments: 42, shares: 60, saves: 190, followersGained: 150, watchTimeHours: 45 },
  { id: "c-6", date: "2026-07-08", dayNumber: 82, idea: "The cost of strategy hopping (real data analysis)", platform: "TikTok", status: "Published", views: 32000, likes: 2900, comments: 240, shares: 410, saves: 620, followersGained: 580, watchTimeHours: 160 },
  { id: "c-7", date: "2026-07-09", dayNumber: 81, idea: "Full day of clean eating for fat loss", platform: "TikTok", status: "Published", views: 14300, likes: 920, comments: 35, shares: 40, saves: 110, followersGained: 95, watchTimeHours: 62 },
  { id: "c-8", date: "2026-07-10", dayNumber: 80, idea: "Week 1 transformation wrap up (lessons & data)", platform: "YouTube", status: "Published", views: 5600, likes: 620, comments: 55, shares: 80, saves: 115, followersGained: 310, watchTimeHours: 840 },
  { id: "c-9", date: "2026-07-13", dayNumber: 77, idea: "The NY open setup that funded me", platform: "TikTok", status: "Published", views: 42000, likes: 3800, comments: 190, shares: 540, saves: 980, followersGained: 850, watchTimeHours: 210 },
  { id: "c-10", date: "2026-07-14", dayNumber: 76, idea: "I failed today. My honest review of a blown trading day", platform: "TikTok", status: "Published", views: 78000, likes: 8400, comments: 720, shares: 1200, saves: 1400, followersGained: 1850, watchTimeHours: 390 },
  { id: "c-11", date: "2026-07-15", dayNumber: 75, idea: "How to bounce back from extreme failure in 24 hours", platform: "TikTok", status: "Published", views: 15000, likes: 1600, comments: 95, shares: 180, saves: 310, followersGained: 280, watchTimeHours: 75 }
];

export const SEED_FITNESS_LOGS: FitnessLog[] = [
  { id: "f-1", date: "2026-07-04", dayNumber: 86, weightKg: 89.2, bodyFatPercent: 16.8, chestCm: 110, waistCm: 91, armsCm: 39.5, legsCm: 59, shouldersCm: 125, workoutName: "Push A (Chest/Shoulders)", setsReps: "Bench 4x10 @80kg, OHP 3x8 @50kg, Incline DB 3x12", cardioMinutes: 20, steps: 11200 },
  { id: "f-2", date: "2026-07-05", dayNumber: 85, weightKg: 88.9, bodyFatPercent: 16.7, chestCm: 110, waistCm: 90.8, armsCm: 39.5, legsCm: 59, shouldersCm: 125, workoutName: "Active Cardio & Core", setsReps: "Sprints 5x100m, Planks 4x1min, Hanging Leg Raises 4x12", cardioMinutes: 45, steps: 12100 },
  { id: "f-3", date: "2026-07-06", dayNumber: 84, weightKg: 89.0, bodyFatPercent: 16.7, chestCm: 110, waistCm: 90.7, armsCm: 39.6, legsCm: 59.1, shouldersCm: 125.2, workoutName: "Pull A (Back/Bis)", setsReps: "Deadlifts 4x5 @140kg, Pullups 4x10, DB Curls 3x12", cardioMinutes: 20, steps: 10500 },
  { id: "f-4", date: "2026-07-07", dayNumber: 83, weightKg: 88.8, bodyFatPercent: 16.6, chestCm: 110.1, waistCm: 90.5, armsCm: 39.6, legsCm: 59.1, shouldersCm: 125.3, workoutName: "Legs A (Squats Focus)", setsReps: "Squats 4x8 @110kg, Leg Press 3x15, Hamstring Curls 4x12", cardioMinutes: 15, steps: 10100 },
  { id: "f-5", date: "2026-07-08", dayNumber: 82, weightKg: 88.5, bodyFatPercent: 16.5, chestCm: 110.2, waistCm: 90.2, armsCm: 39.7, legsCm: 59.2, shouldersCm: 125.5, workoutName: "Push B (Arms/Tris)", setsReps: "Weighted Dips 4x10, DB Lateral Raises 4x15, Tricep Pushdown 4x12", cardioMinutes: 20, steps: 11400 },
  { id: "f-6", date: "2026-07-09", dayNumber: 81, weightKg: 88.6, bodyFatPercent: 16.5, chestCm: 110.2, waistCm: 90.2, armsCm: 39.7, legsCm: 59.2, shouldersCm: 125.5, workoutName: "Pull B (Upper Back)", setsReps: "Barbell Rows 4x10 @75kg, Lat Pulldowns 3x12, Face Pulls 4x15", cardioMinutes: 20, steps: 10200 },
  { id: "f-7", date: "2026-07-10", dayNumber: 80, weightKg: 88.3, bodyFatPercent: 16.4, chestCm: 110.3, waistCm: 89.9, armsCm: 39.8, legsCm: 59.3, shouldersCm: 125.6, workoutName: "Legs B (Hams/Calves)", setsReps: "RDLs 4x10 @100kg, Bulgarian Split Squats 3x12, Calf Raises 5x20", cardioMinutes: 15, steps: 10800 },
  { id: "f-8", date: "2026-07-11", dayNumber: 79, weightKg: 88.4, bodyFatPercent: 16.4, chestCm: 110.3, waistCm: 90.0, armsCm: 39.8, legsCm: 59.3, shouldersCm: 125.6, workoutName: "Rest Day", setsReps: "Rest & Active Stretching", cardioMinutes: 0, steps: 8200 },
  { id: "f-9", date: "2026-07-12", dayNumber: 78, weightKg: 88.1, bodyFatPercent: 16.3, chestCm: 110.4, waistCm: 89.7, armsCm: 39.8, legsCm: 59.4, shouldersCm: 125.8, workoutName: "HIIT Cardio Run", setsReps: "5km Outdoors tempo run, Planks 3x2mins", cardioMinutes: 30, steps: 11000 },
  { id: "f-10", date: "2026-07-13", dayNumber: 77, weightKg: 88.2, bodyFatPercent: 16.3, chestCm: 110.4, waistCm: 89.7, armsCm: 39.9, legsCm: 59.4, shouldersCm: 125.8, workoutName: "Push A (Chest Bias)", setsReps: "Incline Bench 4x8 @75kg, Pec Deck 3x15, DB Shoulder Press 3x10", cardioMinutes: 20, steps: 10400 },
  { id: "f-11", date: "2026-07-14", dayNumber: 76, weightKg: 88.7, bodyFatPercent: 16.5, chestCm: 110.4, waistCm: 90.4, armsCm: 39.8, legsCm: 59.3, shouldersCm: 125.7, workoutName: "Skipped", setsReps: "None - skipped gym today", cardioMinutes: 0, steps: 4500 },
  { id: "f-12", date: "2026-07-15", dayNumber: 75, weightKg: 88.0, bodyFatPercent: 16.2, chestCm: 110.5, waistCm: 89.5, armsCm: 40.0, legsCm: 59.5, shouldersCm: 126.0, workoutName: "Full Body Resurgence", setsReps: "Squats 3x10, Pullups 4x8, Dips 4x12, Shoulder Press 3x12", cardioMinutes: 25, steps: 12500 }
];

export const SEED_FINANCE_LOGS: FinanceLog[] = [
  { id: "fin-1", date: "2026-07-01", month: "July 2026", income: 3500, tradingProfit: 2700, expenses: 2200, savings: 2000, investment: 2000, netWorth: 43500 }
];

export const SEED_WEEKLY_REVIEWS: WeeklyReview[] = [
  {
    weekNumber: 1,
    startDate: "2026-07-04",
    endDate: "2026-07-10",
    bestHabit: "Flawless morning routine execution (7/7 days) and gym consistency.",
    worstHabit: "Chart watching outside NYC hours (led to Wednesday low sleep).",
    biggestWin: "Ended the first week with overall +$3,300 in trading and clean playbook setups (except Tuesday).",
    biggestLesson: "The market doesn't care about your impatience. Setup hopping is a direct penalty to your wallet and mind.",
    notes: "Week 1 complete. High level of satisfaction. Daily average score was 89.4%.",
    actionPlan: "Close trade terminal immediately after NYC session. Limit screen time strictly."
  }
];

export const SEED_MONTHLY_REVIEWS: MonthlyReview[] = [
  {
    monthName: "July 2026 (Mid-Month)",
    growthComparison: "+$2,700 trading profit, -1.2kg body fat, +1,100 followers across channels.",
    trendAnalysis: "Discipline scores peak on Mondays/Thursdays, slumps mid-week (Tues/Wed). Workout quality is rising.",
    weakestCategory: "Digital Hygiene (Screen time averages 3.8 hours, peak of 6.8h on blowout days).",
    strongestCategory: "Fitness and Morning Routine execution."
  }
];
