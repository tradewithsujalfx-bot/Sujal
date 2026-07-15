import React, { useState } from "react";
import { 
  TrendingUp, TrendingDown, DollarSign, Target, Percent, AlertTriangle, 
  Plus, Trash2, ExternalLink, ShieldCheck, HeartPulse, Sparkles
} from "lucide-react";
import { TradingLog, RulePenalty } from "../types";

interface TradingTabProps {
  tradingLogs: TradingLog[];
  rules: RulePenalty[];
  onAddTrade: (trade: Omit<TradingLog, "id">) => void;
  onDeleteTrade: (id: string) => void;
}

export const TradingTab: React.FC<TradingTabProps> = ({
  tradingLogs,
  rules,
  onAddTrade,
  onDeleteTrade
}) => {
  const [instrument, setInstrument] = useState("NQ");
  const [session, setSession] = useState<"London" | "New York" | "Asia">("New York");
  const [setupType, setSetupType] = useState("FVG Entry");
  const [isWin, setIsWin] = useState(true);
  const [riskToReward, setRiskToReward] = useState(2.0);
  const [pnl, setPnl] = useState(500);
  const [executionScore, setExecutionScore] = useState(9);
  const [emotionalState, setEmotionalState] = useState<"Calm" | "Anxious" | "Greedy" | "FOMO" | "Frustrated">("Calm");
  const [screenshotLink, setScreenshotLink] = useState("");
  const [journalNotes, setJournalNotes] = useState("");
  const [violatedRules, setViolatedRules] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Statistics Calculation
  const totalTrades = tradingLogs.length;
  const wins = tradingLogs.filter(t => t.isWin).length;
  const losses = totalTrades - wins;
  const winRate = totalTrades > 0 ? Math.round((wins / totalTrades) * 100) : 0;
  
  const totalPnl = tradingLogs.reduce((sum, t) => sum + t.pnl, 0);
  const avgRr = totalTrades > 0 
    ? Math.round((tradingLogs.reduce((sum, t) => sum + t.riskToReward, 0) / totalTrades) * 10) / 10 
    : 0;

  // Profit Factor calculation: gross profit / gross loss (absolute values)
  const grossProfit = tradingLogs.filter(t => t.pnl > 0).reduce((sum, t) => sum + t.pnl, 0);
  const grossLoss = Math.abs(tradingLogs.filter(t => t.pnl < 0).reduce((sum, t) => sum + t.pnl, 0));
  const profitFactor = grossLoss > 0 
    ? Math.round((grossProfit / grossLoss) * 100) / 100 
    : grossProfit > 0 ? "Infinite" : 0;

  // Average execution score
  const avgExecution = totalTrades > 0 
    ? Math.round((tradingLogs.reduce((sum, t) => sum + t.executionScore, 0) / totalTrades) * 10) / 10 
    : 0;

  // Violated rules frequency
  const ruleCounts: Record<string, number> = {};
  tradingLogs.forEach(t => {
    t.violatedRules.forEach(rId => {
      ruleCounts[rId] = (ruleCounts[rId] || 0) + 1;
    });
  });

  const handleViolatedRuleSelect = (ruleId: string) => {
    if (violatedRules.includes(ruleId)) {
      setViolatedRules(violatedRules.filter(id => id !== ruleId));
    } else {
      setViolatedRules([...violatedRules, ruleId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTrade({
      date: new Date().toISOString().split("T")[0],
      dayNumber: 75, // Assuming active logging day
      instrument,
      session,
      setupType,
      isWin,
      riskToReward,
      pnl: isWin ? Math.abs(pnl) : -Math.abs(pnl),
      executionScore,
      emotionalState,
      screenshotLink: screenshotLink || "https://tradingview.com/x/custom_link",
      journalNotes,
      violatedRules
    });
    
    // Reset fields
    setJournalNotes("");
    setScreenshotLink("");
    setViolatedRules([]);
    setShowAddForm(false);
  };

  return (
    <div id="trading-analytics-container" className="space-y-6">
      
      {/* Trading Performance Dashboard HUD */}
      <div id="trading-stats-hud" className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">TOTAL TRADES</span>
          <h3 className="text-2xl font-display font-bold text-white mt-1">{totalTrades}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">{wins} Wins | {losses} Losses</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">WIN RATE</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${winRate >= 50 ? "text-emerald-400" : "text-rose-400"}`}>{winRate}%</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Edge standard: &ge; 45%</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">NET ACCOUNT P&amp;L</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${totalPnl >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {totalPnl >= 0 ? `+$${totalPnl.toLocaleString()}` : `-$${Math.abs(totalPnl).toLocaleString()}`}
          </h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Funded target: Growth</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">PROFIT FACTOR</span>
          <h3 className="text-2xl font-display font-bold text-cyan-400 mt-1">{profitFactor}</h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Target benchmark: &gt; 1.5</p>
        </div>

        <div className="bg-[#121214] border border-[#27272a] p-4 rounded-xl shadow">
          <span className="text-[10px] text-[#71717a] font-mono block">EXECUTION RATING</span>
          <h3 className={`text-2xl font-display font-bold mt-1 ${avgExecution >= 8 ? "text-emerald-400" : "text-amber-400"}`}>
            {avgExecution} <span className="text-xs text-[#71717a]">/ 10</span>
          </h3>
          <p className="text-xs text-[#a1a1aa] mt-1 font-mono">Discipline index</p>
        </div>

      </div>

      {/* Add Trade Toggle button */}
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-base font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles size={16} className="text-yellow-400" /> Trading Execution statistics Log
          </h4>
          <p className="text-xs text-[#a1a1aa] mt-0.5">Strict execution logging connects directly to your transformation discipline index.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-2 px-3.5 rounded-lg flex items-center gap-1.5 text-xs font-display transition cursor-pointer"
        >
          <Plus size={14} /> {showAddForm ? "Hide Form" : "Log New Trade"}
        </button>
      </div>

      {/* Add Trade Form */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl space-y-4">
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-cyan-400">Add Trade Execution Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">INSTRUMENT</label>
              <input 
                type="text" 
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">TRADING SESSION</label>
              <select 
                value={session}
                onChange={(e) => setSession(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              >
                <option value="London">London</option>
                <option value="New York">New York</option>
                <option value="Asia">Asia</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">SETUP MODEL</label>
              <input 
                type="text" 
                value={setupType}
                onChange={(e) => setSetupType(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">OUTCOME</label>
              <select 
                value={isWin ? "Win" : "Loss"}
                onChange={(e) => setIsWin(e.target.value === "Win")}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              >
                <option value="Win">Win</option>
                <option value="Loss">Loss</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">RISK-TO-REWARD (R:R)</label>
              <input 
                type="number" 
                step="0.1"
                value={riskToReward}
                onChange={(e) => setRiskToReward(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">PROFIT/LOSS ($ AMOUNT)</label>
              <input 
                type="number" 
                value={pnl}
                onChange={(e) => setPnl(parseInt(e.target.value) || 0)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">EXECUTION SCORE (1-10)</label>
              <input 
                type="number" 
                min="1" 
                max="10"
                value={executionScore}
                onChange={(e) => setExecutionScore(parseInt(e.target.value) || 10)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">PSYCHOLOGICAL STATE</label>
              <select 
                value={emotionalState}
                onChange={(e) => setEmotionalState(e.target.value as any)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              >
                <option value="Calm">Calm</option>
                <option value="Anxious">Anxious</option>
                <option value="Greedy">Greedy</option>
                <option value="FOMO">FOMO</option>
                <option value="Frustrated">Frustrated</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">SCREENSHOT URL</label>
              <input 
                type="url" 
                placeholder="https://tradingview.com/x/..."
                value={screenshotLink}
                onChange={(e) => setScreenshotLink(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-[#a1a1aa] font-mono">JOURNAL CLINICAL NOTES</label>
              <input 
                type="text" 
                placeholder="Market behavior, entry validation details..."
                value={journalNotes}
                onChange={(e) => setJournalNotes(e.target.value)}
                className="w-full bg-[#1c1c1f] border border-[#27272a] text-xs font-mono p-2 rounded-lg text-white"
              />
            </div>
          </div>

          {/* Rules broken selector */}
          <div className="space-y-2">
            <label className="text-[10px] text-[#a1a1aa] font-mono block">VIOLATED RULES (IF ANY)</label>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
              {rules.map(rule => {
                const isSelected = violatedRules.includes(rule.id);
                return (
                  <button
                    type="button"
                    key={rule.id}
                    onClick={() => handleViolatedRuleSelect(rule.id)}
                    className={`text-[10px] p-1.5 font-mono border rounded text-left transition cursor-pointer ${
                      isSelected 
                        ? "bg-red-950/30 border-red-500 text-red-400" 
                        : "bg-[#1c1c1f] border-[#27272a] text-[#a1a1aa] hover:text-white"
                    }`}
                  >
                    {rule.name}
                  </button>
                );
              })}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold py-2 px-4 rounded-lg font-display text-xs transition cursor-pointer"
          >
            Commit Trade Execution Log
          </button>
        </form>
      )}

      {/* Analysis Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Playbook Compliance & Rule Violations */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl col-span-1">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
            <AlertTriangle size={14} /> Rule Violation Frequency (Accountability Board)
          </h4>
          <div className="space-y-2.5">
            {rules.map(rule => {
              const count = ruleCounts[rule.id] || 0;
              return (
                <div key={rule.id} className="flex items-center justify-between p-2.5 bg-[#1c1c1f] border border-[#27272a] rounded-lg">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-white block truncate">{rule.name}</span>
                    <span className="text-[10px] text-[#71717a] font-mono">Deduction: -{rule.pointsDeducted} pts</span>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                    count > 0 ? "bg-red-950 text-red-400 border border-red-500/30" : "bg-emerald-950 text-emerald-400"
                  }`}>
                    {count} Violations
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trade History Grid */}
        <div className="bg-[#121214] border border-[#27272a] p-5 rounded-2xl shadow-xl lg:col-span-2 flex flex-col h-[400px]">
          <h4 className="text-xs font-display font-bold uppercase tracking-wider text-white mb-3">
            Execution Log Ledger
          </h4>
          
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {tradingLogs.map(trade => (
              <div 
                key={trade.id} 
                className="p-3 bg-[#1c1c1f]/50 border border-[#27272a] rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3 hover:bg-[#1c1c1f] transition"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${trade.isWin ? "bg-emerald-500" : "bg-rose-500"}`}></span>
                    <span className="text-xs font-display font-bold text-white uppercase">{trade.instrument}</span>
                    <span className="text-[9px] font-mono text-[#a1a1aa] bg-[#27272a] px-1.5 py-0.5 rounded uppercase">{trade.session}</span>
                    <span className="text-[9px] font-mono text-[#a1a1aa] bg-[#27272a] px-1.5 py-0.5 rounded uppercase">D{trade.dayNumber}</span>
                  </div>
                  <p className="text-[11px] text-[#a1a1aa] font-mono truncate">{trade.setupType} &mdash; <span className="text-[#71717a] italic">{trade.journalNotes}</span></p>
                </div>

                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end border-t border-[#27272a] md:border-t-0 pt-2 md:pt-0">
                  <div className="text-right font-mono text-xs">
                    <div className={trade.pnl >= 0 ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                      {trade.pnl >= 0 ? `+$${trade.pnl}` : `-$${Math.abs(trade.pnl)}`}
                    </div>
                    <div className="text-[9px] text-[#71717a]">{trade.riskToReward} R:R</div>
                  </div>

                  <div className="flex items-center gap-2">
                    {trade.screenshotLink && (
                      <a 
                        href={trade.screenshotLink} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-1.5 bg-[#27272a] text-cyan-400 rounded-lg hover:bg-cyan-500/10 transition"
                        title="View Screenshot"
                      >
                        <ExternalLink size={12} />
                      </a>
                    )}
                    <button 
                      onClick={() => onDeleteTrade(trade.id)}
                      className="p-1.5 bg-[#27272a] text-rose-400 rounded-lg hover:bg-rose-500/10 transition cursor-pointer"
                      title="Delete Trade Log"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
            {tradingLogs.length === 0 && (
              <div className="text-center py-20 text-xs font-mono text-[#71717a]">No trading execution logs recorded yet.</div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
