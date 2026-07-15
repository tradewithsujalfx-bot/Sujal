import React, { useState, useEffect } from "react";
import { 
  BarChart, Calendar, Settings, ShieldAlert, FileSpreadsheet, Play, 
  BookOpen, Clipboard, Check, ChevronRight, Download, Upload, Trash2, RotateCcw,
  TrendingUp, Target, Flame, Award
} from "lucide-react";

// Types
import { 
  DailyLog, TradingLog, ContentLog, FitnessLog, FinanceLog, Goal, CategoryWeights, RulePenalty 
} from "./types";

// Seed data & Calculators
import { 
  SEED_DAILY_LOGS, SEED_TRADING_LOGS, SEED_CONTENT_LOGS, SEED_FITNESS_LOGS, SEED_FINANCE_LOGS, 
  DEFAULT_WEIGHTS, DEFAULT_RULES, DEFAULT_GOALS, calculateDailyScoreBreakdown 
} from "./initialData";

// Components
import { DashboardTab } from "./components/DashboardTab";
import { DailyTrackerTab } from "./components/DailyTrackerTab";
import { TradingTab } from "./components/TradingTab";
import { ContentTab } from "./components/ContentTab";
import { FitnessTab } from "./components/FitnessTab";
import { FinanceTab } from "./components/FinanceTab";
import { GoalsTab } from "./components/GoalsTab";
import { RulesTab } from "./components/RulesTab";
import { SheetsGuideTab } from "./components/SheetsGuideTab";

