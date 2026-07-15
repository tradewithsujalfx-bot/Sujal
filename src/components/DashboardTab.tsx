import React, { useState } from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";
import { 
  Flame, Calendar, Target, CheckSquare, Award, AlertTriangle, TrendingUp, ShieldAlert, Zap,
  Download, Upload, RotateCcw, ShieldCheck, HelpCircle, HardDrive
} from "lucide-react";
import { DailyLog, TradingLog, FitnessLog, CategoryWeights, RulePenalty } from "../types";
import { calculateDailyScoreBreakdown } from "../initialData";

interface DashboardTabProps {
  dailyLogs: DailyLog[];
  tradingLogs: TradingLog[];
  fitnessLogs: FitnessLog[];
  weights: CategoryWeights;
  rules: RulePenalty[];
  onSelectDay: (dayNumber: number) => void;
  onExportBackup: () => void;
  onImportBackup: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onResetToFactory: () => void;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  dailyLogs,
  tradingLogs,
  fitnessLogs,
  weights,
  rules,
  onSelectDay,
  onExportBackup,
  onImportBackup,
  onResetToFactory
}) => {
  // Sort logs by dayNumber descending (86 to 0)
  const sortedLogs = [...dailyLogs].sort((a, b) => b.dayNumber - a.dayNumber);
  
  // Find current day based on latest logged day
  const latestLoggedDay = sortedLogs.find(l => l.reflection !== "" || l.workoutCompleted || l.tradingCompleted);
  const currentRemainingDays = latestLoggedDay ? latestLoggedDay.dayNumber : 86;
  const currentDayNo = 86 - currentRemainingDays;
  const overallProgressPercent = Math.min(100, Math.round(((86 - currentRemainingDays) / 86) * 100 * 10) / 10);

  // Calculate scores for all logs
  const scoredLogs = dailyLogs.map(log => {
    const breakdown = calculateDailyScoreBreakdown(log, weights, rules);
    return {
      ...log,
      score: breakdown.finalScore,
      breakdown
    };
  }).sort((a, b) => a.dayNumber - b.dayNumber); // Ascending for charts (86, 85, ...)

  // Calculate stats
  const loggedDaysWithScore = scoredLogs.filter(l => l.score > 0 || l.journalCompleted || l.workoutCompleted);
  const totalLogged = loggedDaysWithScore.length;
  
  const overallAvg = totalLogged > 0
    ? Math.round((loggedDaysWithScore.reduce((sum, l) => sum + l.score, 0) / totalLogged) * 10) / 10
    : 0;

  // Streak calculations (consecutive days >= 80 score)
  const calculateStreaks = () => {
    // Sort ascending day number (86 down to 75, which chronologically means day 86, 85, 84...)
    // Wait, the challenge goes from Day 86 down to Day 0.
    // Day 86 is Day 1 of challenge. Day 85 is Day 2. Day 75 is Day 12.
    // Chronologically, the logs sorted by dayNumber descending are: Day 86, Day 85, Day 84...
    // Let's reverse them so they are in chronological order: Day 86 first, then Day 85, then 84...
    const chronoLogs = [...dailyLogs].sort((a, b) => b.dayNumber - a.dayNumber);
    
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    for (let i = 0; i < chronoLogs.length; i++) {
      const breakdown = calculateDailyScoreBreakdown(chronoLogs[i], weights, rules);
      if (breakdown.finalScore >= 80) {
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
      } else {
        // Break in streak
        // If this is the most recent part of history, we check if streak is still active
        tempStreak = 0;
      }
    }

    // Current streak (counting back from today)
    let currentActiveStreak = 0;
    for (let i = 0; i < chronoLogs.length; i++) {
      const breakdown = calculateDailyScoreBreakdown(chronoLogs[i], weights, rules);
      if (breakdown.finalScore >= 80) {
        currentActiveStreak++;
      } else {
        // If we hit an incomplete or failing day, the current streak stops
        break;
      }
    }

    return { currentStreak: currentActiveStreak, longestStreak };
  };

  const { currentStreak, longestStreak } = calculateStreaks();

  // Total Tasks completed across checklist
  const totalTasksCompleted = dailyLogs.reduce((sum, l) => {
    let completed = 0;
    if (l.morningRoutineCompleted) completed++;
    if (l.tradingCompleted && l.tradingJournalDone) completed++;
    if (l.workoutCompleted) completed++;
    if (l.journalCompleted) completed++;
    return sum + completed;
  }, 0);

  // Missed days (past days with 0 metrics logged, assuming days > currentRemainingDays)
  // Our challenge started on Day 86. Today is Day currentRemainingDays.
  // Any day number between 86 and currentRemainingDays (exclusive) that hasn't been logged.
  const missedDaysCount = dailyLogs.filter(l => l.dayNumber > currentRemainingDays && !l.workoutCompleted && !l.tradingCompleted && l.reflection === "").length;

  // Chart 1: Performance Line Data (Daily Scores, chronological)
  const lineData = scoredLogs.map(l => ({
    name: `D${l.dayNumber}`,
    Score: l.score,
    Target: 80
  }));

  // Chart 2: Trading Wins vs Losses
  const totalWins = tradingLogs.filter(t => t.isWin).length;
  const totalLosses = tradingLogs.filter(t => !t.isWin).length;
  const pieData = [
    { name: "Wins", value: totalWins, color: "#10b981" }, // Emerald
    { name: "Losses", value: totalLosses, color: "#f43f5e" } // Rose
  ];

  // Chart 3: Fitness weight & body fat progression
  const fitnessData = [...fitnessLogs]
    .sort((a, b) => b.dayNumber - a.dayNumber) // chronological: Day 86 first
    .map(f => ({
      name: `D${f.dayNumber}`,
      Weight: f.weightKg,
      BodyFat: f.bodyFatPercent
    }));

  // Chart 4: Radar pillars for the latest logged day
  const latestLog = latestLoggedDay || dailyLogs[dailyLogs.length - 1];
  const latestBreakdown = latestLog ? calculateDailyScoreBreakdown(latestLog, weights, rules) : null;
  const radarData = latestBreakdown ? [
    { subject: "Trading", A: latestBreakdown.rawTrading, fullMark: 100 },
    { subject: "Content", A: latestBreakdown.rawContent, fullMark: 100 },
    { subject: "Fitness", A: latestBreakdown.rawFitness, fullMark: 100 },
    { subject: "Learning", A: latestBreakdown.rawLearning, fullMark: 100 },
    { subject: "Discipline", A: latestBreakdown.rawDiscipline, fullMark: 100 }
  ] : [];

  return (
    <div id="executive-dashboard-container" className="space-y-6">
      
      {/* KPI Stats Panel */}
      <div id="kpi-cards-grid" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        <div id="card-days-remaining" className="bg-[#121214] border border-[#27272a] p-4 rounded-xl relative overflow-hidden shadow-lg">
          <div className="absolute right-3 top-3 text-cyan-500/20"><Calendar size={40} /></div>
          <span className="text-xs text-[#a1a1aa] font-mono">DAYS REMAINING</span>
          <h3 className="text-3xl font-display font-bold text-cyan-400 mt-1">{currentRemainingDays} <span className="text-sm font-sans text-[#71717a]">/ 86</span></h3>
          <p className="text-xs text-[#71717a] mt-2 font-mono">{currentDayNo} days elapsed ({overallProgressPercent}%)</p>
          <div className="w-full bg-[#1c1c1f] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${overallProgressPercent}%` }}></div>
          </div>
        </div>

        <div id="card-overall-completion" className="bg-[#121214] border border-[#27272a] p-4 rounded-xl relative overflow-hidden shadow-lg">
          <div className="absolute right-3 top-3 text-[#D4AF37]/20"><Target size={40} /></div>
          <span className="text-xs text-[#a1a1aa] font-mono">OVERALL COMPLETION %</span>
          <h3 className="text-3xl font-display font-bold text-[#D4AF37] mt-1">{overallAvg}%</h3>
          <p className="text-xs text-[#71717a] mt-2 font-mono">Average CEO Score achieved</p>
          <div className="w-full bg-[#1c1c1f] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#D4AF37] h-1.5 rounded-full" style={{ width: `${overallAvg}%` }}></div>
          </div>
        </div>

        <div id="card-current-streak" className="bg-[#121214] border border-[#27272a] p-4 rounded-xl relative overflow-hidden shadow-lg">
          <div className="absolute right-3 top-3 text-emerald-500/20"><Flame size={40} /></div>
          <span className="text-xs text-[#a1a1aa] font-mono">CURRENT STREAK</span>
          <h3 className="text-3xl font-display font-bold text-emerald-400 mt-1">{currentStreak} <span className="text-sm font-sans text-[#71717a]">days</span></h3>
          <p className="text-xs text-[#71717a] mt-2 font-mono">Target: Daily Score &ge; 80</p>
          <div className="w-full bg-[#1c1c1f] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (currentStreak/10)*100)}%` }}></div>
          </div>
        </div>

        <div id="card-longest-streak" className="bg-[#121214] border border-[#27272a] p-4 rounded-xl relative overflow-hidden shadow-lg">
          <div className="absolute right-3 top-3 text-[#a855f7]/20"><Award size={40} /></div>
          <span className="text-xs text-[#a1a1aa] font-mono">PEAK HISTORIC STREAK</span>
          <h3 className="text-3xl font-display font-bold text-purple-400 mt-1">{longestStreak} <span className="text-sm font-sans text-[#71717a]">days</span></h3>
          <p className="text-xs text-[#71717a] mt-2 font-mono">Your ultimate benchmark</p>
          <div className="w-full bg-[#1c1c1f] h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (longestStreak/15)*100)}%` }}></div>
          </div>
        </div>

      </div>

      {/* Secondary Quick Stats */}
      <div id="secondary-stats-strip" className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#121214]/40 border border-[#27272a] p-3 rounded-xl flex items-center space-x-3">
          <div className="p-2 bg-[#22c55e]/10 text-[#22c55e] rounded-lg"><CheckSquare size={18} /></div>
          <div>
            <div className="text-[10px] text-[#a1a1aa] font-mono uppercase">Total Habit Executions</div>
            <div className="text-sm font-display font-semibold text-[#fafafa]">{totalTasksCompleted} completed</div>
          </div>
        </div>
        <div className="bg-[#121214]/40 border border-[#27272a] p-3 rounded-xl flex items-center space-x-3">
          <div className="p-2 bg-red-500/10 text-red-400 rounded-lg"><ShieldAlert size={18} /></div>
          <div>
            <div className="text-[10px] text-[#a1a1aa] font-mono uppercase">Accountability Violations</div>
            <div className="text-sm font-display font-semibold text-red-400">
              {dailyLogs.reduce((sum, l) => sum + l.ruleViolations.reduce((s, v) => s + v.count, 0), 0)} rules broken
            </div>
          </div>
        </div>
        <div className="bg-[#121214]/40 border border-[#27272a] p-3 rounded-xl flex items-center space-x-3">
          <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg"><AlertTriangle size={18} /></div>
          <div>
            <div className="text-[10px] text-[#a1a1aa] font-mono uppercase">Unlogged/Missed Days</div>
            <div className="text-sm font-display font-semibold text-amber-400">{missedDaysCount} days missed</div>
          </div>
        </div>
        <div className="bg-[#121214]/40 border border-[#27272a] p-3 rounded-xl flex items-center space-x-3">
          <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg"><TrendingUp size={18} /></div>
          <div>
            <div className="text-[10px] text-[#a1a1aa] font-mono uppercase">Current Tracker Active Day</div>
            <div className="text-sm font-display font-semibold text-cyan-400">Day {currentRemainingDays} (Today)</div>
          </div>
        </div>
      </div>

      {/* 86-Day Challenge Interactive Heatmap */}
      <div id="challenge-heatmap-card" className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 pb-3 border-b border-[#27272a]">
          <div>
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Zap size={16} className="text-[#D4AF37]" /> 86-Day Transformation Heatmap
            </h4>
            <p className="text-xs text-[#a1a1aa] mt-0.5">Click any square to immediately log metrics or view details of that specific day.</p>
          </div>
          <div className="flex items-center gap-3 mt-2 sm:mt-0 text-[10px] font-mono text-[#a1a1aa]">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-[#1c1c1f] rounded-sm inline-block"></span> Unlogged</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-red-900/50 rounded-sm inline-block border border-red-500/45"></span> Blowout (&lt;50)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-900/50 rounded-sm inline-block border border-amber-500/45"></span> Warning (50-79)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-emerald-900/50 rounded-sm inline-block border border-emerald-500/45"></span> Elite (&ge;80)</span>
          </div>
        </div>

        <div id="heatmap-grid" className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-[repeat(15,minmax(0,1fr))] xl:grid-cols-[repeat(22,minmax(0,1fr))] gap-2">
          {/* Loop from Day 86 down to Day 0 */}
          {Array.from({ length: 87 }).map((_, idx) => {
            const dNum = 86 - idx;
            const targetLog = dailyLogs.find(l => l.dayNumber === dNum);
            
            let colorClass = "bg-[#1c1c1f] hover:bg-[#27272a] text-[#71717a] border border-[#27272a]";
            let label = "Unlogged";
            let scoreVal = 0;

            if (targetLog) {
              const b = calculateDailyScoreBreakdown(targetLog, weights, rules);
              scoreVal = b.finalScore;
              
              // Only style if day is completed / has entries
              const hasActivity = targetLog.workoutCompleted || targetLog.tradingCompleted || targetLog.reflection !== "" || targetLog.morningRoutineCompleted;
              
              if (hasActivity) {
                if (scoreVal >= 80) {
                  colorClass = "bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/60";
                  label = `Elite: ${scoreVal}`;
                } else if (scoreVal >= 50) {
                  colorClass = "bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border border-amber-500/60";
                  label = `Warning: ${scoreVal}`;
                } else {
                  colorClass = "bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-500/60";
                  label = `Blowout: ${scoreVal}`;
                }
              }
            }

            return (
              <button
                key={dNum}
                onClick={() => onSelectDay(dNum)}
                className={`py-1.5 px-1 rounded-lg text-center cursor-pointer transition-all flex flex-col justify-between items-center h-12 ${colorClass}`}
                title={`Day ${dNum} - ${label}`}
              >
                <span className="text-[9px] font-mono opacity-60">D{dNum}</span>
                <span className="text-[10px] font-bold font-mono">
                  {scoreVal > 0 ? Math.round(scoreVal) : "—"}
                </span>
              </button>
            );
          })}
        </div>
      </div>      {/* Charts Grid */}
      <div id="dashboard-charts-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* 1. Daily Score Progression (Line) */}
        <div id="chart-card-score-trend" className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl">
          <div className="mb-4">
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">Daily Score Trend (Chronological)</h4>
            <p className="text-xs text-[#a1a1aa]">Gold line marks your 80/100 Elite CEO threshold. Stay above it.</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} fontFamily="monospace" />
                <YAxis domain={[0, 100]} stroke="#52525b" fontSize={10} fontFamily="monospace" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1c1c1f", borderColor: "#27272a" }}
                  labelStyle={{ color: "#fff", fontFamily: "monospace" }}
                />
                <Line type="monotone" dataKey="Score" stroke="#00e5ff" strokeWidth={2.5} dot={{ fill: "#00e5ff", r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Target" stroke="#d4af37" strokeWidth={1} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Today's Pillar Balance (Radar) */}
        <div id="chart-card-radar-balance" className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl">
          <div className="mb-4">
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">Latest Log Execution Pillars</h4>
            <p className="text-xs text-[#a1a1aa]">Pillar score distribution for Day {latestLog?.dayNumber || 86}.</p>
          </div>
          <div className="h-64 flex justify-center items-center">
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis dataKey="subject" stroke="#a1a1aa" fontSize={11} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#52525b" fontSize={9} />
                  <Radar name="Pillar Score" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.3} />
                  <Tooltip contentStyle={{ backgroundColor: "#1c1c1f", borderColor: "#27272a" }} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-[#71717a] text-sm font-mono">Log execution data to view pillar balance</div>
            )}
          </div>
        </div>

        {/* 3. Weight & Body Fat Recomposition (Area) */}
        <div id="chart-card-weight-bf" className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl">
          <div className="mb-4">
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">Body Recomposition Progress</h4>
            <p className="text-xs text-[#a1a1aa]">Simultaneous Weight (kg, left) and Body Fat (%, right) tracking.</p>
          </div>
          <div className="h-64">
            {fitnessData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={fitnessData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBF" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="name" stroke="#52525b" fontSize={10} fontFamily="monospace" />
                  <YAxis yAxisId="left" stroke="#0ea5e9" fontSize={10} fontFamily="monospace" domain={['dataMin - 1', 'dataMax + 1']} />
                  <YAxis yAxisId="right" orientation="right" stroke="#ec4899" fontSize={10} fontFamily="monospace" domain={['dataMin - 0.5', 'dataMax + 0.5']} />
                  <Tooltip contentStyle={{ backgroundColor: "#1c1c1f", borderColor: "#27272a" }} />
                  <Area yAxisId="left" type="monotone" dataKey="Weight" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={2} />
                  <Area yAxisId="right" type="monotone" dataKey="BodyFat" stroke="#ec4899" fillOpacity={1} fill="url(#colorBF)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-[#71717a] text-sm font-mono flex items-center justify-center h-full">Log fitness data to visualize recomposition</div>
            )}
          </div>
        </div>

        {/* 4. Trading Wins vs Losses (Pie) */}
        <div id="chart-card-trading-pie" className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl">
          <div className="mb-4">
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider">Trading Win/Loss Distribution</h4>
            <p className="text-xs text-[#a1a1aa]">Win rate percentage based on total recorded trades.</p>
          </div>
          <div className="h-64 flex flex-col sm:flex-row justify-around items-center">
            {tradingLogs.length > 0 ? (
              <>
                <div className="w-40 h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={70}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#1c1c1f", borderColor: "#27272a" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 font-mono text-sm mt-4 sm:mt-0">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 bg-emerald-500 rounded-sm"></span>
                    <span className="text-gray-300">Wins:</span>
                    <span className="text-emerald-400 font-bold">{totalWins} ({Math.round((totalWins / tradingLogs.length) * 100)}%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 bg-rose-500 rounded-sm"></span>
                    <span className="text-gray-300">Losses:</span>
                    <span className="text-rose-400 font-bold">{totalLosses} ({Math.round((totalLosses / tradingLogs.length) * 100)}%)</span>
                  </div>
                  <div className="border-t border-[#27272a] pt-2 text-xs text-[#71717a]">
                    Total recorded: {tradingLogs.length} trades
                  </div>
                </div>
              </>
            ) : (
              <div className="text-[#71717a] text-sm font-mono flex items-center justify-center h-full">Log trades in statistics tab to see distribution</div>
            )}
          </div>
        </div>

      </div>

      {/* Sovereignty & Data Operations Center */}
      <div id="sovereignty-operations-center" className="bg-[#121214] border border-[#27272a] p-6 rounded-2xl shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#27272a]">
          <div className="space-y-1">
            <h4 className="text-base font-display font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-400" /> Sovereignty, Backups & Export Hub
            </h4>
            <p className="text-xs text-[#a1a1aa]">Manage your 86-Day Challenge database local storage and download your standalone code files.</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-800/60 rounded-full">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider">OFFLINE LOCAL-FIRST</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Column 1: Persistence explanation & backup actions */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-cyan-950/50 text-cyan-400 rounded-lg shrink-0 mt-0.5">
                <HardDrive size={16} />
              </div>
              <div className="text-xs space-y-1.5">
                <h5 className="font-semibold text-white">How Your Data is Persisted</h5>
                <p className="text-[#a1a1aa] leading-relaxed">
                  Every metric, habit checkbox, finance record, and rule penalty you log is <strong>automatically saved instantly</strong> inside your browser's private secure memory (<code className="bg-[#1c1c1f] px-1 py-0.5 rounded text-cyan-400 font-mono">localStorage</code>).
                </p>
                <p className="text-[#a1a1aa] leading-relaxed">
                  You can safely refresh the page, close your browser tab, or shut down your computer &mdash; your transformation records will remain fully intact when you return.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-950/50 text-purple-400 rounded-lg shrink-0 mt-0.5">
                <Download size={16} />
              </div>
              <div className="text-xs space-y-1.5">
                <h5 className="font-semibold text-white">Prevent Data Loss (Backup Regularly)</h5>
                <p className="text-[#a1a1aa] leading-relaxed">
                  Browsers may occasionally clear local cache or storage during system cleanups or in private incognito sessions. 
                  To protect your hard work, <strong>export a backup file (.json)</strong> to your local device. You can import this file anytime to restore 100% of your progress.
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: App exporting & interactive actions */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-950/50 text-amber-400 rounded-lg shrink-0 mt-0.5">
                <HelpCircle size={16} />
              </div>
              <div className="text-xs space-y-1.5">
                <h5 className="font-semibold text-white">How to Export This Standalone Tool</h5>
                <p className="text-[#a1a1aa] leading-relaxed">
                  This entire challenge tracker is built using clean, responsive static technology (React + Vite + Tailwind CSS). It can run offline and stand entirely on its own.
                </p>
                <p className="text-[#a1a1aa] leading-relaxed">
                  To download this entire application as a standalone project:
                </p>
                <ol className="list-decimal pl-4 space-y-1 text-[#a1a1aa] font-sans">
                  <li>Locate the <strong>Settings (Gear Icon)</strong> or <strong>Export menu</strong> at the top right of your <strong>Google AI Studio Build</strong> interface.</li>
                  <li>Click <strong>Download ZIP</strong> to save the complete source code, or click <strong>Export to GitHub</strong> to publish it to your profile.</li>
                  <li>You can run it locally with <code className="bg-[#1c1c1f] px-1 py-0.5 rounded text-[#fafafa] font-mono">npm run dev</code> or host it for free on Vercel, Netlify, or GitHub Pages!</li>
                </ol>
              </div>
            </div>
          </div>

        </div>

        {/* Action Panel Buttons */}
        <div className="pt-4 border-t border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#71717a] font-mono">
            Database Engines: <span className="text-cyan-400">86DayTrackerStorage</span> (v1.0)
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onExportBackup}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#1c1c1f] hover:bg-[#27272a] border border-[#3f3f46] hover:border-cyan-500/50 text-xs font-mono font-bold py-2.5 px-4 rounded-xl text-cyan-400 cursor-pointer transition-all duration-200"
              title="Download full campaign records backup"
            >
              <Download size={14} /> Export Backup (.JSON)
            </button>

            <label 
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#1c1c1f] hover:bg-[#27272a] border border-[#3f3f46] hover:border-cyan-500/50 text-xs font-mono font-bold py-2.5 px-4 rounded-xl text-[#fafafa] cursor-pointer transition-all duration-200"
              title="Load saved progress backup"
            >
              <Upload size={14} /> Import Backup
              <input 
                type="file" 
                accept=".json"
                onChange={onImportBackup}
                className="hidden"
              />
            </label>

            <button
              onClick={onResetToFactory}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#1c1215] hover:bg-red-950/20 border border-red-900/30 hover:border-red-500/50 text-xs font-mono font-bold py-2.5 px-4 rounded-xl text-rose-400 cursor-pointer transition-all duration-200"
              title="Wipe custom stats and load initial challenge seed data"
            >
              <RotateCcw size={14} /> Factory Reset
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
