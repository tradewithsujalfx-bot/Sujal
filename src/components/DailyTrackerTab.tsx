import React, { useState } from "react";
import { 
  CheckSquare, Square, Coffee, TrendingUp, Dumbbell, Award, Edit3, 
  Trash2, ShieldAlert, Heart, Zap, Search, ChevronRight, Plus
} from "lucide-react";
import { DailyLog, CategoryWeights, RulePenalty, RuleViolation } from "../types";
import { calculateDailyScoreBreakdown } from "../initialData";

interface DailyTrackerTabProps {
  dailyLogs: DailyLog[];
  weights: CategoryWeights;
  rules: RulePenalty[];
  activeDay: number;
  onSetActiveDay: (dayNumber: number) => void;
  onUpdateLog: (updatedLog: DailyLog) => void;
  onCreateLog: (dayNumber: number) => void;
}

export const DailyTrackerTab: React.FC<DailyTrackerTabProps> = ({
  dailyLogs,
  weights,
  rules,
  activeDay,
  onSetActiveDay,
  onUpdateLog,
  onCreateLog
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPillar, setFilterPillar] = useState<"All" | "Elite" | "Warning" | "Blowout">("All");

  // Get active log
  let activeLog = dailyLogs.find(l => l.dayNumber === activeDay);

  // Filter and sort the daily list for sidebar
  const filteredSidebarLogs = dailyLogs
    .filter(log => {
      // Search date or reflection
      const matchesSearch = log.date.includes(searchTerm) || 
                            log.reflection.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            `day ${log.dayNumber}`.includes(searchTerm.toLowerCase());
      
      const score = calculateDailyScoreBreakdown(log, weights, rules).finalScore;
      
      if (filterPillar === "Elite") return matchesSearch && score >= 80;
      if (filterPillar === "Warning") return matchesSearch && score >= 50 && score < 80;
      if (filterPillar === "Blowout") return matchesSearch && score < 50;
      return matchesSearch;
    })
    .sort((a, b) => b.dayNumber - a.dayNumber); // 86 to 0

  const handleCheckboxToggle = (field: keyof DailyLog) => {
    if (!activeLog) return;
    const updated = { ...activeLog, [field]: !activeLog[field] };
    onUpdateLog(updated);
  };

  const handleValueChange = (field: keyof DailyLog, value: any) => {
    if (!activeLog) return;
    const updated = { ...activeLog, [field]: value };
    onUpdateLog(updated);
  };

  // Rule violation toggle helper
  const handleRuleViolationToggle = (ruleId: string) => {
    if (!activeLog) return;
    const currentViolations = [...activeLog.ruleViolations];
    const index = currentViolations.findIndex(v => v.ruleId === ruleId);

    if (index >= 0) {
      // It exists, remove it
      currentViolations.splice(index, 1);
    } else {
      // Add it
      currentViolations.push({ ruleId, count: 1 });
    }
    
    // Auto-adjust rules followed boolean
    const updatedViolations = currentViolations;
    const rulesFollowed = updatedViolations.length === 0;

    const updated = { 
      ...activeLog, 
      ruleViolations: updatedViolations,
      ruleFollowed: rulesFollowed
    };
    onUpdateLog(updated);
  };

  // Render a nice checkbox helper
  const renderHabitCheck = (label: string, field: keyof DailyLog, checked: boolean) => (
    <button 
      onClick={() => handleCheckboxToggle(field)}
      className="flex items-center space-x-2 p-2 bg-[#1c1c1f] border border-[#27272a] rounded-lg hover:bg-[#27272a]/70 transition text-left cursor-pointer"
    >
      {checked ? (
        <CheckSquare size={18} className="text-cyan-400 shrink-0" />
      ) : (
        <Square size={18} className="text-[#71717a] shrink-0" />
      )}
      <span className="text-xs font-mono font-medium text-[#fafafa]">{label}</span>
    </button>
  );

  return (
    <div id="daily-tracker-container" className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      
      {/* Sidebar List */}
      <div id="tracker-sidebar" className="bg-[#121214] border border-[#27272a] p-4 rounded-2xl flex flex-col h-[650px] shadow-lg">
        <div className="mb-3 space-y-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-3 text-[#71717a]" />
            <input 
              type="text" 
              placeholder="Search day or text..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs py-2 pl-9 pr-3 rounded-lg text-[#fafafa] font-mono placeholder-[#71717a] focus:outline-none focus:border-cyan-500"
            />
          </div>
          
          <div className="flex gap-1">
            {(["All", "Elite", "Warning", "Blowout"] as const).map(p => (
              <button
                key={p}
                onClick={() => setFilterPillar(p)}
                className={`text-[9px] font-mono px-2 py-1 rounded cursor-pointer transition ${
                  filterPillar === p ? "bg-cyan-950 text-cyan-400 border border-cyan-800" : "bg-[#1c1c1f] text-[#a1a1aa] hover:text-white border border-transparent"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* List Grid */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {filteredSidebarLogs.map(log => {
            const b = calculateDailyScoreBreakdown(log, weights, rules);
            const score = b.finalScore;
            const isActive = log.dayNumber === activeDay;
            
            let colorIndicator = "bg-gray-700";
            if (score >= 80) colorIndicator = "bg-emerald-500";
            else if (score >= 50) colorIndicator = "bg-amber-500";
            else if (score > 0) colorIndicator = "bg-rose-500";

            return (
              <button
                key={log.dayNumber}
                onClick={() => onSetActiveDay(log.dayNumber)}
                className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between border cursor-pointer transition-all ${
                  isActive 
                    ? "bg-[#1c1c1f] border-cyan-500/70 shadow-md" 
                    : "bg-[#121214]/60 border-[#27272a] hover:bg-[#1c1c1f] hover:border-gray-600"
                }`}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${colorIndicator}`}></span>
                  <div className="min-w-0">
                    <div className="text-xs font-display font-semibold text-white">Day {log.dayNumber}</div>
                    <div className="text-[10px] font-mono text-[#71717a]">{log.date}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    score >= 80 ? "text-emerald-400 bg-emerald-950/40" : 
                    score >= 50 ? "text-amber-400 bg-amber-950/40" : "text-rose-400 bg-rose-950/40"
                  }`}>
                    {Math.round(score)}
                  </span>
                  <ChevronRight size={12} className="text-[#71717a]" />
                </div>
              </button>
            );
          })}
          {filteredSidebarLogs.length === 0 && (
            <div className="text-center py-8 text-xs font-mono text-[#71717a]">No days matching filters</div>
          )}
        </div>
      </div>

      {/* Main Form Panel */}
      <div id="tracker-main-panel" className="bg-[#121214] border border-[#27272a] p-6 rounded-2xl flex flex-col shadow-lg overflow-y-auto max-h-[650px]">
        {activeLog ? (
          <div className="space-y-6">
            
            {/* Active Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#27272a] pb-4 gap-3">
              <div>
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  <Coffee size={20} className="text-cyan-400" /> Transformation Log: Day {activeLog.dayNumber}
                </h3>
                <p className="text-xs text-[#a1a1aa] font-mono mt-0.5">Chronological Date: {activeLog.date}</p>
              </div>

              {/* Score breakdown highlight */}
              {(() => {
                const b = calculateDailyScoreBreakdown(activeLog, weights, rules);
                return (
                  <div className="flex items-center gap-3 bg-[#1c1c1f] border border-[#27272a] p-2.5 px-4 rounded-xl">
                    <div className="text-right">
                      <div className="text-[9px] text-[#71717a] font-mono uppercase">Live Discipline Score</div>
                      <div className="text-xs text-[#a1a1aa] font-mono">Base: {b.baseScore} | Deduct: -{b.totalPenaltyDeduction}</div>
                    </div>
                    <div className={`text-2xl font-mono font-bold px-2 py-0.5 rounded ${
                      b.finalScore >= 80 ? "text-emerald-400" : 
                      b.finalScore >= 50 ? "text-amber-400" : "text-rose-400"
                    }`}>
                      {b.finalScore}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Habit Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Category 1: Morning & Personal Development */}
              <div className="space-y-4">
                <div className="border-l-2 border-cyan-500 pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Pillar 1: Learning & Discipline (10%)</h4>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {renderHabitCheck("Morning Routine", "morningRoutineCompleted", activeLog.morningRoutineCompleted)}
                  {renderHabitCheck("Evening Journal", "journalCompleted", activeLog.journalCompleted)}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">WAKE UP TIME</label>
                    <input 
                      type="text" 
                      value={activeLog.wakeUpTime}
                      onChange={(e) => handleValueChange("wakeUpTime", e.target.value)}
                      placeholder="e.g. 05:30"
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">SLEEP TIME</label>
                    <input 
                      type="text" 
                      value={activeLog.sleepTime}
                      onChange={(e) => handleValueChange("sleepTime", e.target.value)}
                      placeholder="e.g. 22:00"
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">HOURS SLEPT</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={activeLog.hoursSlept || ""}
                      onChange={(e) => handleValueChange("hoursSlept", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">MEDITATION (MINS)</label>
                    <input 
                      type="number" 
                      value={activeLog.meditationMinutes || ""}
                      onChange={(e) => handleValueChange("meditationMinutes", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">READING (MINS)</label>
                    <input 
                      type="number" 
                      value={activeLog.readingMinutes || ""}
                      onChange={(e) => handleValueChange("readingMinutes", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">DEEP WORK (HOURS)</label>
                    <input 
                      type="number" 
                      step="0.5"
                      value={activeLog.deepWorkHours || ""}
                      onChange={(e) => handleValueChange("deepWorkHours", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Category 2: Digital Hygiene & Screens */}
              <div className="space-y-4">
                <div className="border-l-2 border-purple-500 pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-purple-400">Discipline & Screens (10%)</h4>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">SCREEN TIME (HOURS)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={activeLog.screenTimeHours || ""}
                      onChange={(e) => handleValueChange("screenTimeHours", parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">SOCIAL MEDIA (MINS)</label>
                    <input 
                      type="number" 
                      value={activeLog.socialMediaMinutes || ""}
                      onChange={(e) => handleValueChange("socialMediaMinutes", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">MOOD</label>
                    <select 
                      value={activeLog.mood}
                      onChange={(e) => handleValueChange("mood", e.target.value)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    >
                      <option value="Excellent">Excellent</option>
                      <option value="Good">Good</option>
                      <option value="Neutral">Neutral</option>
                      <option value="Poor">Poor</option>
                      <option value="Terrible">Terrible</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">ENERGY LEVEL</label>
                    <select 
                      value={activeLog.energyLevel}
                      onChange={(e) => handleValueChange("energyLevel", e.target.value)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Category 3: Trading Pillar */}
              <div className="space-y-4">
                <div className="border-l-2 border-amber-500 pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-amber-400">Pillar 2: Trading Performance (35%)</h4>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {renderHabitCheck("Trading Active Today", "tradingCompleted", activeLog.tradingCompleted)}
                  {renderHabitCheck("Trading Journal Done", "tradingJournalDone", activeLog.tradingJournalDone)}
                  {renderHabitCheck("Rules Followed", "ruleFollowed", activeLog.ruleFollowed)}
                </div>

                {activeLog.tradingCompleted && (
                  <div className="grid grid-cols-2 gap-3 p-3 bg-[#1c1c1f] border border-[#27272a] rounded-xl">
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#a1a1aa] font-mono">NO. OF TRADES</label>
                      <input 
                        type="number" 
                        value={activeLog.numberOfTrades || ""}
                        onChange={(e) => handleValueChange("numberOfTrades", parseInt(e.target.value) || 0)}
                        className="w-full bg-[#121214] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-[#a1a1aa] font-mono">REVENGE TRADE?</label>
                      <select 
                        value={activeLog.revengeTrade}
                        onChange={(e) => handleValueChange("revengeTrade", e.target.value)}
                        className="w-full bg-[#121214] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                      >
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Category 4: Fitness Pillar */}
              <div className="space-y-4">
                <div className="border-l-2 border-[#10b981] pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-[#10b981]">Pillar 3: Fitness & Bio-metrics (20%)</h4>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {renderHabitCheck("Workout Done (Gym / Intense Cardio)", "workoutCompleted", activeLog.workoutCompleted)}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">STEPS</label>
                    <input 
                      type="number" 
                      value={activeLog.stepsCount || ""}
                      onChange={(e) => handleValueChange("stepsCount", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">WATER (ML)</label>
                    <input 
                      type="number" 
                      value={activeLog.waterIntakeMl || ""}
                      onChange={(e) => handleValueChange("waterIntakeMl", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">CALORIES (KCAL)</label>
                    <input 
                      type="number" 
                      value={activeLog.caloriesKcal || ""}
                      onChange={(e) => handleValueChange("caloriesKcal", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">PROTEIN (GRAMS)</label>
                    <input 
                      type="number" 
                      value={activeLog.proteinGrams || ""}
                      onChange={(e) => handleValueChange("proteinGrams", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Category 5: Content Creation Pillar */}
              <div className="space-y-4 md:col-span-2">
                <div className="border-l-2 border-rose-500 pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-rose-400">Pillar 4: Content Creation (25%)</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {renderHabitCheck("Content Drafted / Recorded", "contentCreated", activeLog.contentCreated)}
                  {renderHabitCheck("Content Published Today", "contentPublished", activeLog.contentPublished)}
                  <div className="space-y-1">
                    <input 
                      type="number" 
                      placeholder="Editing Time (Minutes)"
                      value={activeLog.editingTimeMinutes || ""}
                      onChange={(e) => handleValueChange("editingTimeMinutes", parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white h-10"
                    />
                  </div>
                </div>
              </div>

              {/* Penalty Checklist */}
              <div className="space-y-4 md:col-span-2 bg-[#121214] border border-[#27272a] p-4 rounded-xl">
                <div className="flex justify-between items-center pb-2 border-b border-[#27272a]">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                    <ShieldAlert size={14} /> Rule Violations & Penalties System
                  </h4>
                  <span className="text-[10px] font-mono text-[#71717a]">Deducted from daily score</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                  {rules.map(rule => {
                    const isViolated = activeLog!.ruleViolations.some(v => v.ruleId === rule.id);
                    return (
                      <button
                        key={rule.id}
                        onClick={() => handleRuleViolationToggle(rule.id)}
                        className={`p-2.5 rounded-lg border text-left cursor-pointer transition flex justify-between items-start ${
                          isViolated 
                            ? "bg-red-950/20 border-red-500/50 text-red-300" 
                            : "bg-[#1c1c1f] border-[#27272a] hover:bg-[#27272a]/70 text-gray-300"
                        }`}
                      >
                        <div>
                          <div className="text-xs font-display font-semibold">{rule.name}</div>
                          <div className="text-[10px] text-[#71717a] mt-0.5 line-clamp-1">{rule.description}</div>
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ml-2 ${
                          isViolated ? "bg-red-900/40 text-red-400" : "bg-[#27272a] text-gray-400"
                        }`}>
                          -{rule.pointsDeducted}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subjective Reviews & Reflections */}
              <div className="space-y-4 md:col-span-2">
                <div className="border-l-2 border-amber-500 pl-3">
                  <h4 className="text-xs font-display font-bold uppercase tracking-wider text-amber-500">CEO Reflections & Performance Reviews</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">DAILY REFLECTION / WORK SUMMARY</label>
                    <textarea 
                      rows={3}
                      value={activeLog.reflection}
                      onChange={(e) => handleValueChange("reflection", e.target.value)}
                      placeholder="Document overall execution, market feelings, blockages..."
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-3 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">BIGGEST WIN TODAY</label>
                    <textarea 
                      rows={3}
                      value={activeLog.biggestWin}
                      onChange={(e) => handleValueChange("biggestWin", e.target.value)}
                      placeholder="What was the key high-leverage win?"
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-3 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">BIGGEST MISTAKE / STRUGGLE</label>
                    <textarea 
                      rows={3}
                      value={activeLog.biggestMistake}
                      onChange={(e) => handleValueChange("biggestMistake", e.target.value)}
                      placeholder="Where did discipline slip? What was the mistake?"
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-3 rounded-lg text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-[#a1a1aa] font-mono">TOMORROW'S RE-FOCUS AREAS</label>
                    <textarea 
                      rows={3}
                      value={activeLog.tomorrowFocus}
                      onChange={(e) => handleValueChange("tomorrowFocus", e.target.value)}
                      placeholder="What is the singular focus for tomorrow?"
                      className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-3 rounded-lg text-white"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        ) : (
          <div className="text-center py-20">
            <ShieldAlert size={48} className="text-[#71717a] mx-auto mb-4" />
            <h3 className="text-lg font-display font-semibold text-white">No Day Selected</h3>
            <p className="text-sm text-[#a1a1aa] mt-1 max-w-sm mx-auto">Click any day from the sidebar grid or heatmap to immediately load and log metrics.</p>
            <button 
              onClick={() => onCreateLog(activeDay)}
              className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-4 rounded-lg font-display text-sm transition cursor-pointer"
            >
              Initialize Log for Day {activeDay}
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