export default function App() {
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "daily" | "trading" | "content" | "fitness" | "finance" | "goals" | "rules" | "guide"
  >("dashboard");

  // State engines initialized from localStorage or falling back to seeded arrays
  const [dailyLogs, setDailyLogs] = useState<DailyLog[]>([]);
  const [tradingLogs, setTradingLogs] = useState<TradingLog[]>([]);
  const [contentLogs, setContentLogs] = useState<ContentLog[]>([]);
  const [fitnessLogs, setFitnessLogs] = useState<FitnessLog[]>([]);
  const [financeLogs, setFinanceLogs] = useState<FinanceLog[]>([]);
  const [weights, setWeights] = useState<CategoryWeights>(DEFAULT_WEIGHTS);
  const [rules, setRules] = useState<RulePenalty[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);

  // Selected Day number in Daily tracker
  const [activeDay, setActiveDay] = useState<number>(75); // Today's Day in current log schedule

  const [isLoading, setIsLoading] = useState(true);

  // Load state from localStorage on startup
  useEffect(() => {
    try {
      const storedDaily = localStorage.getItem("TRANSFORMATION_DAILY_LOGS");
      const storedTrading = localStorage.getItem("TRANSFORMATION_TRADING_LOGS");
      const storedContent = localStorage.getItem("TRANSFORMATION_CONTENT_LOGS");
      const storedFitness = localStorage.getItem("TRANSFORMATION_FITNESS_LOGS");
      const storedFinance = localStorage.getItem("TRANSFORMATION_FINANCE_LOGS");
      const storedWeights = localStorage.getItem("TRANSFORMATION_WEIGHTS");
      const storedRules = localStorage.getItem("TRANSFORMATION_RULES");
      const storedGoals = localStorage.getItem("TRANSFORMATION_GOALS");

      setDailyLogs(storedDaily ? JSON.parse(storedDaily) : SEED_DAILY_LOGS);
      setTradingLogs(storedTrading ? JSON.parse(storedTrading) : SEED_TRADING_LOGS);
      setContentLogs(storedContent ? JSON.parse(storedContent) : SEED_CONTENT_LOGS);
      setFitnessLogs(storedFitness ? JSON.parse(storedFitness) : SEED_FITNESS_LOGS);
      setFinanceLogs(storedFinance ? JSON.parse(storedFinance) : SEED_FINANCE_LOGS);
      setWeights(storedWeights ? JSON.parse(storedWeights) : DEFAULT_WEIGHTS);
      setRules(storedRules ? JSON.parse(storedRules) : DEFAULT_RULES);
      setGoals(storedGoals ? JSON.parse(storedGoals) : DEFAULT_GOALS);
    } catch (e) {
      console.error("Failed to load local storage state, using fallback data.", e);
      setDailyLogs(SEED_DAILY_LOGS);
      setTradingLogs(SEED_TRADING_LOGS);
      setContentLogs(SEED_CONTENT_LOGS);
      setFitnessLogs(SEED_FITNESS_LOGS);
      setFinanceLogs(SEED_FINANCE_LOGS);
      setWeights(DEFAULT_WEIGHTS);
      setRules(DEFAULT_RULES);
      setGoals(DEFAULT_GOALS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Sync state to localStorage on modification
  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_DAILY_LOGS", JSON.stringify(dailyLogs));
  }, [dailyLogs, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_TRADING_LOGS", JSON.stringify(tradingLogs));
  }, [tradingLogs, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_CONTENT_LOGS", JSON.stringify(contentLogs));
  }, [contentLogs, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_FITNESS_LOGS", JSON.stringify(fitnessLogs));
  }, [fitnessLogs, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_FINANCE_LOGS", JSON.stringify(financeLogs));
  }, [financeLogs, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_WEIGHTS", JSON.stringify(weights));
  }, [weights, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_RULES", JSON.stringify(rules));
  }, [rules, isLoading]);

  useEffect(() => {
    if (isLoading) return;
    localStorage.setItem("TRANSFORMATION_GOALS", JSON.stringify(goals));
  }, [goals, isLoading]);

  // Handlers for Daily logs
  const handleUpdateLog = (updatedLog: DailyLog) => {
    setDailyLogs(prev => prev.map(l => l.dayNumber === updatedLog.dayNumber ? updatedLog : l));
  };

  const handleCreateLog = (dayNumber: number) => {
    const newLog: DailyLog = {
      dayNumber,
      date: new Date().toISOString().split("T")[0],
      wakeUpTime: "05:30",
      sleepTime: "22:00",
      hoursSlept: 7.5,
      morningRoutineCompleted: false,
      tradingCompleted: false,
      tradingJournalDone: false,
      ruleFollowed: true,
      numberOfTrades: 0,
      revengeTrade: "No",
      contentCreated: false,
      contentPublished: false,
      editingTimeMinutes: 0,
      workoutCompleted: false,
      stepsCount: 0,
      waterIntakeMl: 0,
      caloriesKcal: 0,
      proteinGrams: 0,
      readingMinutes: 0,
      communicationMinutes: 0,
      meditationMinutes: 0,
      journalCompleted: false,
      screenTimeHours: 0,
      socialMediaMinutes: 0,
      deepWorkHours: 0,
      ruleViolations: [],
      mood: "Neutral",
      energyLevel: "Medium",
      reflection: "",
      biggestWin: "",
      biggestMistake: "",
      tomorrowFocus: ""
    };
    setDailyLogs(prev => [...prev, newLog]);
  };

  // Handlers for Trading
  const handleAddTrade = (trade: Omit<TradingLog, "id">) => {
    const newTrade: TradingLog = {
      ...trade,
      id: "trade-" + Date.now()
    };
    setTradingLogs(prev => [newTrade, ...prev]);
  };

  const handleDeleteTrade = (id: string) => {
    setTradingLogs(prev => prev.filter(t => t.id !== id));
  };

  // Handlers for Content
  const handleAddContent = (content: Omit<ContentLog, "id">) => {
    const newAsset: ContentLog = {
      ...content,
      id: "content-" + Date.now()
    };
    setContentLogs(prev => [newAsset, ...prev]);
  };

  const handleDeleteContent = (id: string) => {
    setContentLogs(prev => prev.filter(c => c.id !== id));
  };

  // Handlers for Fitness
  const handleAddFitness = (fitness: Omit<FitnessLog, "id">) => {
    const newLog: FitnessLog = {
      ...fitness,
      id: "fit-" + Date.now()
    };
    setFitnessLogs(prev => [newLog, ...prev]);
  };

  const handleDeleteFitness = (id: string) => {
    setFitnessLogs(prev => prev.filter(f => f.id !== id));
  };

  // Handlers for Finance
  const handleAddFinance = (finance: Omit<FinanceLog, "id">) => {
    const newLog: FinanceLog = {
      ...finance,
      id: "fin-" + Date.now()
    };
    setFinanceLogs(prev => [...prev, newLog]);
  };

  const handleDeleteFinance = (id: string) => {
    setFinanceLogs(prev => prev.filter(f => f.id !== id));
  };

  // Handlers for Goals
  const handleUpdateGoal = (updatedGoal: Goal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  const handleAddGoal = (goal: Omit<Goal, "id">) => {
    const newGoal: Goal = {
      ...goal,
      id: "goal-" + Date.now()
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  // Handlers for Rules & weights
  const handleUpdateWeights = (updated: CategoryWeights) => {
    setWeights(updated);
  };

  const handleAddRule = (rule: Omit<RulePenalty, "id">) => {
    const newRule: RulePenalty = {
      ...rule,
      id: "rule-" + Date.now()
    };
    setRules(prev => [...prev, newRule]);
  };

  const handleDeleteRule = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  // Backup Engine - Export as Local JSON file
  const handleExportBackup = () => {
    const backupObj = {
      dailyLogs,
      tradingLogs,
      contentLogs,
      fitnessLogs,
      financeLogs,
      weights,
      rules,
      goals
    };
    const blob = new Blob([JSON.stringify(backupObj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `86day_transformation_backup_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Backup Engine - Import local JSON file
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.dailyLogs) setDailyLogs(parsed.dailyLogs);
        if (parsed.tradingLogs) setTradingLogs(parsed.tradingLogs);
        if (parsed.contentLogs) setContentLogs(parsed.contentLogs);
        if (parsed.fitnessLogs) setFitnessLogs(parsed.fitnessLogs);
        if (parsed.financeLogs) setFinanceLogs(parsed.financeLogs);
        if (parsed.weights) setWeights(parsed.weights);
        if (parsed.rules) setRules(parsed.rules);
        if (parsed.goals) setGoals(parsed.goals);
        alert("Backup files parsed and state engines successfully synchronized!");
      } catch (err) {
        alert("Error: Invalid JSON backup schema file. Could not import.");
        console.error(err);
      }
    };
    reader.readAsText(file);
  };

  // Factory State Reset
  const handleResetToFactory = () => {
    if (confirm("Are you absolutely sure you want to restore the tracker to initial factory seed data? This will overwrite your custom entries.")) {
      setDailyLogs(SEED_DAILY_LOGS);
      setTradingLogs(SEED_TRADING_LOGS);
      setContentLogs(SEED_CONTENT_LOGS);
      setFitnessLogs(SEED_FITNESS_LOGS);
      setFinanceLogs(SEED_FINANCE_LOGS);
      setWeights(DEFAULT_WEIGHTS);
      setRules(DEFAULT_RULES);
      setGoals(DEFAULT_GOALS);
      alert("State engines fully reset to factory seed specifications!");
    }
  };

  // UI calculations
  const sortedLogs = [...dailyLogs].sort((a, b) => b.dayNumber - a.dayNumber);
  const activeLog = sortedLogs.find(l => l.reflection !== "" || l.workoutCompleted || l.tradingCompleted);
  const daysRemaining = activeLog ? activeLog.dayNumber : 86;
  const daysElapsed = 86 - daysRemaining;
  const globalCompletion = Math.min(100, Math.round((daysElapsed / 86) * 100 * 10) / 10);

  return (
    <div className="flex h-screen w-full bg-[#09090b] text-[#fafafa] font-sans overflow-hidden selection:bg-cyan-500/30">
      
      {/* Navigation Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-[#27272a] bg-[#0c0c0e] flex flex-col z-20">
        <div className="p-6 border-b border-[#27272a]">
          <h1 className="text-xs font-bold tracking-[0.2em] text-[#a1a1aa] uppercase">CEO PERFORMANCE</h1>
          <div className="text-xl font-semibold mt-1 tracking-tight flex items-center gap-2">
            <span className="font-display">Challenge Tracker</span>
            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">v1.086</span>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {[
            { id: "dashboard", label: "Executive Dashboard", icon: BarChart, color: "bg-emerald-500" },
            { id: "daily", label: "Daily Tracker", icon: Calendar, color: "bg-cyan-500" },
            { id: "trading", label: "Trading Statistics", icon: TrendingUp, color: "bg-blue-500" },
            { id: "content", label: "Content Tracker", icon: Play, color: "bg-purple-500" },
            { id: "fitness", label: "Fitness Bio-metrics", icon: Flame, color: "bg-rose-500" },
            { id: "finance", label: "Finance Ledger", icon: FileSpreadsheet, color: "bg-amber-500" },
            { id: "goals", label: "Day 0 Goals Matrix", icon: Target, color: "bg-indigo-500" },
            { id: "rules", label: "Rules & weights", icon: Settings, color: "bg-orange-500" },
            { id: "guide", label: "Google Sheets Guide", icon: Award, color: "bg-yellow-500" }
          ].map(tab => {
            const IconComp = tab.icon;
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  if (tab.id === "daily" && activeLog) {
                    setActiveDay(activeLog.dayNumber);
                  }
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg flex items-center text-xs font-medium border transition-all cursor-pointer ${
                  isSel 
                    ? "bg-[#1c1c1f] text-white border-[#3f3f46]" 
                    : "text-[#a1a1aa] border-transparent hover:text-white hover:bg-[#121214]"
                }`}
              >
                <span className={`w-2 h-2 rounded-full mr-3 ${isSel ? tab.color : "bg-[#27272a]"}`}></span>
                <span className="flex-1 flex items-center gap-2">
                  <IconComp size={14} className="opacity-70" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Rules Quote / Motivation banner inside Sidebar */}
        <div className="p-4 m-4 rounded-xl bg-[#121214] border border-[#27272a]">
          <p className="text-[10px] text-[#71717a] font-mono uppercase tracking-wider">Accountability Protocol</p>
          <blockquote className="text-xs text-[#fafafa] italic mt-1 font-sans">
            "No strategy hopping. Discipline is the strategy. Becoming Day 0 inevitable."
          </blockquote>
        </div>

      </aside>

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#09090b]">
        
        {/* Top Header Row with HUD info */}
        <header className="h-16 border-b border-[#27272a] bg-[#0c0c0e] px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-[#1c1c1f] text-[#fafafa] border border-[#27272a] font-mono px-2 py-0.5 rounded tracking-wider uppercase">Active Timeline</span>
            <span className="text-xs text-[#a1a1aa] font-mono hidden sm:inline">UTC: {new Date().toISOString().split("T")[0]}</span>
          </div>

          {/* Quick HUD Metrics */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="text-[9px] text-[#71717a] font-mono block uppercase">Campaign Progress</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-semibold text-[#fafafa]">{daysElapsed} Days Executed ({globalCompletion}%)</span>
                <div className="w-20 bg-[#27272a] h-1.5 rounded-full overflow-hidden hidden md:block">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${globalCompletion}%` }}></div>
                </div>
              </div>
            </div>
            <div className="h-8 w-px bg-[#27272a]"></div>
            <div className="text-center">
              <span className="text-[9px] text-[#71717a] font-mono block uppercase">Remaining</span>
              <span className="text-sm font-mono font-bold text-cyan-400">{daysRemaining} Days</span>
            </div>
          </div>
        </header>

        {/* Dynamic Inner Tab Workspace Container */}
        <main className="flex-1 overflow-hidden p-6">
          {isLoading ? (
            <div className="h-full flex items-center justify-center font-mono text-sm text-[#71717a]">
              Synchronizing state engines...
            </div>
          ) : (
            <div className="h-full overflow-y-auto pr-1">
              
              {activeTab === "dashboard" && (
                <DashboardTab 
                  dailyLogs={dailyLogs}
                  tradingLogs={tradingLogs}
                  fitnessLogs={fitnessLogs}
                  weights={weights}
                  rules={rules}
                  onSelectDay={(dayNum) => {
                    setActiveDay(dayNum);
                    setActiveTab("daily");
                  }}
                  onExportBackup={handleExportBackup}
                  onImportBackup={handleImportBackup}
                  onResetToFactory={handleResetToFactory}
                />
              )}

              {activeTab === "daily" && (
                <DailyTrackerTab 
                  dailyLogs={dailyLogs}
                  weights={weights}
                  rules={rules}
                  activeDay={activeDay}
                  onSetActiveDay={setActiveDay}
                  onUpdateLog={handleUpdateLog}
                  onCreateLog={handleCreateLog}
                />
              )}

              {activeTab === "trading" && (
                <TradingTab 
                  tradingLogs={tradingLogs}
                  rules={rules}
                  onAddTrade={handleAddTrade}
                  onDeleteTrade={handleDeleteTrade}
                />
              )}

              {activeTab === "content" && (
                <ContentTab 
                  contentLogs={contentLogs}
                  onAddContent={handleAddContent}
                  onDeleteContent={handleDeleteContent}
                />
              )}

              {activeTab === "fitness" && (
                <FitnessTab 
                  fitnessLogs={fitnessLogs}
                  onAddFitness={handleAddFitness}
                  onDeleteFitness={handleDeleteFitness}
                />
              )}

              {activeTab === "finance" && (
                <FinanceTab 
                  financeLogs={financeLogs}
                  onAddFinance={handleAddFinance}
                  onDeleteFinance={handleDeleteFinance}
                />
              )}

              {activeTab === "goals" && (
                <GoalsTab 
                  goals={goals}
                  onUpdateGoal={handleUpdateGoal}
                  onAddGoal={handleAddGoal}
                  onDeleteGoal={handleDeleteGoal}
                />
              )}

              {activeTab === "rules" && (
                <RulesTab 
                  weights={weights}
                  rules={rules}
                  onUpdateWeights={handleUpdateWeights}
                  onUpdateRules={setRules}
                  onAddRule={handleAddRule}
                  onDeleteRule={handleDeleteRule}
                />
              )}

              {activeTab === "guide" && (
                <SheetsGuideTab />
              )}

            </div>
          )}
        </main>

        {/* Global Footer Controls & Backups */}
        <footer className="h-14 border-t border-[#27272a] bg-[#0c0c0e] px-6 flex items-center justify-between shrink-0 text-xs text-[#71717a]">
          <div>
            <span>86-Day Transformation Dashboard (V1.2.0) &mdash; Fully Automated</span>
          </div>
          
          <div className="flex items-center gap-3">
            <label 
              className="flex items-center gap-1.5 bg-[#121214] hover:bg-[#1c1c1f] border border-[#27272a] text-[11px] font-mono py-1 px-2.5 rounded text-[#a1a1aa] cursor-pointer transition"
              title="Import previously saved JSON backup state"
            >
              <Upload size={12} /> Import
              <input 
                type="file" 
                accept=".json"
                onChange={handleImportBackup}
                className="hidden"
              />
            </label>
            <button
              onClick={handleExportBackup}
              className="flex items-center gap-1.5 bg-[#121214] hover:bg-[#1c1c1f] border border-[#27272a] text-[11px] font-mono py-1 px-2.5 rounded text-cyan-400 cursor-pointer transition"
              title="Export full campaign stats database locally"
            >
              <Download size={12} /> Export
            </button>
            <button
              onClick={handleResetToFactory}
              className="flex items-center gap-1.5 bg-[#1c1215] hover:bg-red-950/20 border border-red-900/30 text-[11px] font-mono py-1 px-2.5 rounded text-rose-400 cursor-pointer transition"
              title="Wipe data and reset to factory seed values"
            >
              <RotateCcw size={12} /> Reset Data
            </button>
          </div>
        </footer>

      </div>

    </div>
  );
}
